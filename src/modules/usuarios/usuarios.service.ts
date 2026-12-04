import { Injectable } from '@nestjs/common';
import { conexion } from '../../database/db';

@Injectable()
export class UsuariosService {
  async crearUsuario(datos: {
    nombre: string;
    email: string;
    password: string;
    id_rol: number;
  }) {
    const [resultado] = await conexion.execute(
      'INSERT INTO usuarios (nombre, email, password, id_rol) VALUES (?, ?, ?, ?)',
      [datos.nombre, datos.email, datos.password, datos.id_rol],
    );
    return resultado;
  }

 async listarUsuarios() {
    const [filas] = await conexion.execute(`
      SELECT u.id, u.nombre, u.email, u.password, u.id_rol, r.nombre AS rol
      FROM usuarios u
      INNER JOIN roles r ON u.id_rol = r.id
    `);
    return filas;
  }
  async buscarUsuarioPorId(id: number | string) {
    const [filas] = await conexion.execute(
      `
      SELECT u.id, u.nombre, u.email, u.id_rol, r.nombre AS rol
      FROM usuarios u
      INNER JOIN roles r ON u.id_rol = r.id
      WHERE u.id = ?
      `,
      [id],
    );
    return filas;
  }

  async actualizarUsuario(
    id: number | string,
    datos: {
      nombre: string;
      email: string;
      password: string;
      id_rol: number;
    },
  ) {
    const [resultado] = await conexion.execute(
      'UPDATE usuarios SET nombre = ?, email = ?, password = ?, id_rol = ? WHERE id = ?',
      [datos.nombre, datos.email, datos.password, datos.id_rol, id],
    );
    return resultado;
  }

  async eliminarUsuario(id: number | string) {
    const [resultado] = await conexion.execute(
      'DELETE FROM usuarios WHERE id = ?',
      [id],
    );
    return resultado;
  }
}
