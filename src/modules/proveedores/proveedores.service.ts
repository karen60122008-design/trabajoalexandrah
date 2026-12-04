import { Injectable } from '@nestjs/common';
import { conexion } from '../../database/db';

@Injectable()
export class ProveedoresService {
  async crearProveedor(datos: {
    nombre: string;
    direccion?: string;
    telefono?: string;
  }) {
    const [resultado] = await conexion.execute(
      'INSERT INTO proveedores (nombre, direccion, telefono) VALUES (?, ?, ?)',
      [datos.nombre, datos.direccion ?? null, datos.telefono ?? null],
    );
    return resultado;
  }

  async listarProveedores() {
    const [filas] = await conexion.execute('SELECT * FROM proveedores');
    return filas;
  }

  async buscarProveedorPorId(id: number | string) {
    const [filas] = await conexion.execute(
      'SELECT * FROM proveedores WHERE id = ?',
      [id],
    );
    return filas;
  }

  async actualizarProveedor(
    id: number | string,
    datos: {
      nombre: string;
      direccion?: string;
      telefono?: string;
    },
  ) {
    const [resultado] = await conexion.execute(
      'UPDATE proveedores SET nombre = ?, direccion = ?, telefono = ? WHERE id = ?',
      [datos.nombre, datos.direccion ?? null, datos.telefono ?? null, id],
    );
    return resultado;
  }

  async eliminarProveedor(id: number | string) {
    const [resultado] = await conexion.execute(
      'DELETE FROM proveedores WHERE id = ?',
      [id],
    );
    return resultado;
  }
}