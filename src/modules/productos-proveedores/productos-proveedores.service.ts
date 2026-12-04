import { Injectable } from '@nestjs/common';
import { conexion } from '../../database/db';

@Injectable()
export class ProductosProveedoresService {
  async crearRelacion(datos: {
    id_prod: number;
    id_prove: number;
    fecha?: string;
    precio_total: number;
  }) {
    const [resultado] = await conexion.execute(
      `INSERT INTO productos_proveedores (id_prod, id_prove, fecha, precio_total)
       VALUES (?, ?, COALESCE(?, CURRENT_DATE()), ?)`,
      [datos.id_prod, datos.id_prove, datos.fecha ?? null, datos.precio_total],
    );
    return resultado;
  }

  async listarRelaciones() {
    const [filas] = await conexion.execute(`
      SELECT
        pp.id,
        pp.id_prod,
        pr.nombre AS producto,
        pp.id_prove,
        pv.nombre AS proveedor,
        DATE_FORMAT(pp.fecha, '%Y-%m-%d') AS fecha,
        pp.precio_total
      FROM productos_proveedores pp
      INNER JOIN productos pr ON pp.id_prod = pr.id
      INNER JOIN proveedores pv ON pp.id_prove = pv.id
    `);
    return filas;
  }

 async buscarRelacionPorId(id: number | string) {
    const [filas] = await conexion.execute(
      `
      SELECT
        pp.id,
        pp.id_prod,
        pr.nombre AS producto,
        pp.id_prove,
        pv.nombre AS proveedor,
        DATE_FORMAT(pp.fecha, '%Y-%m-%d') AS fecha,
        pp.precio_total
      FROM productos_proveedores pp
      INNER JOIN productos pr ON pp.id_prod = pr.id
      INNER JOIN proveedores pv ON pp.id_prove = pv.id
      WHERE pp.id = ?
      `,
      [id],
    );
    return filas;
  }

  async sumarTotalGeneral() {
    const [filas] = await conexion.execute(
      'SELECT COALESCE(SUM(precio_total), 0) AS total_general FROM productos_proveedores',
    );
    return filas;
  }

  async sumarPorProducto() {
    const [filas] = await conexion.execute(`
      SELECT
        pr.id AS id_producto,
        pr.nombre AS producto,
        COALESCE(SUM(pp.precio_total), 0) AS total_por_producto
      FROM productos pr
      LEFT JOIN productos_proveedores pp ON pr.id = pp.id_prod
      GROUP BY pr.id, pr.nombre
    `);
    return filas;
  }

  async sumarPorProveedor() {
    const [filas] = await conexion.execute(`
      SELECT
        pv.id AS id_proveedor,
        pv.nombre AS proveedor,
        COALESCE(SUM(pp.precio_total), 0) AS total_por_proveedor
      FROM proveedores pv
      LEFT JOIN productos_proveedores pp ON pv.id = pp.id_prove
      GROUP BY pv.id, pv.nombre
    `);
    return filas;
  }

  async actualizarRelacion(
    id: number | string,
    datos: {
      id_prod: number;
      id_prove: number;
      fecha: string;
      precio_total: number;
    },
  ) {
    const [resultado] = await conexion.execute(
      `UPDATE productos_proveedores
       SET id_prod = ?, id_prove = ?, fecha = ?, precio_total = ?
       WHERE id = ?`,
      [datos.id_prod, datos.id_prove, datos.fecha, datos.precio_total, id],
    );
    return resultado;
  }

  async eliminarRelacion(id: number | string) {
    const [resultado] = await conexion.execute(
      'DELETE FROM productos_proveedores WHERE id = ?',
      [id],
    );
    return resultado;
  }
}