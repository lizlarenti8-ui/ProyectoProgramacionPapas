import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { CarritoService } from '../../servicios/carritoService';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})

export class Carrito implements OnInit {
  carritoProduct: Producto[] = [];
  constructor(
    private CarritoService: CarritoService
  ) { }

  ngOnInit() {
    this.carritoProduct = this.CarritoService.obtenerProducto();
  }

  aumentar(id: number) {
    this.CarritoService.aumentarProductos(id);
  }

  disminuir(id: number) {
    this.CarritoService.disminuirProductos(id);
  }

  eliminar(id: number) {
    this.CarritoService.eliminarProducto(id);
    this.carritoProduct = this.CarritoService.obtenerProducto();
  }


}

// agregar todo esto y ordenarlo:
// export class FavoritosComponent implements OnInit {
// librosFavoritos: Libro[] = [];
// constructor(
// private favoritosService: FavoritosService
// ){}
// ngOnInit(){
// this.librosFavoritos =
// this.favoritosService.obtenerLibros();
// }
// aumentar(id: number){
// this.favoritosService.aumentarLecturas(id);
// }
// disminuir(id: number){
// this.favoritosService.disminuirLecturas(id);
// }
// eliminar(id: number){
// this.favoritosService.eliminarLibro(id);
// this.librosFavoritos =
// this.favoritosService.obtenerLibros();
// }
// }
