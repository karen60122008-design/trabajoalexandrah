import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RolesModule } from './modules/roles/roles.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { ProductosModule } from './modules/productos/productos.module';
import { ProveedoresModule } from './modules/proveedores/proveedores.module';
import { ProductosProveedoresModule } from './modules/productos-proveedores/productos-proveedores.module';
import { AccesoModule } from './modules/acceso/acceso.module';

@Module({
  imports: [
    RolesModule,
    UsuariosModule,
    ProductosModule,
    ProveedoresModule,
    ProductosProveedoresModule,
    AccesoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
