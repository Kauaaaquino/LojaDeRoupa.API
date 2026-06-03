import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({

  nome: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  senha: {
    type: String,
    required: true
  },

  cpf: {
    type: String,
    required: true
  },

  cep: {
    type: String,
    required: true
  },

  numeroCasa: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  isVip: {
    type: Boolean,
    default: false
  },
  

})

export const User = mongoose.model("User", UserSchema)