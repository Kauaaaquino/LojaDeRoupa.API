const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
 
// Models - loaded lazily after mongoose connects
let ProdutoModel, UsuarioModel
 
async function getModels() {
  if (!ProdutoModel) {
    const prodMod = require('../models/Produto')
    ProdutoModel = prodMod.Produto || prodMod.default
  }
  if (!UsuarioModel) {
    const userMod = require('../models/User')
    UsuarioModel = userMod.User || userMod.default
  }
}
 
// =====================
// MIDDLEWARES
// =====================
 
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'Token não fornecido' })
  const token = authHeader.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'Token não fornecido' })
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Token inválido' })
  }
}
 
function isAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Acesso negado. Somente administradores.' })
  }
  next()
}
 
// =====================
// PRODUTOS
// =====================
 
router.get('/produtos', authMiddleware, async (req, res) => {
  try {
    await getModels()
    let produtos
 
    if (req.user.exclusivo) {
      produtos = await ProdutoModel.find().sort({ createdAt: -1 })
    } else {
      produtos = await ProdutoModel.find({ exclusivo: false }).sort({ createdAt: -1 })
    }
 
    res.json(produtos)
  } catch (error) {
    console.error('Erro ao listar produtos:', error)
    res.status(500).json({ error: 'Erro ao listar produtos' })
  }
})
 
router.post('/produtos', authMiddleware, isAdmin, async (req, res) => {
  try {
    await getModels()
    const { nome, preco, categoria, imagem, descricao } = req.body
    if (!nome || !preco) {
      return res.status(400).json({ error: 'Nome e preço são obrigatórios' })
    }
    const produto = new ProdutoModel({ nome, preco, categoria, imagem, descricao })
    await produto.save()
    res.status(201).json(produto)
  } catch (error) {
    console.error('Erro ao criar produto:', error)
    res.status(500).json({ error: 'Erro ao criar produto' })
  }
})
 
router.put('/produtos/:id', authMiddleware, isAdmin, async (req, res) => {
  try {
    await getModels()
    const produto = await ProdutoModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' })
    res.json(produto)
  } catch (error) {
    console.error('Erro ao atualizar produto:', error)
    res.status(500).json({ error: 'Erro ao atualizar produto' })
  }
})
 
router.delete('/produtos/:id', authMiddleware, isAdmin, async (req, res) => {
  try {
    await getModels()
    await ProdutoModel.findByIdAndDelete(req.params.id)
    res.json({ ok: true, message: 'Produto excluído com sucesso' })
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir produto' })
  }
})
 
// =====================
// USUÁRIOS
// =====================
 
router.get('/usuarios', authMiddleware, isAdmin, async (req, res) => {
  try {
    await getModels()
    const users = await UsuarioModel.find().select('-senha').sort({ createdAt: -1 })
    res.json(users)
  } catch (error) {
    console.error('Erro ao listar usuários:', error)
    res.status(500).json({ error: 'Erro ao listar usuários' })
  }
})
 
// ✅ ROTA ESPECÍFICA ANTES DA GENÉRICA — senão "vip" seria interpretado como :id
router.put('/usuarios/vip', authMiddleware, async (req, res) => {
  try {
    await getModels()
    const user = await UsuarioModel.findById(req.user.id || req.user._id)
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' })
    user.isVip = true
    await user.save()
    res.json({ message: 'Usuário virou VIP', isVip: true })
  } catch (err) {
    console.error('Erro ao ativar VIP:', err)
    res.status(500).json({ error: 'Erro ao ativar VIP', details: err.message })
  }
})
 
// ✅ ROTA GENÉRICA DEPOIS
router.put('/usuarios/:id', authMiddleware, isAdmin, async (req, res) => {
  try {
    await getModels()
    const { senha, ...dadosSemSenha } = req.body
    const user = await UsuarioModel.findByIdAndUpdate(req.params.id, dadosSemSenha, { new: true }).select('-senha')
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' })
    res.json(user)
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error)
    res.status(500).json({ error: 'Erro ao atualizar usuário' })
  }
})
 
router.delete('/usuarios/:id', authMiddleware, isAdmin, async (req, res) => {
  try {
    await getModels()
    await UsuarioModel.findByIdAndDelete(req.params.id)
    res.json({ ok: true, message: 'Usuário excluído com sucesso' })
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir usuário' })
  }
})
 
module.exports = router