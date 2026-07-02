import { Component } from '@angular/core';
import { Producto } from '../../models/producto';
import { Favoritos } from '../../servicios/favoritos';
import { CarritoService } from '../../servicios/carritoService';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})

export class Productos {
  constructor(
    private carritoService: CarritoService
  ) { }
  Productos: Producto[] = [
    {
      id: 1,
      nombre: "lista de plantas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las plantas que veas o de los que descubras algo interesante aqui!.",
      imagen: "assets/estiloTapa/1.png",
      disponibilidad: true,
    },

    {
      id: 2,
      nombre: "registro de sueños",
      precio: 5000,
      cantidad: 20,
      descripcion: "lleva un registro de los sueños para analisarlos mas a fondo luego!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },

    {
      id: 3,
      nombre: "Lista para recetas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las recetas que te salgan o las que sepas interesante aqui!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },
    {
      id: 4,
      nombre: "Lista para recetas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las recetas que te salgan o las que sepas interesante aqui!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },
    {
      id: 5,
      nombre: "Lista para recetas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las recetas que te salgan o las que sepas interesante aqui!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },
    {
      id: 6,
      nombre: "Lista para recetas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las recetas que te salgan o las que sepas interesante aqui!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },
    {
      id: 7,
      nombre: "Lista para recetas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las recetas que te salgan o las que sepas interesante aqui!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },
    {
      id: 8,
      nombre: "Lista para recetas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las recetas que te salgan o las que sepas interesante aqui!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },
    {
      id: 9,
      nombre: "Lista para recetas",
      precio: 5000,
      cantidad: 20,
      descripcion: "Escribi todas las recetas que te salgan o las que sepas interesante aqui!.",
      imagen: "assets/estiloTapa/2.png",
      disponibilidad: true
    },
  ]
}
