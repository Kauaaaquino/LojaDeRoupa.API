import mongoose from "mongoose"
import bcrypt from "bcrypt"
import dotenv from "dotenv"
import { User } from "./models/User"

dotenv.config()

export async function createAdmin() {

  await mongoose.connect(process.env.DATABASE_URL as string)

  const adminExiste = await User.findOne({ email: "admin@klk.com"})

  if(adminExiste){
    console.log("Admin já existe")
    return
  }

  const senhaHash = await bcrypt.hash("123456", 10)

  const admin = new User({

    nome: "Administrador",
    email: "admin@klk.com",
    senha: senhaHash,
    cpf: "00000000000",
    cep: "88000000",
    numeroCasa: "1",
    role: "admin"

  })

  await admin.save()

  console.log("Admin criado com sucesso")

  mongoose.disconnect()

}

createAdmin()