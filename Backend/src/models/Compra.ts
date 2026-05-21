import mongoose from "mongoose"

const CompraSchema = new mongoose.Schema({
  cliente: String,
  email: String,
  endereco: String,
  cidade: String,
  cep: String,
  itens: Array,
  total: Number,
  status: {
    type: String,
    default: 'pendente'
  }
}, { timestamps: true })
export default mongoose.model("Compra", CompraSchema)