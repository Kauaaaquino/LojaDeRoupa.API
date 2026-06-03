import { Router, Request, Response } from "express"
import { User } from "../models/User"
import { authMiddleware } from "../middleware/auth.middleware"

const router = Router()

// 🔥 ATIVAR VIP
router.put("/usuarios/vip", authMiddleware, async (req: any, res: Response) => {
  try {
    console.log("REQ.USER:", req.user)

    // 🔒 Verifica se veio do middleware
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuário não autenticado" })
    }

    // 🔥 Busca o usuário no banco (garante que é um documento válido)
    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" })
    }

    // 🚀 Ativa VIP
    user.isVip = true

    await user.save()

    console.log("VIP ATIVADO PARA:", user.email)

    return res.status(200).json({
      message: "Usuário VIP ativado com sucesso",
      isVip: user.isVip
    })

  } catch (error: any) {
    console.error("ERRO AO ATIVAR VIP:", error)

    return res.status(500).json({
      error: "Erro interno ao ativar VIP",
      details: error.message
    })
  }
})

export default router