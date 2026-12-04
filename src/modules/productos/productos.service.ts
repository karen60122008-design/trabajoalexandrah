import { Injectable } from '@nestjs/common';
import { conexion } from '../../database/db';

@Injectable()
export class ProductosService {
  async crearProducto(datos: {
    nombre: string;
    precio: number;
    descripcion?: string;
  }) {
    const [resultado] = await conexion.execute(
      'INSERT INTO productos (nombre, precio, descripcion) VALUES (?, ?, ?)',
      [datos.nombre, datos.precio, datos.descripcion ?? null],
    );
    return resultado;
  }

  async listarProductos() {
    const [filas] = await conexion.execute('SELECT * FROM productos');
    return filas;
  }

  async buscarProductoPorId(id: number | string) {
    const [filas] = await conexion.execute(
      'SELECT * FROM productos WHERE id = ?',
      [id],
    );
    return filas;
  }

  async sumarPreciosProductos() {
    const [filas] = await conexion.execute(
      'SELECT COALESCE(SUM(precio), 0) AS suma_precios_productos FROM productos',
    );
    return filas;
  }

  async actualizarProducto(
    id:any,
    datos: {
      nombre: string;
      precio: number;
      descripcion?: string;
    },
  ) {
    const [resultado] = await conexion.execute(
      'UPDATE productos SET nombre = ?, precio = ?, descripcion = ? WHERE id = ?',
      [datos.nombre, datos.precio, datos.descripcion ?? null, id],
    );
    return resultado;
  }

  async eliminarProducto(id: number | string) {
    const [resultado] = await conexion.execute(
      'DELETE FROM productos WHERE id = ?',
      [id],
    );
    return resultado;
  }
}