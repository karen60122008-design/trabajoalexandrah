import { Module } from '@nestjs/common';
import { ProductosProveedoresController } from './productos-proveedores.controller';
import { ProductosProveedoresService } from './productos-proveedores.service';

@Module({
  controllers: [ProductosProveedoresController],
  providers: [ProductosProveedoresService]
})
export class ProductosProveedoresModule {}
