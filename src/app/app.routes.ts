import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Carrito } from './compartidos/carrito/carrito';
import { Favoritos } from './compartidos/favoritos/favoritos';
import { Footer } from './compartidos/footer/footer';
import { InicioSesion } from './auth/inicio-sesion/inicio-sesion';
import { Registro } from './auth/registro/registro';
import { Contacto } from './paginas/contacto/contacto';
import { Ofertas } from './paginas/ofertas/ofertas';
import { Productos } from './paginas/productos/productos';
// import { Inicio } from './paginas/inicio/inicio';


export const routes: Routes = [

{ path: '', redirectTo: 'inicio', pathMatch: 'full' },

{ path: 'carrito', component:Carrito },
{ path: 'favoritos', component:Favoritos },


{ path: 'inicioSecion', component:InicioSesion },
{ path: 'registro', component:Registro },

{ path: 'inicio', component:Inicio },
{ path: 'contacto', component:Contacto },
{ path: 'ofertas', component:Ofertas },
{ path: 'productos', component:Productos }

];
