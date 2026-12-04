import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { conexion } from '../../database/db';
import * as bcrypt from 'bcrypt'

@Injectable()
export class AccesoService {
  async logearse(datos:any) {
    let { email, password } = datos

    let respuesta :any = await conexion.execute('select email,password from usuarios where email=?', [email])
    
    let resEncript=await bcrypt.compare(password,respuesta[0][0].password)
    let buscando = await conexion.execute('select * from usuarios where password=? ', [password])
    
    if (resEncript == true) {
      return {
        mensaje:"tu logeo es verdadero"
      }
    } else {
      return {
        mensaje:"entra aqui false"
      }
    }
    
  }
  async registro(datos:any) {
    let nombre = datos.nombre
    let email = datos.email
    let password = datos.password
    let id_rol = datos.id_rol
    let encriptar=await bcrypt.hash(password,10)
    let respuesta = conexion.execute('insert into usuarios(nombre,email,password,id_rol)values(?,?,?)', [nombre, email, encriptar, id_rol])
    return {
      mensaje: "usuario registrado correctamente",
      usuario: {
        nombre: nombre,
        email: email,
        pass: encriptar
      },
      respuesta: respuesta,
    
    };
  }
}