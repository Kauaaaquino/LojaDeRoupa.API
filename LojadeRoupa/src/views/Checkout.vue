<template>
  <div class="checkout-page">
    <!-- Ambiente visual -->
    <div class="ambient-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="grid-pattern"></div>
    </div>

    <div class="content-wrapper">
      
      <!-- Navegação -->
      <nav class="checkout-nav">
        <button @click="voltar" class="btn-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span>Voltar ao Carrinho</span>
        </button>
      </nav>

      <!-- Header -->
      <header class="checkout-header">
        <span class="eyebrow">Checkout Seguro</span>
        <h1>Finalizar Compra</h1>
        <p class="subtitle">Complete seus dados para processar o pedido</p>
      </header>

      <div class="checkout-grid">
        
        <!-- FORMULÁRIO -->
        <div class="form-section">
          
          <!-- Dados Pessoais -->
          <div class="form-card">
            <div class="card-header">
              <div class="step-badge">1</div>
              <h2>Dados Pessoais</h2>
            </div>
            
            <div class="form-group">
              <label>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                Nome Completo
              </label>
              <input 
                v-model="form.nome" 
                type="text"
                placeholder="Ex: Maria Silva"
                :class="{ 'filled': form.nome }"
              />
            </div>

            <div class="form-group">
              <label>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                E-mail
              </label>
              <input 
                v-model="form.email" 
                type="email"
                placeholder="seu@email.com"
                :class="{ 'filled': form.email }"
              />
            </div>

            <div class="form-group full">
              <label>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Endereço
              </label>
              <input 
                v-model="form.endereco" 
                type="text"
                placeholder="Rua, número, complemento"
                :class="{ 'filled': form.endereco }"
              />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                  Cidade
                </label>
                <input 
                  v-model="form.cidade" 
                  type="text"
                  placeholder="Sua cidade"
                  :class="{ 'filled': form.cidade }"
                />
              </div>
              <div class="form-group">
                <label>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                  CEP
                </label>
                <input
                  v-model="form.cep"
                  type="text"
                  placeholder="00000-000"
                  @blur="buscarCEP"
                  @input="formatarCEP"
                />
              </div>
            </div>
          </div>

          <!-- Pagamento -->
          <div class="form-card">
            <div class="card-header">
              <div class="step-badge">2</div>
              <h2>Pagamento</h2>
            </div>

            <!-- Tabs -->
            <div class="payment-tabs">
              <button 
                class="tab-btn" 
                :class="{ 'active': paymentMethod === 'card' }"
                @click="paymentMethod = 'card'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                Cartão
              </button>
              <button 
                class="tab-btn" 
                :class="{ 'active': paymentMethod === 'pix' }"
                @click="paymentMethod = 'pix'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M7 11v 4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4"/>
                  <polyline points="7 11 12 6 17 11"/>
                </svg>
                Pix
              </button>
            </div>

            <!-- Cartão -->
            <div v-if="paymentMethod === 'card'" class="payment-panel">
              <div class="form-group">
                <label>Número do Cartão</label>
                <input 
                  v-model="form.cartao" 
                  type="text"
                  placeholder="0000 0000 0000 0000"
                  :class="{ 'filled': form.cartao }"
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Validade</label>
                  <input 
                    v-model="form.validade" 
                    type="text"
                    placeholder="MM/AA"
                    :class="{ 'filled': form.validade }"
                  />
                </div>
                <div class="form-group">
                  <label>CVV</label>
                  <input 
                    v-model="form.cvv" 
                    type="text"
                    placeholder="123"
                    :class="{ 'filled': form.cvv }"
                  />
                </div>
              </div>

              <button class="btn-primary" @click="pagar" :disabled="isProcessing">
                <span v-if="!isProcessing">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                    <line x1="1" y1="10" x2="23" y2="10"/>
                  </svg>
                  Confirmar Pagamento
                </span>
                <span v-else class="btn-loader">
                  <div class="loader-dots"><div></div><div></div><div></div></div>
                </span>
                <div class="btn-shine"></div>
              </button>
            </div>

            <!-- Pix -->
            <div v-if="paymentMethod === 'pix'" class="payment-panel">
              <div v-if="!mostrarPix" class="pix-intro">
                <div class="pix-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M7 11v 4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4"/>
                    <polyline points="7 11 12 6 17 11"/>
                  </svg>
                </div>
                <h3>Pague com Pix</h3>
                <p>Escaneie o QR Code ou copie o código para realizar o pagamento instantâneo.</p>
                <button class="btn-pix" @click="gerarPix" :disabled="isGeneratingPix">
                  <span v-if="!isGeneratingPix">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="7 11 12 6 17 11"/>
                      <path d="M7 11v4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4"/>
                    </svg>
                    Gerar QR Code
                  </span>
                  <span v-else class="btn-loader">
                    <div class="loader-dots"><div></div><div></div><div></div></div>
                  </span>
                </button>
              </div>

              <div v-else class="pix-generated">
                <div class="pix-success">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  <span>QR Code gerado com sucesso</span>
                </div>

                <div class="qr-wrapper">
                  <img :src="qrCodePix" alt="QR Code Pix" />
                  <div class="qr-overlay">
                    <span>R$ {{ formatPrice(total) }}</span>
                  </div>
                </div>

                <div class="pix-code-section">
                  <label>Código Pix (copie e cole no app)</label>
                  <div class="code-box">
                    <textarea readonly v-model="payloadPix"></textarea>
                    <button @click="copiarCodigo" class="btn-copy">
                      <svg v-if="!copied" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                      </svg>
                      <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span>{{ copied ? 'Copiado!' : 'Copiar' }}</span>
                    </button>
                  </div>
                </div>

                <button class="btn-primary" @click="pagar" :disabled="isProcessing">
                  <span v-if="!isProcessing">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    Já realizei o pagamento
                  </span>
                  <span v-else class="btn-loader">
                    <div class="loader-dots"><div></div><div></div><div></div></div>
                  </span>
                  <div class="btn-shine"></div>
                </button>
              </div>
            </div>
          </div>

        </div>

        <!-- RESUMO -->
        <aside class="summary-section">
          <div class="summary-card">
            <div class="summary-header">
              <h2>Resumo do Pedido</h2>
              <span class="item-count">{{ cart.length }} {{ cart.length === 1 ? 'item' : 'itens' }}</span>
            </div>

            <div class="items-list">
              <div v-for="item in cart" :key="item.productId" class="summary-item">
                <div class="item-image">
                  <img :src="item.image || placeholderImage" :alt="item.nome" @error="handleImageError" />
                </div>
                <div class="item-details">
                  <span class="item-name">{{ item.nome }}</span>
                  <span class="item-meta">Qtd: {{ item.quantidade }}</span>
                </div>
                <span class="item-price">R$ {{ formatPrice(item.preco * item.quantidade) }}</span>
              </div>
            </div>

            <div class="divider-gold"></div>

            <div class="calc-rows">
              <div class="calc-row">
                <span>Subtotal</span>
                <span>R$ {{ formatPrice(total) }}</span>
              </div>
              <div class="calc-row">
                <span>Frete</span>
                <span class="accent">Grátis</span>
              </div>
            </div>

            <div class="divider-gold"></div>

            <div class="total-row">
              <div class="total-info">
                <span class="total-label">Total</span>
                <span class="total-installments">em até 10x sem juros</span>
              </div>
              <span class="total-amount">R$ {{ formatPrice(total) }}</span>
            </div>

            <div class="security-footer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>Pagamento criptografado e seguro</span>
            </div>
          </div>
        </aside>

      </div>
    </div>

    <!-- Modal de Sucesso -->
    <Transition name="modal">
      <div v-if="showSuccess" class="modal-overlay" @click.self="showSuccess = false">
        <div class="modal-card success">
          <div class="success-animation">
            <div class="success-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div class="success-ring"></div>
          </div>
          <h2>Pedido Confirmado!</h2>
          <p>Seu pagamento foi processado com sucesso. Você receberá um e-mail com os detalhes do pedido.</p>
          <button class="btn-primary" @click="irParaHome">
            Continuar Comprando
          </button>
        </div>
      </div>
    </Transition>

    <!-- Toast -->
    <Transition name="toast">
      <div v-if="toast.show" class="toast" :class="toast.type">
        <svg v-if="toast.type === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="15" y1="9" x2="9" y2="15"/>
          <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>
        <span>{{ toast.message }}</span>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { useRouter, useRoute } from "vue-router"
import QRCode from "qrcode"
import axios from "axios"

const router = useRouter()
const route = useRoute()

const cart = ref([])
const isVip = ref(false)

const qrCodePix = ref("")
const payloadPix = ref("")
const mostrarPix = ref(false)
const paymentMethod = ref('card')
const isProcessing = ref(false)
const isGeneratingPix = ref(false)
const copied = ref(false)
const showSuccess = ref(false)

const toast = ref({ show: false, message: "", type: "success" })

/* ================= DETECTA VIP ================= */
onMounted(() => {
  if (route.query.vip === "true") {
    isVip.value = true

    cart.value = [
      {
        productId: "vip-001",
        nome: "KLK Couture Club VIP",
        preco: 79.9,
        quantidade: 1,
        image: ""
      }
    ]
  } else {
    const saved = localStorage.getItem("cart")
    if (saved) {
      try {
        cart.value = JSON.parse(saved)
      } catch {
        cart.value = []
      }
    }
  }
})

/* ================= TOTAL ================= */
const total = computed(() =>
  cart.value.reduce((a, b) => a + b.preco * b.quantidade, 0)
)

/* ================= FORM ================= */
const form = ref({
  nome: "",
  email: "",
  endereco: "",
  cidade: "",
  cep: "",
  cartao: "",
  validade: "",
  cvv: ""
})

const formatPrice = (value) => {
  return Number(value).toFixed(2).replace('.', ',')
}

/* ================= TOAST ================= */
const showToast = (message, type = "success") => {
  toast.value = { show: true, message, type }
  setTimeout(() => { toast.value.show = false }, 3500)
}

/* ================= AÇÕES ================= */
const voltar = () => {
  if (isVip.value) {
    router.push("/vip")
  } else {
    router.push("/carrinho")
  }
}

const irParaHome = () => router.push("/")

/* ================= PIX ================= */
const gerarPix = async () => {
  isGeneratingPix.value = true
  
  try {
    const payload = gerarPayloadPix({
      chave: "18236551652",
      nome: "Kaua Victor Guilherme Aquino",
      cidade: "BELOHORIZONTE",
      valor: total.value,
      txid: "PEDIDO" + Date.now()
    })

    payloadPix.value = payload
    qrCodePix.value = await QRCode.toDataURL(payload)
    mostrarPix.value = true
    showToast("QR Code Pix gerado!", "success")
  } catch (err) {
    showToast("Erro ao gerar QR Code", "error")
  } finally {
    isGeneratingPix.value = false
  }
}

function limparTexto(texto, max) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .toUpperCase()
    .substring(0, max)
}

function gerarPayloadPix({ chave, nome, cidade, valor, txid }) {
  function format(id, value) {
    const size = value.length.toString().padStart(2, "0")
    return id + size + value
  }

  const payloadSemCRC =
    format("00", "01") +
    format("26",
      format("00", "BR.GOV.BCB.PIX") +
      format("01", chave)
    ) +
    format("52", "0000") +
    format("53", "986") +
    format("54", valor.toFixed(2)) +
    format("58", "BR") +
    format("59", limparTexto(nome, 25)) +
    format("60", limparTexto(cidade, 15)) +
    format("62",
      format("05", limparTexto(txid, 25))
    ) +
    "6304"

  return payloadSemCRC + crc16(payloadSemCRC)
}

function crc16(payload) {
  let polinomio = 0x1021
  let resultado = 0xFFFF

  for (let i = 0; i < payload.length; i++) {
    resultado ^= payload.charCodeAt(i) << 8
    for (let j = 0; j < 8; j++) {
      resultado = (resultado & 0x8000)
        ? (resultado << 1) ^ polinomio
        : resultado << 1
      resultado &= 0xFFFF
    }
  }

  return resultado.toString(16).toUpperCase().padStart(4, "0")
}

/* ================= CEP ================= */
const buscarCEP = async () => {
  const cep = form.value.cep.replace(/\D/g, "")

  if (cep.length !== 8) {
    showToast("CEP inválido", "error")
    return
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await response.json()

    if (data.erro) {
      showToast("CEP não encontrado", "error")
      return
    }

    form.value.endereco = `${data.logradouro}, ${data.bairro}`
    form.value.cidade = `${data.localidade} - ${data.uf}`

    showToast("CEP encontrado!", "success")
  } catch {
    showToast("Erro ao buscar CEP", "error")
  }
}

/* ================= PAGAMENTO ================= */
const pagar = async () => {
  if (!form.value.nome || !form.value.email) {
    showToast("Preencha os campos obrigatórios", "error")
    return
  }

  isProcessing.value = true
  
  try {
    // 🔥 SALVA COMPRA
    await axios.post("http://localhost:3000/api/compras", {
      cliente: form.value.nome,
      email: form.value.email,
      itens: cart.value,
      total: total.value,
      metodo: paymentMethod.value,
      vip: isVip.value
    })

    // 🔥 NOVO: ATIVA VIP NO BACKEND
   const token = localStorage.getItem("token")
    if (isVip.value) {
      await axios.put(
  "http://localhost:3000/api/usuarios/vip",
  {},
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
)
    }

    localStorage.removeItem("cart")
    cart.value = []
    mostrarPix.value = false
    showSuccess.value = true

  } catch {
    showToast("Erro ao finalizar compra", "error")
    isProcessing.value = false
  }
}

const formatarCEP = () => {
  form.value.cep = form.value.cep
    .replace(/\D/g, "")
    .replace(/^(\d{5})(\d)/, "$1-$2")
    .substring(0, 9)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.checkout-page {
  position: relative;
  background: #050505;
  color: #e0e0e0;
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ===== AMBIENTE ===== */
.ambient-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.12;
}

.orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.5), transparent 70%);
  top: -150px;
  right: -100px;
  animation: floatOrb 18s ease-in-out infinite;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.3), transparent 70%);
  bottom: -100px;
  left: -100px;
  animation: floatOrb 22s ease-in-out infinite reverse;
}

@keyframes floatOrb {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(-20px, 20px) scale(1.1); }
}

.grid-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.012) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.012) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* ===== LAYOUT ===== */
.content-wrapper {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px 80px;
}

/* ===== NAVEGAÇÃO ===== */
.checkout-nav {
  padding: 30px 0;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  color: #555;
  font-size: 0.8rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  padding: 8px 0;
}

.btn-back svg {
  width: 18px;
  height: 18px;
  transition: transform 0.3s;
}

.btn-back:hover {
  color: #d4af37;
}

.btn-back:hover svg {
  transform: translateX(-4px);
}

/* ===== HEADER ===== */
.checkout-header {
  margin-bottom: 50px;
  text-align: center;
}

.eyebrow {
  display: inline-block;
  color: #d4af37;
  font-size: 0.7rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: 12px;
  font-weight: 600;
}

.checkout-header h1 {
  font-family: 'Cinzel', serif;
  font-size: 2.8rem;
  font-weight: 400;
  color: #fff;
  margin-bottom: 10px;
  line-height: 1.1;
}

.subtitle {
  color: #555;
  font-size: 0.95rem;
  font-weight: 300;
}

/* ===== GRID ===== */
.checkout-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 40px;
  align-items: start;
}

/* ===== FORM CARDS ===== */
.form-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-card {
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 20px;
  padding: 35px;
  transition: all 0.4s ease;
}

.form-card:hover {
  border-color: rgba(212, 175, 55, 0.12);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 30px;
}

.step-badge {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05));
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: #d4af37;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 700;
  font-family: 'Cinzel', serif;
}

.card-header h2 {
  font-family: 'Cinzel', serif;
  font-size: 1.1rem;
  font-weight: 500;
  color: #fff;
  letter-spacing: 1px;
}

/* ===== FORM GROUPS ===== */
.form-group {
  margin-bottom: 20px;
}

.form-group.full {
  width: 100%;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 600;
  margin-bottom: 10px;
}

.form-group label svg {
  width: 14px;
  height: 14px;
  opacity: 0.6;
}

.form-group input {
  width: 100%;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  color: #fff;
  font-size: 0.9rem;
  font-family: 'Inter', sans-serif;
  transition: all 0.3s ease;
  outline: none;
}

.form-group input::placeholder {
  color: #333;
}

.form-group input:focus {
  border-color: rgba(212, 175, 55, 0.3);
  background: rgba(255, 255, 255, 0.05);
  box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.03);
}

.form-group input.filled {
  border-color: rgba(212, 175, 55, 0.15);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

/* ===== PAYMENT TABS ===== */
.payment-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.tab-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  color: #555;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-btn svg {
  width: 18px;
  height: 18px;
}

.tab-btn:hover {
  background: rgba(255, 255, 255, 0.04);
  color: #888;
}

.tab-btn.active {
  background: rgba(212, 175, 55, 0.08);
  border-color: rgba(212, 175, 55, 0.25);
  color: #d4af37;
}

/* ===== PAYMENT PANEL ===== */
.payment-panel {
  animation: panelIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes panelIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ===== BOTÕES ===== */
.btn-primary {
  width: 100%;
  height: 56px;
  background: linear-gradient(135deg, #d4af37, #b8941f);
  color: #050505;
  border: none;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 10px;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(212, 175, 55, 0.25);
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-primary span {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-primary svg {
  width: 18px;
  height: 18px;
}

.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.7s;
}

.btn-primary:hover .btn-shine {
  left: 150%;
}

.btn-pix {
  width: 100%;
  height: 56px;
  background: linear-gradient(135deg, #00c853, #00a344);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.4s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.btn-pix:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 200, 83, 0.25);
}

.btn-pix:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-pix svg {
  width: 18px;
  height: 18px;
}

/* Loader nos botões */
.btn-loader {
  display: flex;
  align-items: center;
  justify-content: center;
}

.loader-dots {
  display: flex;
  gap: 6px;
}

.loader-dots div {
  width: 6px;
  height: 6px;
  background: currentColor;
  border-radius: 50%;
  animation: loader-bounce 1.4s ease-in-out infinite both;
}

.loader-dots div:nth-child(1) { animation-delay: -0.32s; }
.loader-dots div:nth-child(2) { animation-delay: -0.16s; }

@keyframes loader-bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

/* ===== PIX SECTION ===== */
.pix-intro {
  text-align: center;
  padding: 20px 0;
}

.pix-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background: rgba(0, 200, 83, 0.08);
  border: 1px solid rgba(0, 200, 83, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #00c853;
}

.pix-icon svg {
  width: 32px;
  height: 32px;
}

.pix-intro h3 {
  font-family: 'Cinzel', serif;
  font-size: 1.2rem;
  color: #fff;
  margin-bottom: 8px;
}

.pix-intro p {
  color: #555;
  font-size: 0.85rem;
  line-height: 1.6;
  margin-bottom: 25px;
  max-width: 280px;
  margin-left: auto;
  margin-right: auto;
}

/* Pix Gerado */
.pix-generated {
  animation: panelIn 0.4s ease;
}

.pix-success {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px;
  background: rgba(46, 204, 113, 0.08);
  border: 1px solid rgba(46, 204, 113, 0.15);
  border-radius: 10px;
  margin-bottom: 25px;
  color: #2ecc71;
  font-size: 0.85rem;
  font-weight: 500;
}

.pix-success svg {
  width: 18px;
  height: 18px;
}

.qr-wrapper {
  position: relative;
  width: 220px;
  height: 220px;
  margin: 0 auto 25px;
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qr-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.qr-overlay {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.8);
  color: #fff;
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.pix-code-section {
  margin-bottom: 25px;
}

.pix-code-section label {
  display: block;
  font-size: 0.75rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 600;
  margin-bottom: 10px;
}

.code-box {
  position: relative;
  display: flex;
  gap: 10px;
}

.code-box textarea {
  flex: 1;
  height: 90px;
  background: rgba(0, 200, 83, 0.03);
  border: 1px solid rgba(0, 200, 83, 0.1);
  border-radius: 10px;
  color: #00c853;
  font-family: 'Courier New', monospace;
  font-size: 0.75rem;
  padding: 12px;
  resize: none;
  outline: none;
  line-height: 1.5;
}

.btn-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 70px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  color: #888;
  cursor: pointer;
  transition: all 0.3s;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
}

.btn-copy:hover {
  background: rgba(212, 175, 55, 0.08);
  border-color: rgba(212, 175, 55, 0.2);
  color: #d4af37;
}

.btn-copy svg {
  width: 18px;
  height: 18px;
}

/* ===== RESUMO ===== */
.summary-section {
  position: relative;
}

.summary-card {
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 20px;
  padding: 30px;
  position: sticky;
  top: 30px;
  transition: all 0.4s;
}

.summary-card:hover {
  border-color: rgba(212, 175, 55, 0.1);
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.summary-header h2 {
  font-family: 'Cinzel', serif;
  font-size: 1rem;
  font-weight: 500;
  color: #fff;
  letter-spacing: 1px;
}

.item-count {
  font-size: 0.7rem;
  color: #444;
  background: rgba(255, 255, 255, 0.03);
  padding: 4px 12px;
  border-radius: 20px;
}

/* Items no resumo */
.items-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 25px;
  max-height: 300px;
  overflow-y: auto;
  padding-right: 5px;
}

.items-list::-webkit-scrollbar {
  width: 4px;
}

.items-list::-webkit-scrollbar-track {
  background: transparent;
}

.items-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.03);
}

.item-image {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  overflow: hidden;
  background: #111;
  flex-shrink: 0;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-details {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-name {
  font-size: 0.85rem;
  color: #ccc;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-meta {
  font-size: 0.75rem;
  color: #444;
}

.item-price {
  font-size: 0.9rem;
  color: #d4af37;
  font-weight: 600;
  font-family: 'Cinzel', serif;
  white-space: nowrap;
}

/* Divider */
.divider-gold {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.25), transparent);
  margin: 22px 0;
}

/* Cálculos */
.calc-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.calc-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: #666;
}

.calc-row .accent {
  color: #2ecc71;
  font-weight: 600;
}

/* Total */
.total-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.total-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.total-label {
  font-size: 1rem;
  color: #fff;
  font-weight: 600;
}

.total-installments {
  font-size: 0.7rem;
  color: #444;
}

.total-amount {
  font-size: 1.8rem;
  color: #d4af37;
  font-family: 'Cinzel', serif;
  font-weight: 600;
  line-height: 1;
}

/* Security footer */
.security-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
  font-size: 0.7rem;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.security-footer svg {
  width: 14px;
  height: 14px;
  color: #444;
}

/* ===== MODAL DE SUCESSO ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-card {
  background: rgba(18, 18, 18, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 50px 40px;
  width: 100%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
  animation: modalIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-card.success {
  border-color: rgba(46, 204, 113, 0.15);
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(30px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.success-animation {
  position: relative;
  width: 90px;
  height: 90px;
  margin: 0 auto 30px;
}

.success-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(46, 204, 113, 0.15), rgba(46, 204, 113, 0.05));
  border: 2px solid rgba(46, 204, 113, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2ecc71;
  position: relative;
  z-index: 2;
}

.success-circle svg {
  width: 40px;
  height: 40px;
}

.success-ring {
  position: absolute;
  inset: -10px;
  border: 1px solid rgba(46, 204, 113, 0.1);
  border-radius: 50%;
  animation: ringPulse 2s ease-out infinite;
}

@keyframes ringPulse {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.3); opacity: 0; }
}

.modal-card h2 {
  font-family: 'Cinzel', serif;
  font-size: 1.5rem;
  color: #fff;
  margin-bottom: 12px;
}

.modal-card p {
  color: #555;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 30px;
}

/* ===== TOAST ===== */
.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(18, 18, 18, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 14px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 500;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  z-index: 1001;
}

.toast.success {
  border-color: rgba(46, 204, 113, 0.3);
}

.toast.error {
  border-color: rgba(231, 76, 60, 0.3);
}

.toast svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.toast.success svg { color: #2ecc71; }
.toast.error svg { color: #e74c3c; }

/* Transições */
.modal-enter-active,
.modal-leave-active,
.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

/* ===== RESPONSIVO ===== */
@media (max-width: 1024px) {
  .checkout-grid {
    grid-template-columns: 1fr;
  }
  
  .summary-card {
    position: static;
  }
}

@media (max-width: 768px) {
  .content-wrapper {
    padding: 0 20px 60px;
  }
  
  .checkout-header h1 {
    font-size: 2rem;
  }
  
  .form-card {
    padding: 25px;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .payment-tabs {
    flex-direction: column;
  }
  
  .qr-wrapper {
    width: 180px;
    height: 180px;
  }
}
</style>