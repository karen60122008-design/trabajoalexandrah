import {Body,Controller,Delete,Get,Param,Post,Put,} from '@nestjs/common';
import { ProveedoresService } from './proveedores.service';

@Controller('proveedores')
export class ProveedoresController {
  constructor(private readonly proveedoresService: ProveedoresService) {}

  @Post()
  crear(
    @Body()
    datos: {
      nombre: string;
      direccion?: string;
      telefono?: string;
    },
  ) {
    return this.proveedoresService.crearProveedor(datos);
  }

  @Get()
  listar() {
    return this.proveedoresService.listarProveedores();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.proveedoresService.buscarProveedorPorId(id);
  }

  @Put(':id')
  actualizar(
    @Param('id') id: string,
    @Body()
    datos: {
      nombre: string;
      direccion?: string;
      telefono?: string;
    },
  ) {
    return this.proveedoresService.actualizarProveedor(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.proveedoresService.eliminarProveedor(id);
  }
}
