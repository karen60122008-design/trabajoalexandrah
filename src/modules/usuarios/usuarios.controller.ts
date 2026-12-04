import { Body, Controller, Delete,Get,Param,Post,Put,} from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  crear(
    @Body()
    datos: {
      nombre: string;
      email: string;
      password: string;
      id_rol: number;
    },
  ) {
    return this.usuariosService.crearUsuario(datos);
  }

  @Get()
  listar() {
    return this.usuariosService.listarUsuarios();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.usuariosService.buscarUsuarioPorId(id);
  }

  @Put(':id')
  actualizar(
    @Param('id') id: string,
    @Body()
    datos: {
      nombre: string;
      email: string;
      password: string;
      id_rol: number;
    },
  ) {
    return this.usuariosService.actualizarUsuario(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.usuariosService.eliminarUsuario(id);
  }
}
