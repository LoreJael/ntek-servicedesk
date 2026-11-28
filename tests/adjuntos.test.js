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
})