import { Component } from '@angular/core';
import { Oferta } from '../../models/oferta';
import { CarritoService } from '../../servicios/carritoService';

@Component({
  selector: 'app-ofertas',
  imports: [],
  templateUrl: './ofertas.html',
  styleUrl: './ofertas.css',
})
export class Ofertas {
  constructor(
      private carritoService: CarritoService
    ) { }
  Ofertas: Oferta[] = [
    {
      id: 10,
      nombre: "dfdpg,mrlgr,",
      precio: 2500,
      cantidad: 15,
      descripcion: "fldpfldpfl",
      imagen: "",
      disponibilidad: true
    },
    {
      id: 15,
      nombre: "sssssssssssssssss",
      precio: 2100,
      cantidad: 20,
      descripcion: "shgsharjdjgf",
      imagen: "",
      disponibilidad: true
    },
  ]
}
