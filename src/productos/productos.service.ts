import { Injectable, NotFoundException } from '@nestjs/common';
import { Producto } from './dto/producto.type';
import { CreateProductoInput } from './dto/create-producto.input';
import { UpdateProductoInput } from './dto/update-producto.input';

@Injectable()
export class ProductosService {
  async findAll(): Promise<Producto[]> {
    const response = await fetch('http://localhost:3000/products');
    const productos = await response.json();
    return productos;
  }

  async findOne(id: string): Promise<Producto> {
    const response = await fetch(`http://localhost:3000/products/${id}`);
    if (!response.ok) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    const producto = await response.json();
    return producto;
  }

  async create(createProductoInput: CreateProductoInput): Promise<Producto> {
    const response = await fetch('http://localhost:3000/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(createProductoInput),
    });

    if (!response.ok) {
      throw new Error('Error al crear el producto');
    }

    const producto = await response.json();
    return producto;
  }

  async update(id: string, updateProductoInput: UpdateProductoInput): Promise<Producto> {
    const response = await fetch(`http://localhost:3000/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateProductoInput),
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new NotFoundException(`Producto con ID ${id} no encontrado`);
      }
      throw new Error('Error al actualizar el producto');
    }

    const producto = await response.json();
    return producto;
  }

  async remove(id: string): Promise<boolean> {
    const response = await fetch(`http://localhost:3000/products/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new NotFoundException(`Producto con ID ${id} no encontrado`);
      }
      throw new Error('Error al eliminar el producto');
    }

    return true;
  }
}