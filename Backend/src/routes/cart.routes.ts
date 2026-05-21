import express from "express"

import Cart, { ICart, IProduct } from "../models/Cart"

const router = express.Router()

// buscar carrinho
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.params.userId })

    res.json(cart || { user: req.params.userId, products: [] })
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar carrinho" })
  }
})

// criar / adicionar ao carrinho
router.post("/", async (req, res) => {
  try {
    const { user, products } = req.body as {
      user: string
      products: IProduct[]
    }

    let cart: ICart | null = await Cart.findOne({ user })

    if (!cart) {
      cart = await Cart.create({ user, products })
      return res.json(cart)
    }

    // NÃO DUPLICAR PRODUTOS
    for (const newProduct of products) {

  const existingProduct = cart.products.find(
    (p) => String(p.productId) === String(newProduct.productId)
  )

  if (existingProduct) {
    existingProduct.quantidade += newProduct.quantidade
  } else {
    cart.products.push(newProduct)
  }

}

    await cart.save()

    res.json(cart)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Erro ao adicionar ao carrinho" })
  }
})

// atualizar carrinho
router.put("/:userId", async (req, res) => {
  try {
    const { userId } = req.params
    const { products } = req.body

    const cart = await Cart.findOneAndUpdate(
    { user: userId },
    { $set: { products } },
    { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true }
   )

    res.json(cart)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Erro ao atualizar carrinho" })
  }
})

export default router