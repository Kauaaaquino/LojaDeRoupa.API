import express from "express"
import Compra from "../models/Compra"
import { authMiddleware } from "../middleware/auth.middleware"
import { Router } from "express"


const router = express.Router()

// SALVAR COMPRA
router.post("/", async (req, res) => {
  try {
    const compra = new Compra(req.body)
    await compra.save()
    res.status(201).json(compra)
  } catch (err) {
    res.status(500).json({ erro: "Erro ao salvar compra" })
  }
})

// LISTAR (ADMIN)
router.get("/", async (req, res) => {
  try {
    const compras = await Compra.find().sort({ createdAt: -1 })
    res.json(compras)
  } catch {
    res.status(500).json({ erro: "Erro ao buscar compras" })
  }
})
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body

    const compra = await Compra.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    res.json(compra)
  } catch {
    res.status(500).json({ erro: 'Erro ao atualizar status' })
  }
})

router.get('/meus', authMiddleware, async (req, res) => {
  try {
    const user = (req as any).user

    if (!user || !user.email) {
      return res.status(400).json({ erro: 'Usuário inválido' })
    }

    const compras = await Compra.find({ email: user.email })
      .sort({ createdAt: -1 })

    res.json(compras)

  } catch {
    res.status(500).json({ erro: 'Erro ao buscar pedidos' })
  }
})

export default router