import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  carrito: Producto[] = [];

  //create
  agregarProducto(p: Producto) {
    this.carrito.push(p)
  }
  // read
  obtenerProducto() {
    return this.carrito;
  }
  // sumar
  aumentarProductos(id: number) {
    const producto =
      this.carrito.find(p => p.id === id);

    if (producto) {
      producto.cantidad++;
    }
  }
  //resta
  disminuirProductos(id: number) {
    const producto =
      this.carrito.find(p => p.id === id);

    if (producto && producto.cantidad > 1) {
      producto.cantidad--;
    }
  }
  //borrar
  eliminarProducto(id: number) {
    this.carrito = this.carrito.filter(p => p.id !== id);
  }

}
