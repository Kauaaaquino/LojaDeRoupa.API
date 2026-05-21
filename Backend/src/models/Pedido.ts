import mongoose from "mongoose"

const pedidoSchema = new mongoose.Schema({
  userId: String,
  data: String,
  produtos: Array,
  total: Number
})

export const Pedido = mongoose.model("Pedido", pedidoSchema)