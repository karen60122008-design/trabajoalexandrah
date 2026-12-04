import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { RolesService } from './roles.service';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  crear(@Body() datos: { nombre: string }) {
    return this.rolesService.crearRol(datos);
  }

  @Get()
  listar() {
    return this.rolesService.listarRoles();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.rolesService.buscarRolPorId(id);
  }

  @Put(':id')
  actualizar(@Param('id') id: string, @Body() datos: { nombre: string }) {
    return this.rolesService.actualizarRol(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.rolesService.eliminarRol(id);
  }
}
