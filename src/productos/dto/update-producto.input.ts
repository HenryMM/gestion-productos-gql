import { Field, Float, InputType, Int } from '@nestjs/graphql';

@InputType()
export class UpdateProductoInput {
  @Field()
  nombre: string;

  @Field()
  descripcion: string;

  @Field(() => Float)
  precio: number;

  @Field(() => Int)
  stock: number;
}