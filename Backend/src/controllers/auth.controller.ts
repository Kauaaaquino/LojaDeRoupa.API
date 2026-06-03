import { Request, Response } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { User } from "../models/User"


export const login = async (req: Request, res: Response) => {

  const { email, senha } = req.body
  

  if (!email || !senha) {
    return res.status(400).json({ error: "Email e senha são obrigatórios" })
  }

  try {

    const user = await User.findOne({ email })
    
    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" })
    }

    const senhaCorreta = await bcrypt.compare(senha, user.senha)
 

    if (!senhaCorreta) {
      return res.status(401).json({ error: "Senha inválida" })
    }

    // Inclui role no payload para que o frontend possa verificar acesso admin
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    )

    res.json({
      message: "Login realizado",
      token,
      user: {
        _id: user._id,
        nome: user.nome,
        email: user.email,
        cpf: user.cpf,
        cep: user.cep,
        numeroCasa: user.numeroCasa,
        role: user.role,
        isVip: user.isVip
      }
    })

  } catch (error) {

    res.status(500).json({ error: "Erro no login" })

  }

}