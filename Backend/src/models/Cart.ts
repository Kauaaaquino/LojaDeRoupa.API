import mongoose, { Schema, Document } from 'mongoose';

interface Product {
  productId: string
  nome: string
  preco: number
  quantidade: number
  image?: string
}

interface AddToCartBody {
  user: string
  products: Product[]
}

export interface IProduct {
  productId: string;
  nome: string;
  preco: number;
  quantidade: number;
  image?: string;
}

export interface ICart extends Document {
  user: mongoose.Types.ObjectId;
  products: IProduct[];
  createdAt: Date;
  updatedAt: Date;
}

const cartSchema: Schema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    products: [
      {
        productId: String,
        nome: String,
        preco: Number,
        quantidade: Number,
        image: String
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model<ICart>('Cart', cartSchema);