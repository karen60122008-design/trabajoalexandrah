import { Body, Controller, Post } from '@nestjs/common';
import { AccesoService } from './acceso.service';

@Controller('acceso')
export class AccesoController {
  constructor(private readonly accesoService: AccesoService) { 
  }
  
@Post('registro')
registro(@Body() datos: any) {
  return this.accesoService.registro(datos);
}

@Post('logeo')
logeo(@Body() datos: any) {
  return this.accesoService.logearse(datos);
}
}
