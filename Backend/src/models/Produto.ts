import mongoose from "mongoose"

const ProdutoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },

  preco: {
    type: Number,
    required: true
  },

  categoria: {
    type: String,
    enum: ["prada", "klk", "louis Vuitton", "gucci", "plano"],
    default: ""
  },

  marca: {
    type: String,
    default: ""
  },

  imagem: {
    type: String,
    default: ""
  },

  descricao: {
    type: String,
    default: ""
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  vipOnly: {
    type: Boolean,
    default: false
  }
  
})

export const Produto = mongoose.model("Produto", ProdutoSchema)
export default Produto