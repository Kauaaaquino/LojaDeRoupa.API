import express from "express"
import mongoose from "mongoose"

import Cart, { ICart } from "../models/Cart"
import Produto from "../models/Produto"

const router = express.Router()
const isValidId = (id: string) =>
  mongoose.Types.ObjectId.isValid(id)

// buscar carrinho
router.get("/:userId", async (req, res) => {
  try {

    let cart = await Cart.findOne({
      user: req.params.userId
    }).populate("products.product")

    console.log(cart)

    // cria carrinho vazio
    if (!cart) {
      cart = await Cart.create({
  user: req.params.userId,
  products: []
})

      await cart.populate("products.product")
    }

    res.json(cart)

  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: "Erro ao buscar carrinho"
    })
  }
})

// adicionar ao carrinho
router.post("/", async (req, res) => {
  try {

    const {
      user,
      productId,
      quantidade
    } = req.body

    // valida ids
    if (!mongoose.Types.ObjectId.isValid(user)) {
      return res.status(400).json({
        message: "Usuário inválido"
      })
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        message: "Produto inválido"
      })
    }

    // verifica produto
    const produtoExiste = await Produto.findById(productId)

    if (!produtoExiste) {
      return res.status(404).json({
        message: "Produto não encontrado"
      })
    }

    // busca carrinho
    let cart = await Cart.findOne({ user })

    // cria carrinho
    if (!cart) {
      cart = await Cart.create({
        user,
        products: []
      })
    }

    // verifica se produto já existe
    const existingProduct = cart.products.find(
      (p) => p.product.toString() === productId
    )

    if (existingProduct) {

      existingProduct.quantidade += quantidade

    } else {

      cart.products.push({
        product: new mongoose.Types.ObjectId(productId),
        quantidade
      })

    }

    await cart.save()

    await cart.populate("products.product")

    res.json(cart)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Erro ao adicionar ao carrinho"
    })
  }
})

// atualizar quantidade
router.put("/:userId/:productId", async (req, res) => {
  try {

    const { userId, productId } = req.params
    const { quantidade } = req.body

    const cart = await Cart.findOne({
      user: userId
    })

    if (!cart) {
      return res.status(404).json({
        message: "Carrinho não encontrado"
      })
    }

    const product = cart.products.find(
      (p) => p.product.toString() === productId
    )

    if (!product) {
      return res.status(404).json({
        message: "Produto não encontrado no carrinho"
      })
    }

    // remove item se quantidade <= 0
    if (quantidade <= 0) {

      cart.products = cart.products.filter(
        (p) => p.product.toString() !== productId
      )

    } else {

      product.quantidade = quantidade

    }

    await cart.save()

    await cart.populate("products.product")

    res.json(cart)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      error: "Erro ao atualizar carrinho"
    })
  }
})

// remover produto
router.delete("/:userId/:productId", async (req, res) => {
  try {

    const { userId, productId } = req.params

    const cart = await Cart.findOne({
      user: userId
    })

    if (!cart) {
      return res.status(404).json({
        message: "Carrinho não encontrado"
      })
    }

    cart.products = cart.products.filter(
      (p) => p.product.toString() !== productId
    )

    await cart.save()

    await cart.populate("products.product")

    res.json(cart)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Erro ao remover produto"
    })
  }
})

export default router