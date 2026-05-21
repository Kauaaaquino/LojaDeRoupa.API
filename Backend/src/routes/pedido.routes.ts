import express from "express"
import  Cart  from "../models/Cart"

const router = express.Router()

// GET carrinho do usuário
router.get("/:userId", async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId })
  res.json(cart || { products: [] })
})

// CREATE ou UPDATE carrinho
router.put("/:userId", async (req, res) => {
  const { products } = req.body

  let cart = await Cart.findOne({ userId: req.params.userId })

  if (!cart) {
    cart = new Cart({ userId: req.params.userId, products })
  } else {
    cart.products = products
  }

  await cart.save()
  res.json(cart)
})

// DELETE carrinho (limpar)
router.delete("/:userId", async (req, res) => {
  await Cart.findOneAndDelete({ userId: req.params.userId })
  res.json({ message: "Carrinho deletado" })
})

export default router