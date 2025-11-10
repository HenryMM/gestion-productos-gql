import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ProductosService } from './productos.service';
import { Producto } from './dto/producto.type';
import { CreateProductoInput } from './dto/create-producto.input';
import { UpdateProductoInput } from './dto/update-producto.input';

@Resolver(() => Producto)
export class ProductosResolver {
  constructor(private readonly productosService: ProductosService) {}

  @Query(() => [Producto], {
    description: 'Obtiene la lista de productos',
    name: 'productos',
  })
  async getProductos(): Promise<Producto[]> {
    return this.productosService.findAll();
  }

  @Query(() => Producto, {
    description: 'Obtiene un producto por su ID',
    name: 'producto',
  })
  async getProducto(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Producto> {
    return this.productosService.findOne(id);
  }

  @Mutation(() => Producto, {
    description: 'Crea un nuevo producto',
    name: 'crearProducto',
  })
  async createProducto(
    @Args('createProductoInput') createProductoInput: CreateProductoInput,
  ): Promise<Producto> {
    return this.productosService.create(createProductoInput);
  }

  @Mutation(() => Producto, {
    description: 'Actualiza un producto existente',
    name: 'actualizarProducto',
  })
  async updateProducto(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateProductoInput') updateProductoInput: UpdateProductoInput,
  ): Promise<Producto> {
    return this.productosService.update(id, updateProductoInput);
  }

  @Mutation(() => Boolean, {
    description: 'Elimina un producto',
    name: 'eliminarProducto',
  })
  async removeProducto(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.productosService.remove(id);
  }
}
