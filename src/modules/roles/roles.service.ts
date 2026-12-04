import { Injectable } from '@nestjs/common';
import { conexion } from '../../database/db';

@Injectable()
export class RolesService {
  async crearRol(datos: { nombre: string }) {
    const [resultado] = await conexion.execute(
      'INSERT INTO roles (nombre) VALUES (?)',
      [datos.nombre],
    );
    return resultado;
  }

  async listarRoles() {
    const [filas] = await conexion.execute('SELECT * FROM roles');
    return filas;
  }

  async buscarRolPorId(id: number | string) {
    const [filas] = await conexion.execute(
      'SELECT * FROM roles WHERE id = ?',
      [id],
    );
    return filas;
  }

  async actualizarRol(id: number | string, datos: { nombre: string }) {
    const [resultado] = await conexion.execute(
      'UPDATE roles SET nombre = ? WHERE id = ?',
      [datos.nombre, id],
    );
    return resultado;
  }

  async eliminarRol(id: number | string) {
    const [resultado] = await conexion.execute(
      'DELETE FROM roles WHERE id = ?',
      [id],
    );
    return resultado;
  }
}