import mongoose, { Schema, Document } from "mongoose"

export interface ICartProduct {
  product: mongoose.Types.ObjectId
  quantidade: number
}

export interface ICart extends Document {
  user: mongoose.Types.ObjectId
  products: ICartProduct[]
  createdAt: Date
  updatedAt: Date
}

const cartSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },  ''

    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Produto",
          required: true
        },

        quantidade: {
          type: Number,
          required: true,
          default: 1
        }
      }
    ]
  },
  {
    timestamps: true
  }
)

export default mongoose.model<ICart>("Cart", cartSchema)