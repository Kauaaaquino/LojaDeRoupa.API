import { Request, Response } from 'express';
import Cart from '../models/Cart';

// pegar carrinho
export const getCart = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = await Cart.create({ user: userId, products: [] });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar carrinho' });
  }
};

// adicionar produto
export const addProduct = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { productId, nome, preco, quantidade, image } = req.body;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = await Cart.create({ user: userId, products: [] });
    }

    console.log("ID recebido:", productId);
    console.log("Carrinho:", cart.products);
    const index = cart.products.findIndex(p => p.productId === productId);

    if (index > -1) {
      cart.products[index].quantidade += quantidade;
    } else {
      cart.products.push({ productId, nome, preco, quantidade, image });
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao adicionar produto' });
  }
};

// remover produto
export const removeProduct = async (req: Request, res: Response) => {
  try {
    const { userId, productId } = req.params;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Carrinho não encontrado' });
    }

    cart.products = cart.products.filter(p => p.productId !== productId);

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao remover produto' });
  }
};

// atualizar quantidade
export const updateQuantity = async (req: Request, res: Response) => {
  try {
    const { userId, productId } = req.params;
    const { quantidade } = req.body;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Carrinho não encontrado' });
    }

    const product = cart.products.find(p => p.productId === productId);

    if (product) {
      product.quantidade = quantidade;
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar quantidade' });
  }
};