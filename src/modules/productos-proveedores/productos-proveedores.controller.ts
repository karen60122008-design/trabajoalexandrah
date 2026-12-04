import {Body,Controller,Delete,Get,Param,Post,Put,} from '@nestjs/common';
import { ProductosProveedoresService } from './productos-proveedores.service';

@Controller('productos-proveedores')
export class ProductosProveedoresController {
  constructor(
    private readonly productosProveedoresService: ProductosProveedoresService,
  ) {}

  @Post()
  crear(
    @Body()
    datos: {
      id_prod: number;
      id_prove: number;
      fecha?: string;
      precio_total: number;
    },
  ) {
    return this.productosProveedoresService.crearRelacion(datos);
  }

  @Get()
  listar() {
    return this.productosProveedoresService.listarRelaciones();
  }

  @Get('suma/total')
  sumarTotal() {
    return this.productosProveedoresService.sumarTotalGeneral();
  }

  @Get('suma/productos')
  sumarPorProducto() {
    return this.productosProveedoresService.sumarPorProducto();
  }

  @Get('suma/proveedores')
  sumarPorProveedor() {
    return this.productosProveedoresService.sumarPorProveedor();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.productosProveedoresService.buscarRelacionPorId(id);
  }

  @Put(':id')
  actualizar(
    @Param('id') id: string,
    @Body()
    datos: {
      id_prod: number;
      id_prove: number;
      fecha: string;
      precio_total: number;
    },
  ) {
    return this.productosProveedoresService.actualizarRelacion(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.productosProveedoresService.eliminarRelacion(id);
  }
}