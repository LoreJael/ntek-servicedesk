import { describe, it, expect, beforeAll } from 'vitest';
import { crearUsuario, iniciarSesion } from './usuarios-prueba.js';
import { datosTicketValido } from './tickets-prueba.js';

function rutaNueva(idTicket, extension) {
  return `${idTicket}/${crypto.randomUUID()}.${extension}`;
}

describe('Adjuntos', () => {
  let cliente;
  let sesionCliente;
  let sesionOtroCliente;
  let sesionAdmin;
  let ticket;

  beforeAll(async () => {
    cliente = await crearUsuario('cliente');
    sesionCliente = await iniciarSesion(cliente.correo);

    const otroCliente = await crearUsuario('cliente');
    sesionOtroCliente = await iniciarSesion(otroCliente.correo);

    const admin = await crearUsuario('admin');
    sesionAdmin = await iniciarSesion(admin.correo);

    const { data, error } = await sesionCliente
      .from('tickets')
      .insert(datosTicketValido(cliente.id))
      .select()
      .single();

    if (error) throw error;
    ticket = data;
  });

    it('un cliente sube un archivo a su ticket y registra la ficha', async () => {
    const ruta = rutaNueva(ticket.id, 'md');
    const archivo = new Blob(['# Evidencia del problema'], { type: 'text/markdown' });

    const { error: errorSubida } = await sesionCliente.storage
      .from('adjuntos')
      .upload(ruta, archivo, { contentType: 'text/markdown' });

    expect(errorSubida).toBeNull();

    const { error: errorFicha } = await sesionCliente
      .from('attachments')
      .insert({
        ticket_id: ticket.id,
        uploaded_by: cliente.id,
        path: ruta,
        mime_type: 'text/markdown',
        size_bytes: archivo.size
      });

    expect(errorFicha).toBeNull();
  });

    it('un cliente descarga el archivo que subió y recibe el mismo contenido', async () => {
    const ruta = rutaNueva(ticket.id, 'md');
    const contenido = '# Archivo para descargar';

    await sesionCliente.storage
      .from('adjuntos')
      .upload(ruta, new Blob([contenido], { type: 'text/markdown' }), { contentType: 'text/markdown' });

    const { data, error } = await sesionCliente.storage
      .from('adjuntos')
      .download(ruta);

    expect(error).toBeNull();
    expect(await data.text()).toBe(contenido);
  });

    it('otro cliente no puede subir archivos a un ticket ajeno', async () => {
    const { error } = await sesionOtroCliente.storage
      .from('adjuntos')
      .upload(rutaNueva(ticket.id, 'md'), new Blob(['# Intruso'], { type: 'text/markdown' }), { contentType: 'text/markdown' });

    expect(error).not.toBeNull();
  });

    it('otro cliente no puede descargar archivos de un ticket ajeno', async () => {
    const ruta = rutaNueva(ticket.id, 'md');

    await sesionCliente.storage
      .from('adjuntos')
      .upload(ruta, new Blob(['# Privado'], { type: 'text/markdown' }), { contentType: 'text/markdown' });

    const { error } = await sesionOtroCliente.storage
      .from('adjuntos')
      .download(ruta);

    expect(error).not.toBeNull();
  });

    it('el bucket rechaza un tipo de archivo no permitido', async () => {
    const { error } = await sesionCliente.storage
      .from('adjuntos')
      .upload(rutaNueva(ticket.id, 'txt'), new Blob(['texto plano'], { type: 'text/plain' }), { contentType: 'text/plain' });

    expect(error).not.toBeNull();
  });

    it('el bucket rechaza un archivo de más de 5 MB', async () => {
    const archivoGrande = new Blob([new Uint8Array(6 * 1024 * 1024)], { type: 'application/pdf' });

    const { error } = await sesionCliente.storage
      .from('adjuntos')
      .upload(rutaNueva(ticket.id, 'pdf'), archivoGrande, { contentType: 'application/pdf' });

    expect(error).not.toBeNull();
  });

    it('no se puede registrar un segundo PDF en el mismo ticket', async () => {
    const { data: ticketPdf } = await sesionCliente
      .from('tickets')
      .insert(datosTicketValido(cliente.id))
      .select()
      .single();

    const fichaPdf = {
      ticket_id: ticketPdf.id,
      uploaded_by: cliente.id,
      path: rutaNueva(ticketPdf.id, 'pdf'),
      mime_type: 'application/pdf',
      size_bytes: 1000
    };

    const { error: errorPrimero } = await sesionCliente.from('attachments').insert(fichaPdf);
    expect(errorPrimero).toBeNull();

    const { error: errorSegundo } = await sesionCliente
      .from('attachments')
      .insert({ ...fichaPdf, path: rutaNueva(ticketPdf.id, 'pdf') });

    expect(errorSegundo).not.toBeNull();
  });

    it('un cliente no puede registrar adjuntos en un ticket cerrado', async () => {
    const { data: ticketCerrado } = await sesionCliente
      .from('tickets')
      .insert(datosTicketValido(cliente.id))
      .select()
      .single();

    const { error: errorCierre } = await sesionAdmin
      .from('tickets')
      .update({ status: 'cerrado' })
      .eq('id', ticketCerrado.id);

    expect(errorCierre).toBeNull();

    const { error } = await sesionCliente
      .from('attachments')
      .insert({
        ticket_id: ticketCerrado.id,
        uploaded_by: cliente.id,
        path: rutaNueva(ticketCerrado.id, 'md'),
        mime_type: 'text/markdown',
        size_bytes: 100
      });

    expect(error).not.toBeNull();
  });
});
