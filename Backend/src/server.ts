import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cartRoutes from './routes/cart.routes'
import userRoutes from "./routes/user.routes"
import authRoutes from "./routes/auth.routes"
import pedidoRoutes from "./routes/pedido.routes"
import axios from "axios"
import comprasRoutes from "./routes/compras"
import usuariosRoutes from "./routes/usuarios"
dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

// Rotas
app.use('/cart', cartRoutes)
app.use("/users", userRoutes)
app.use("/auth", authRoutes)
app.use("/pedidos", pedidoRoutes)
// Rotas de admin (importadas após mongoose conectar)
const adminRoutes = require('./routes/admin')
app.use('/api', adminRoutes)
app.use("/api/compras", comprasRoutes)
app.use("/api", usuariosRoutes)

app.post("/pix", async (req, res) => {
  try {
    const { valor } = req.body

    const response = await axios.post(
      "https://api.mercadopago.com/v1/payments",
      {
        transaction_amount: Number(valor),
        payment_method_id: "pix",
        description: "Pedido loja",
        payer: {
          email: "teste@email.com"
        }
      },
      {
        headers: {
          Authorization: `Bearer SEU_TOKEN_MP` // 🔥 COLOQUE SEU TOKEN REAL
        }
      }
    )

    res.json({
      qr_code: response.data.point_of_interaction.transaction_data.qr_code,
      qr_code_base64: response.data.point_of_interaction.transaction_data.qr_code_base64
    })

  } catch (error) {
    console.log("ERRO COMPLETO:", error)
    res.status(500).json({ error: "Erro ao gerar Pix" })
  }
})

// Conexão com MongoDB
mongoose
  .connect(process.env.DATABASE_URL as string)
  .then(() => {
    console.log("✅ MongoDB conectado")
    app.listen(process.env.PORT || 3000, () => {
      console.log(`🚀 Servidor rodando na porta ${process.env.PORT || 3000}`)
    })
  })
  .catch((error) => {
    console.error("❌ Erro ao conectar no MongoDB:", error)
    process.exit(1)
  })
