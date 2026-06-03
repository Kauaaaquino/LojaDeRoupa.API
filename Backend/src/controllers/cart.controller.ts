import { Request, Response } from 'express'
import mongoose from 'mongoose'

import Cart from '../models/Cart'
import Produto from '../models/Produto'

// pegar carrinho
export const getCart = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params

    let cart = await Cart.findOne({ user: userId })
      .populate('products.product')

    console.log(cart)

    if (!cart) {
      cart = await Cart.create({
        userId: userId,
        products: []
      })

      cart = await cart.populate('products.product')
    }

    res.json(cart)

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao buscar carrinho'
    })
  }
}

// adicionar produto
export const addProduct = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params
    const { productId, quantidade } = req.body

    // valida ObjectId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        error: 'ID do produto inválido'
      })
    }

    // verifica se produto existe
    const produtoExiste = await Produto.findById(productId)

    if (!produtoExiste) {
      return res.status(404).json({
        error: 'Produto não encontrado'
      })
    }

    let cart = await Cart.findOne({ user: userId })

    // cria carrinho se não existir
    if (!cart) {
      cart = await Cart.create({
        userId: userId,
        products: []
      })
    }

    // procura produto no carrinho
    const index = cart.products.findIndex(
      p => p.productId.toString() === productId
    )

    // se já existe, soma quantidade
    if (index > -1) {
      cart.products[index].quantidade += quantidade
    } else {
      // adiciona novo produto
      cart.products.push({
        productId: new mongoose.Types.ObjectId(productId),
        quantidade
      })
    }

    await cart.save()

    // popula produtos
    await cart.populate('products.product')

    res.json(cart)

  } catch (error) {
    console.log(error)

    res.status(500).json({
      error: 'Erro ao adicionar produto'
    })
  }
}

// remover produto
export const removeProduct = async (req: Request, res: Response) => {
  try {
    const { userId, productId } = req.params

    const cart = await Cart.findOne({ user: userId })

    if (!cart) {
      return res.status(404).json({
        error: 'Carrinho não encontrado'
      })
    }

    cart.products = cart.products.filter(
      p => p.productId.toString() !== productId
    )

    await cart.save()

    await cart.populate('products.product')

    res.json(cart)

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao remover produto'
    })
  }
}

// atualizar quantidade
export const updateQuantity = async (req: Request, res: Response) => {
  try {
    const { userId, productId } = req.params
    const { quantidade } = req.body

    const cart = await Cart.findOne({ user: userId })

    if (!cart) {
      return res.status(404).json({
        error: 'Carrinho não encontrado'
      })
    }

    const product = cart.products.find(
      p => p.productId.toString() === productId
    )

    if (!product) {
      return res.status(404).json({
        error: 'Produto não encontrado no carrinho'
      })
    }

    // remove se quantidade <= 0
    if (quantidade <= 0) {
      cart.products = cart.products.filter(
        p => p.productId.toString() !== productId
      )
    } else {
      product.quantidade = quantidade
    }

    await cart.save()

    await cart.populate('products.product')

    res.json(cart)

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao atualizar quantidade'
    })
  }
}