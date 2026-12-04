import {
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Post()
  @HttpCode(HttpStatus.CONFLICT)
  crear(
    @Body() datos: { nombre: string; precio: number; descripcion?: string },
  ) {
    throw new ConflictException(
      `Ya existe un conflicto con el producto "${datos?.nombre ?? 'sin nombre'}"`,
    );
  }

  @Get()
  listar() {
    return this.productosService.listarProductos();
  }

  @Get('suma')
  sumarPrecios() {
    return this.productosService.sumarPreciosProductos();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.productosService.buscarProductoPorId(id);
  }

  @Put(':id')
  actualizar(
    @Param('id') id: string,
    @Body()
    datos: {
      nombre: string;
      precio: number;
      descripcion?: string;
    },
  ) {
    return this.productosService.actualizarProducto(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.productosService.eliminarProducto(id);
  }
}