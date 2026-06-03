import { Request, Response } from "express"
import { User } from "../models/User"
import bcrypt from "bcrypt"

// CREATE
export const createUser = async (req: Request, res: Response) => {
  try {
    const { nome, email, senha, cpf, cep, numeroCasa, isVip } = req.body

    // criptografar senha
    const senhaCriptografada = await bcrypt.hash(senha, 10)

    const user = await User.create({
      nome,
      email,
      senha: senhaCriptografada,
      cpf,
      cep,
      numeroCasa
    })

    res.status(201).json(user)
  } catch (error) {
    res.status(400).json({ error: "Erro ao criar usuário" })
  }
}

// listar usuários
export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find()

  res.json(users)
}

// buscar usuário por id
export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id)

  if (!user) {
    return res.status(404).json({ error: "Usuário não encontrado" })
  }

  res.json(user)
}

// atualizar usuário
export const updateUser = async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  })

  res.json(user)
}

// deletar usuário
export const deleteUser = async (req: Request, res: Response) => {
  await User.findByIdAndDelete(req.params.id)

  res.json({ message: "Usuário deletado" })
}

export const virarVip = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id

    const user = await User.findByIdAndUpdate(
      userId,
      { isVip: true },
      { new: true }
    )

    res.json(user)
  } catch {
    res.status(500).json({ error: "Erro ao ativar VIP" })
  }
}