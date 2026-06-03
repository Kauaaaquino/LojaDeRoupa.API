<template>
  <div class="cart-page">
    <div class="ambient-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="grid-overlay"></div>
    </div>

    <div class="content-wrapper">

      <!-- Navegação -->
      <nav class="cart-nav">
        <button @click="voltarLoja" class="btn-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span>Voltar para a Coleção</span>
        </button>
      </nav>

      <!-- Header -->
      <header class="cart-header" v-if="!isLoading">
        <div class="title-wrap">
          <span class="eyebrow">Carrinho de Compras</span>
          <h1>Sua Seleção</h1>
        </div>
        <div class="cart-meta">
          <span class="cart-count">{{ cart.length }} {{ cart.length === 1 ? 'item' : 'itens' }}</span>
          <div class="divider-v"></div>
          <span class="cart-total-mini">R$ {{ total.toFixed(2) }}</span>
        </div>
      </header>

      <!-- Loading State -->
      <div v-if="isLoading" class="loading-state">
        <div class="spinner-ring">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
        <p>Carregando sua curadoria...</p>
      </div>

      <!-- Carrinho com Itens -->
      <div v-else-if="cart.length > 0" class="cart-grid">

        <section class="items-section">
          <TransitionGroup name="item-list" tag="div" class="items-list">
            <div v-for="(item, index) in cart" :key="item.cartId" class="luxury-card"
              :class="{ 'removing': item._removing }">
              <!-- Imagem -->
              <div class="image-box" @click="abrirProduto(item)">
                <img :src="item.imagem || '/placeholder-product.jpg'" :alt="item.product.nome" loading="lazy"
                  @error="handleImageError" />
                <div class="image-overlay">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
              </div>

              <!-- Conteúdo -->
              <div class="content-box">
                <div class="item-header">
                  <div class="product-info">
                    <span class="product-category" v-if="item.product.categoria">{{ item.product.categoria }}</span>
                    <h3 class="product-title" @click="abrirProduto(item)">{{ item.product.nome }}</h3>
                    <span class="product-sku">REF: {{ formatSKU(item.product._id) }}</span>
                  </div>
                  <button class="btn-remove" @click="confirmarRemocao(item)" title="Remover item"
                    :disabled="item._updating">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>

                <div class="item-footer">
                  <div class="qty-control">
                    <button @click="diminuir(item)" :disabled="item.quantidade <= 1 || item._updating" class="qty-btn">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>

                    <div class="qty-display">
                      <span class="qty-num">{{ item.quantidade }}</span>
                      <span class="qty-label">un</span>
                    </div>

                    <button @click="aumentar(item)" :disabled="item._updating" class="qty-btn">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>
                  </div>

                  <div class="price-block">
                    <transition name="price-flip" mode="out-in">
                      <div :key="item.quantidade + '-' + item.product.preco" class="price-wrap">
                        <span class="price-total">R$ {{ formatPrice(item.product.preco * item.quantidade) }}</span>
                        <span class="price-unit" v-if="item.quantidade > 1">
                          R$ {{ formatPrice(item.product.preco) }} / un
                        </span>
                      </div>
                    </transition>
                  </div>
                </div>
              </div>
            </div>
          </TransitionGroup>
        </section>

        <!-- Resumo -->
        <aside class="summary-section">
          <div class="summary-card" :class="{ 'sticky': isSticky }">
            <div class="summary-header">
              <h2>Resumo do Pedido</h2>
              <span class="item-count">{{ cart.length }} {{ cart.length === 1 ? 'item' : 'itens' }}</span>
            </div>

            <div class="summary-body">
              <div class="calc-row">
                <span class="calc-label">Subtotal</span>
                <span class="calc-value">R$ {{ formatPrice(total) }}</span>
              </div>

              <div class="calc-row">
                <span class="calc-label">Frete Expresso</span>
                <span class="calc-value accent">Grátis</span>
              </div>

              <div class="calc-row">
                <span class="calc-label">Impostos</span>
                <span class="calc-value">Inclusos</span>
              </div>

              <div class="calc-row promo-row" v-if="desconto > 0">
                <span class="calc-label">Desconto</span>
                <span class="calc-value discount">- R$ {{ formatPrice(desconto) }}</span>
              </div>
            </div>

            <div class="divider-gold"></div>

            <div class="total-section">
              <div class="total-info">
                <span class="total-label">Total</span>
                <span class="total-installments">em até 10x de R$ {{ formatPrice(total / 10) }}</span>
              </div>
              <span class="total-amount">R$ {{ formatPrice(total) }}</span>
            </div>

            <!-- Cupom -->
            <div class="promo-section">
              <div class="promo-input-wrap" :class="{ 'active': promoFocused }">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                  <path d="M12 7V3L8 7h8l-4-4v4z" />
                </svg>
                <input type="text" v-model="cupom" placeholder="Código promocional" @focus="promoFocused = true"
                  @blur="promoFocused = false" @keyup.enter="aplicarCupom" />
                <button @click="aplicarCupom" :disabled="!cupom">Aplicar</button>
              </div>
            </div>

            <button class="btn-checkout" @click="finalizar" :disabled="isProcessing">
              <span v-if="!isProcessing">
                Finalizar Compra
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
              <span v-else class="btn-loader">
                <div class="loader-dots">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </span>
              <div class="btn-shine"></div>
            </button>

            <div class="security-badges">
              <div class="badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Pagamento Seguro</span>
              </div>
              <div class="badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
                <span>Envio Garantido</span>
              </div>
            </div>
          </div>
        </aside>

      </div>

      <!-- Carrinho Vazio -->
      <div v-else class="empty-state">
        <div class="empty-visual">
          <div class="orbit-ring"></div>
          <div class="orbit-ring ring-2"></div>
          <svg class="bag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <h2>Sua Curadoria está Vazia</h2>
        <p>Descubra peças exclusivas em nossa nova coleção.</p>
        <button class="btn-discover" @click="voltarLoja">
          Explorar Coleção
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

    </div>

    <!-- Modal de Confirmação -->
    <Transition name="modal">
      <div v-if="showModal" class="modal-overlay" @click.self="cancelarRemocao">
        <div class="modal-card">
          <div class="modal-icon warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <h3>Remover Item</h3>
          <p>Tem certeza que deseja remover <strong>{{ itemParaRemover?.nome }}</strong> do seu carrinho?</p>
          <div class="modal-actions">
            <button class="btn-modal-secondary" @click="cancelarRemocao">Manter</button>
            <button class="btn-modal-primary danger" @click="executarRemocao">Remover</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Toast -->
    <Transition name="toast">
      <div v-if="toast.show" class="toast" :class="toast.type">
        <svg v-if="toast.type === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <svg v-else-if="toast.type === 'error'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <span>{{ toast.message }}</span>
      </div>
    </Transition>

    <Transition name="modal-fade">
  <div v-if="mostrarModalProduto" class="modal-overlay" @click="fecharProduto">
    <div class="modal-content" @click.stop>

      <button class="fechar-modal" @click="fecharProduto">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <!-- GALERIA -->
      <div class="modal-gallery">
        <div class="main-image-container" @mousemove="zoomImage" @mouseleave="resetZoom">
          <button class="nav prev" @click="prevImagem" v-if="produtoSelecionado?.imagens?.length > 1">‹</button>
          <Transition name="fade-scale" mode="out-in">
            <img
              :key="imagemAtual"
              :src="produtoSelecionado?.imagens?.[imagemAtual] || produtoSelecionado?.image"
              :alt="produtoSelecionado?.nome"
            />
          </Transition>
          <button class="nav next" @click="nextImagem" v-if="produtoSelecionado?.imagens?.length > 1">›</button>
        </div>

        <div v-if="produtoSelecionado?.imagens?.length > 1" class="gallery-controls">
          <div class="dots">
            <span
              v-for="(img, index) in produtoSelecionado.imagens"
              :key="'dot' + index"
              :class="{ active: imagemAtual === index }"
            ></span>
          </div>
          <div class="thumbnails-track">
            <div
              v-for="(img, index) in produtoSelecionado.imagens"
              :key="index"
              class="thumb-item"
              :class="{ active: imagemAtual === index }"
              @click="imagemAtual = index"
            >
              <img :src="img" />
            </div>
          </div>
        </div>
      </div>

      <!-- DETALHES -->
      <div class="modal-details">
        <header class="details-header">
          <div class="premium-tag">
            <span class="dot"></span>
            {{ produtoSelecionado?.categoria || 'KLK STORE' }}
          </div>
          <h2>{{ produtoSelecionado?.nome }}</h2>
          <div class="meta-info">
            <span class="modal-category">{{ produtoSelecionado?.marca }}</span>
            <span class="sku">REF: {{ formatSKU(produtoSelecionado?._id) }}</span>
          </div>
        </header>

        <div class="description-box">
          <p>{{ produtoSelecionado?.descricao || 'Peça exclusiva da coleção KLK. Confeccionada com materiais premium e acabamento refinado.' }}</p>
        </div>

        <div v-if="produtoSelecionado?.tamanhos?.length" class="size-section">
          <div class="section-header">
            <span class="label">Tamanho selecionado</span>
          </div>
          <div class="size-grid">
            <button
              v-for="size in produtoSelecionado.tamanhos"
              :key="size"
              class="size-option"
              :class="{ active: tamanhoModalSelecionado === size }"
              @click="tamanhoModalSelecionado = size"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <div class="purchase-footer">
          <div class="price-block">
            <span class="label-muted">Valor do item</span>
            <div class="price-value">R$ {{ formatPrice(produtoSelecionado?.preco) }}</div>
            <span class="price-qty" v-if="itemNoCarrinho?.quantidade > 1">
              {{ itemNoCarrinho.quantidade }}x no carrinho · R$ {{ formatPrice(produtoSelecionado?.preco * itemNoCarrinho.quantidade) }} total
            </span>
          </div>

          <div class="action-buttons">
            <button class="btn-main-buy" @click="fecharProduto">
              Continuar Comprando
            </button>
            <button class="btn-buy-now" @click="irParaCheckout">
              Finalizar Pedido
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</Transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from "vue"
import { useRouter } from "vue-router"
import axios from "axios"

const router = useRouter()
const cart = ref([])
const isLoading = ref(true)
const isProcessing = ref(false)
const isSticky = ref(false)
const promoFocused = ref(false)
const cupom = ref("")
const desconto = ref(0)
const showModal = ref(false)
const itemParaRemover = ref(null)

const mostrarModalProduto = ref(false)
const produtoSelecionado = ref(null)
const imagemAtual = ref(0)
const tamanhoModalSelecionado = ref(null)

const toast = ref({ show: false, message: "", type: "success" })

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 10000
})

const itemNoCarrinho = computed(() => {
  if (!produtoSelecionado.value) return null
  return cart.value.find(i => i.product._id === produtoSelecionado.value._id)
})

// Computed
const total = computed(() => {
  const subtotal = cart.value.reduce(
    (acc, item) =>
      acc + (item.product.preco * item.quantidade),
    0
  )

  return Math.max(0, subtotal - desconto.value)
})

// Helpers
const getUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"))
    return user?._id || user?.id || null
  } catch {
    return null
  }
}

const formatPrice = (value) => {
  return Number(value).toFixed(2).replace('.', ',')
}

const formatSKU = (id) => {
  if (!id) return 'N/A'
  return id.toString().substring(0, 8).toUpperCase()
}

const showToast = (message, type = "success") => {
  toast.value = { show: true, message, type }
  setTimeout(() => { toast.value.show = false }, 3500)
}

const updateGlobalState = () => {
  localStorage.setItem("cart", JSON.stringify(cart.value))
  window.dispatchEvent(new CustomEvent("cartUpdated", {
    detail: { count: cart.value.reduce((a, b) => a + b.quantidade, 0) }
  }))
}

// API Calls
const carregarCarrinho = async () => {
  isLoading.value = true
  const uid = getUserId()
  if (!uid) {
    // Carrega do localStorage se não houver usuário logado
    const saved = localStorage.getItem("cart")
    if (saved) {
      try {
        cart.value = JSON.parse(saved)
      } catch {
        cart.value = []
      }
    }
    isLoading.value = false
    return
  }

  try {
    const { data } = await api.get(`/cart/${uid}`)

cart.value = (data.products || [])
  .filter(item => item && item.product) // 🔥 remove itens inválidos
  .map((item) => ({
    ...item,
    product: item.product, // mantém padrão
    nome: item.product?.nome || "Produto",
    preco: item.product?.preco || 0,
    image: item.product?.image || null,
    productId: item.product?._id,
    quantidade: item.quantidade || 1,
    _updating: false
  }))
    updateGlobalState()
  } catch (error) {
    console.error("Erro ao carregar carrinho:", error)
    showToast("Erro ao carregar carrinho", "error")
    // Fallback para localStorage
    const saved = localStorage.getItem("cart")
    if (saved) {
      try {
        cart.value = JSON.parse(saved)
      } catch {
        cart.value = []
      }
    }
  } finally {
    isLoading.value = false
  }
}

const salvarCarrinho = async () => {

  const uid = getUserId()

  updateGlobalState()

  if (!uid) return

  try {

    for (const item of cart.value) {

      await api.put(
        `/cart/${uid}/${item.product._id}`,
        {
          quantidade: item.quantidade
        }
      )

    }

  } catch (error) {

    console.error("Erro ao salvar carrinho:", error)

    showToast(
      "Erro ao sincronizar carrinho",
      "error"
    )
  }
}

// =========================
// MODAL PRODUTO (🔥 AQUI)
// =========================
const abrirProduto = async (item) => {
  try {
    // Tenta buscar dados completos da API
    const { data } = await api.get(`/api/produtos/${item.productId || item.product._id}`)
    produtoSelecionado.value = data
  } catch (err) {
    // Fallback: usa os dados que já temos no item do carrinho
    produtoSelecionado.value = {
      ...item.product,
      imagens: item.product.imagens || (item.image ? [item.image] : []),
    }
  }
  imagemAtual.value = 0
  tamanhoModalSelecionado.value = null
  mostrarModalProduto.value = true
  document.body.style.overflow = 'hidden'
}

// Navegação de imagens
const nextImagem = () => {
  const imgs = produtoSelecionado.value?.imagens
  if (!imgs?.length) return
  imagemAtual.value = (imagemAtual.value + 1) % imgs.length
}

const prevImagem = () => {
  const imgs = produtoSelecionado.value?.imagens
  if (!imgs?.length) return
  imagemAtual.value = (imagemAtual.value - 1 + imgs.length) % imgs.length
}

// Zoom na imagem
const zoomImage = (e) => {
  const img = e.currentTarget.querySelector('img')
  if (!img) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  img.style.transformOrigin = `${x}% ${y}%`
  img.style.transform = 'scale(1.4)'
}

const resetZoom = (e) => {
  const img = e.currentTarget.querySelector('img')
  if (img) img.style.transform = 'scale(1)'
}

// Ir direto pro checkout
const irParaCheckout = () => {
  fecharProduto()
  router.push('/checkout')
}
// Actions
const aumentar = async (item) => {
  item._updating = true
  item.quantidade++
  await salvarCarrinho()
  item._updating = false
}

const diminuir = async (item) => {
  if (item.quantidade <= 1) return
  item._updating = true
  item.quantidade--
  await salvarCarrinho()
  item._updating = false
}

const confirmarRemocao = (item) => {
  itemParaRemover.value = item
  showModal.value = true
}

const cancelarRemocao = () => {
  showModal.value = false
  itemParaRemover.value = null
}

const executarRemocao = async () => {
  if (!itemParaRemover.value) return

  const item = itemParaRemover.value
  item._removing = true
  showModal.value = false

  await new Promise(r => setTimeout(r, 300))

  await api.delete(
    `/cart/${getUserId()}/${item.product._id}`
  )

  cart.value = cart.value.filter(
    p => p.product._id !== item.product._id
  )

  await salvarCarrinho()

  showToast(
    `${item.product.nome} removido do carrinho`,
    "success"
  ), itemParaRemover.value = null
}

const aplicarCupom = () => {
  if (!cupom.value.trim()) return

  // Simulação de validação de cupom
  const codigo = cupom.value.trim().toUpperCase()
  if (codigo === "VERITAS10") {
    desconto.value = total.value * 0.1
    showToast("Cupom aplicado: 10% de desconto!", "success")
  } else if (codigo === "LUXO20") {
    desconto.value = total.value * 0.2
    showToast("Cupom aplicado: 20% de desconto!", "success")
  } else {
    showToast("Cupom inválido ou expirado", "error")
    desconto.value = 0
  }
}

const finalizar = async () => {
  if (cart.value.length === 0) {
    showToast("Seu carrinho está vazio", "error")
    return
  }

  isProcessing.value = true
  try {
    // Simula processamento
    await new Promise(r => setTimeout(r, 1500))
    router.push("/checkout")
  } catch (error) {
    showToast("Erro ao processar. Tente novamente.", "error")
    isProcessing.value = false
  }
}

const voltarLoja = () => router.push("/")

const verProduto = (id) => {
  //! Substituir por chamada do modal de detalhes
  router.push(`/produto/${id}`)
}

const handleImageError = (e) => {
  e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect fill="%23111" width="400" height="500"/><text fill="%23333" font-family="sans-serif" font-size="14" x="50%" y="50%" text-anchor="middle">Imagem indisponível</text></svg>'
}

// Scroll handler para sticky summary
const handleScroll = () => {
  isSticky.value = window.scrollY > 100
}

onMounted(() => {
  carregarCarrinho()
  window.addEventListener("scroll", handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.cart-page {
  position: relative;
  background-color: #050505;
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
  filter: blur(100px);
  opacity: 0.15;
}

.orb-1 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.4), transparent 70%);
  top: -200px;
  right: -200px;
  animation: floatOrb 20s ease-in-out infinite;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.2), transparent 70%);
  bottom: -100px;
  left: -100px;
  animation: floatOrb 25s ease-in-out infinite reverse;
}

@keyframes floatOrb {

  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }

  50% {
    transform: translate(-30px, 30px) scale(1.1);
  }
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
  background-size: 60px 60px;
}

/* ===== LAYOUT ===== */
.content-wrapper {
  position: relative;
  z-index: 1;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 40px 100px;
}

/* ===== NAVEGAÇÃO ===== */
.cart-nav {
  padding: 30px 0;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  color: #666;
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
  transition: transform 0.3s ease;
}

.btn-back:hover {
  color: #d4af37;
}

.btn-back:hover svg {
  transform: translateX(-4px);
}

/* ===== HEADER ===== */
.cart-header {
  margin-bottom: 50px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-bottom: 25px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.eyebrow {
  display: block;
  color: #d4af37;
  font-size: 0.7rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: 10px;
  font-weight: 500;
}

.cart-header h1 {
  font-family: 'Cinzel', serif;
  font-size: 2.8rem;
  font-weight: 400;
  color: #fff;
  line-height: 1.1;
}

.cart-meta {
  display: flex;
  align-items: center;
  gap: 16px;
}

.cart-count {
  color: #888;
  font-size: 0.9rem;
  font-weight: 400;
}

.divider-v {
  width: 1px;
  height: 20px;
  background: rgba(255, 255, 255, 0.1);
}

.cart-total-mini {
  color: #d4af37;
  font-size: 1.1rem;
  font-weight: 600;
  font-family: 'Cinzel', serif;
}

/* ===== LOADING ===== */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120px 0;
  gap: 24px;
}

.spinner-ring {
  display: inline-block;
  position: relative;
  width: 60px;
  height: 60px;
}

.spinner-ring div {
  box-sizing: border-box;
  display: block;
  position: absolute;
  width: 48px;
  height: 48px;
  margin: 6px;
  border: 2px solid #d4af37;
  border-radius: 50%;
  animation: spinner-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
  border-color: #d4af37 transparent transparent transparent;
}

.spinner-ring div:nth-child(1) {
  animation-delay: -0.45s;
}

.spinner-ring div:nth-child(2) {
  animation-delay: -0.3s;
}

.spinner-ring div:nth-child(3) {
  animation-delay: -0.15s;
}

@keyframes spinner-ring {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.loading-state p {
  color: #555;
  font-size: 0.9rem;
  letter-spacing: 1px;
}

/* ===== GRID ===== */
.cart-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 50px;
  align-items: start;
}

/* ===== ITENS ===== */
.items-section {
  min-height: 200px;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Card de Item */
.luxury-card {
  display: flex;
  gap: 28px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}

.luxury-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.2), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}

.luxury-card:hover {
  transform: translateY(-3px);
  border-color: rgba(212, 175, 55, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.luxury-card:hover::before {
  opacity: 1;
}

.luxury-card.removing {
  opacity: 0;
  transform: translateX(-50px) scale(0.95);
}

/* Imagem */
.image-box {
  width: 150px;
  height: 190px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  background: #111;
  flex-shrink: 0;
  cursor: pointer;
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.2, 1, 0.3, 1);
}

.image-box:hover img {
  transform: scale(1.08);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s;
}

.image-box:hover .image-overlay {
  opacity: 1;
}

.image-overlay svg {
  width: 24px;
  height: 24px;
  color: #fff;
}

/* Conteúdo */
.content-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.product-info {
  min-width: 0;
}

.product-category {
  display: inline-block;
  font-size: 0.65rem;
  color: #d4af37;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 600;
  margin-bottom: 6px;
  padding: 3px 10px;
  background: rgba(212, 175, 55, 0.08);
  border-radius: 4px;
}

.product-title {
  font-family: 'Cinzel', serif;
  font-size: 1.25rem;
  color: #fff;
  font-weight: 500;
  margin-bottom: 6px;
  cursor: pointer;
  transition: color 0.3s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-title:hover {
  color: #d4af37;
}

.product-sku {
  color: #444;
  font-size: 0.7rem;
  letter-spacing: 1px;
  font-family: 'Inter', monospace;
}

.btn-remove {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #444;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  flex-shrink: 0;
}

.btn-remove svg {
  width: 16px;
  height: 16px;
}

.btn-remove:hover {
  background: rgba(231, 76, 60, 0.1);
  border-color: rgba(231, 76, 60, 0.3);
  color: #e74c3c;
}

.btn-remove:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Footer do Item */
.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 20px;
}

/* Quantidade */
.qty-control {
  display: flex;
  align-items: center;
  gap: 2px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 4px;
}

.qty-btn {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: none;
  border: none;
  color: #888;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.qty-btn svg {
  width: 14px;
  height: 14px;
}

.qty-btn:hover:not(:disabled) {
  background: rgba(212, 175, 55, 0.1);
  color: #d4af37;
}

.qty-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.qty-display {
  min-width: 50px;
  text-align: center;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 2px;
}

.qty-num {
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
}

.qty-label {
  font-size: 0.75rem;
  color: #555;
}

/* Preço */
.price-block {
  text-align: right;
}

.price-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.price-total {
  font-size: 1.3rem;
  color: #d4af37;
  font-weight: 600;
  font-family: 'Cinzel', serif;
}

.price-unit {
  font-size: 0.75rem;
  color: #444;
}

/* ===== RESUMO ===== */
.summary-section {
  position: relative;
}

.summary-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  padding: 35px;
  transition: all 0.4s;
}

.summary-card.sticky {
  position: sticky;
  top: 30px;
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.summary-header h2 {
  font-family: 'Cinzel', serif;
  font-size: 1.1rem;
  font-weight: 500;
  color: #fff;
  letter-spacing: 1px;
}

.item-count {
  font-size: 0.75rem;
  color: #555;
  background: rgba(255, 255, 255, 0.03);
  padding: 4px 12px;
  border-radius: 20px;
}

.summary-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.calc-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
}

.calc-label {
  color: #666;
}

.calc-value {
  color: #aaa;
  font-weight: 500;
}

.calc-value.accent {
  color: #2ecc71;
  font-weight: 600;
}

.calc-value.discount {
  color: #2ecc71;
}

.promo-row {
  padding-top: 12px;
  border-top: 1px dashed rgba(255, 255, 255, 0.06);
}

.divider-gold {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent);
  margin: 28px 0;
}

/* Total */
.total-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 25px;
}

.total-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.total-label {
  font-size: 1rem;
  color: #fff;
  font-weight: 600;
}

.total-installments {
  font-size: 0.75rem;
  color: #555;
}

.total-amount {
  font-size: 2rem;
  color: #d4af37;
  font-family: 'Cinzel', serif;
  font-weight: 600;
  line-height: 1;
}

/* Cupom */
.promo-section {
  margin-bottom: 20px;
}

.promo-input-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 4px 4px 4px 14px;
  transition: all 0.3s;
}

.promo-input-wrap.active {
  border-color: rgba(212, 175, 55, 0.3);
  background: rgba(212, 175, 55, 0.02);
}

.promo-input-wrap svg {
  width: 16px;
  height: 16px;
  color: #555;
  flex-shrink: 0;
}

.promo-input-wrap input {
  flex: 1;
  background: none;
  border: none;
  color: #fff;
  font-size: 0.85rem;
  font-family: 'Inter', sans-serif;
  outline: none;
}

.promo-input-wrap input::placeholder {
  color: #444;
}

.promo-input-wrap button {
  padding: 8px 16px;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: #d4af37;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s;
  font-family: 'Inter', sans-serif;
}

.promo-input-wrap button:hover:not(:disabled) {
  background: rgba(212, 175, 55, 0.2);
}

.promo-input-wrap button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

/* Botão Checkout */
.btn-checkout {
  width: 100%;
  height: 58px;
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
}

.btn-checkout:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
}

.btn-checkout:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-checkout span {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-checkout svg {
  width: 18px;
  height: 18px;
}

.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.7s;
}

.btn-checkout:hover .btn-shine {
  left: 150%;
}

/* Loader no botão */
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
  background: #050505;
  border-radius: 50%;
  animation: loader-bounce 1.4s ease-in-out infinite both;
}

.loader-dots div:nth-child(1) {
  animation-delay: -0.32s;
}

.loader-dots div:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes loader-bounce {

  0%,
  80%,
  100% {
    transform: scale(0);
  }

  40% {
    transform: scale(1);
  }
}

/* Badges de Segurança */
.security-badges {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
}

.badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.65rem;
  color: #444;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.badge svg {
  width: 14px;
  height: 14px;
  color: #555;
}

/* ===== ESTADO VAZIO ===== */
.empty-state {
  text-align: center;
  padding: 100px 0 60px;
}

.empty-visual {
  position: relative;
  width: 140px;
  height: 140px;
  margin: 0 auto 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.orbit-ring {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(212, 175, 55, 0.1);
  border-radius: 50%;
  animation: orbit 8s linear infinite;
}

.orbit-ring.ring-2 {
  inset: 15px;
  border-color: rgba(212, 175, 55, 0.05);
  animation-direction: reverse;
  animation-duration: 12s;
}

@keyframes orbit {
  to {
    transform: rotate(360deg);
  }
}

.bag-icon {
  width: 48px;
  height: 48px;
  color: rgba(212, 175, 55, 0.3);
}

.empty-state h2 {
  font-family: 'Cinzel', serif;
  font-size: 1.8rem;
  color: #fff;
  margin-bottom: 12px;
  font-weight: 400;
}

.empty-state p {
  color: #555;
  font-size: 0.95rem;
  margin-bottom: 35px;
  max-width: 300px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.btn-discover {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 32px;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(212, 175, 55, 0.05));
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: #d4af37;
  border-radius: 10px;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.4s;
}

.btn-discover:hover {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.1));
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(212, 175, 55, 0.1);
}

.btn-discover svg {
  width: 16px;
  height: 16px;
  transition: transform 0.3s;
}

.btn-discover:hover svg {
  transform: translateX(4px);
}

/* ===== MODAL ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-card {
  background: rgba(18, 18, 18, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 380px;
  text-align: center;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
  animation: modalIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }

  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.modal-icon.warning {
  background: rgba(231, 76, 60, 0.1);
  border: 1px solid rgba(231, 76, 60, 0.2);
  color: #e74c3c;
}

.modal-icon svg {
  width: 24px;
  height: 24px;
}

.modal-card h3 {
  font-family: 'Cinzel', serif;
  font-size: 1.3rem;
  color: #fff;
  margin-bottom: 10px;
}

.modal-card p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 28px;
}

.modal-card p strong {
  color: #aaa;
}

.modal-actions {
  display: flex;
  gap: 10px;
}

.btn-modal-secondary,
.btn-modal-primary {
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-modal-secondary {
  background: rgba(255, 255, 255, 0.05);
  color: #888;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.btn-modal-secondary:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.btn-modal-primary {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: #fff;
}

.btn-modal-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(231, 76, 60, 0.3);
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

.toast.info {
  border-color: rgba(212, 175, 55, 0.3);
}

.toast svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.toast.success svg {
  color: #2ecc71;
}

.toast.error svg {
  color: #e74c3c;
}

.toast.info svg {
  color: #d4af37;
}

/* ===== ANIMAÇÕES ===== */
/* Lista de Itens */
.item-list-enter-active,
.item-list-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.item-list-enter-from,
.item-list-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.item-list-leave-active {
  position: absolute;
  width: calc(100% - 0px);
}

/* Preço */
.price-flip-enter-active,
.price-flip-leave-active {
  transition: all 0.3s ease;
}

.price-flip-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.price-flip-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* Modal */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* Toast */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

/* ===== RESPONSIVO ===== */
@media (max-width: 1024px) {
  .cart-grid {
    grid-template-columns: 1fr;
  }

  .summary-card.sticky {
    position: static;
  }
}

@media (max-width: 768px) {
  .content-wrapper {
    padding: 0 20px 60px;
  }

  .cart-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .cart-header h1 {
    font-size: 2rem;
  }

  .luxury-card {
    flex-direction: column;
    gap: 20px;
  }

  .image-box {
    width: 100%;
    height: 280px;
  }

  .item-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .price-block {
    text-align: left;
    width: 100%;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
  }

  .security-badges {
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
}

/* ===== MODAL PRODUTO (igual ao da coleção) ===== */
.modal-content {
  background: linear-gradient(145deg, #111111, #181818, #0d0d0d);
  width: 1280px;
  max-width: 96%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  position: relative;
  border: 1px solid rgba(194, 155, 107, 0.12);
  box-shadow: 0 50px 100px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.02);
  overflow: hidden;
  max-height: 95vh;
}

.fechar-modal {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 100;
  opacity: .6;
  color: white;
  transition: .3s ease;
}

.fechar-modal:hover {
  opacity: 1;
  transform: scale(1.1) rotate(90deg);
  color: #c29b6b;
}

.modal-gallery {
  background: radial-gradient(circle at top left, rgba(194, 155, 107, .08), transparent 40%), #0f0f0f;
  padding: 35px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-right: 1px solid rgba(255, 255, 255, .05);
}

.main-image-container {
  width: 100%;
  height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(145deg, #191919, #101010);
}

.main-image-container img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform .5s ease, filter .4s ease;
  filter: drop-shadow(0 20px 35px rgba(0, 0, 0, .55));
}

.nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, .45);
  border: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  color: white;
  font-size: 34px;
  cursor: pointer;
  z-index: 5;
  transition: .3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav:hover { background: #c29b6b; color: #000; }
.nav.prev { left: 10px; }
.nav.next { right: 10px; }

.gallery-controls { margin-top: 20px; width: 100%; }

.dots {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-bottom: 20px;
}

.dots span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, .2);
  transition: .3s ease;
}

.dots span.active { background: #c29b6b; transform: scale(1.3); }

.thumbnails-track {
  display: flex;
  gap: 10px;
  justify-content: center;
  overflow-x: auto;
  padding-bottom: 10px;
}

.thumb-item {
  width: 55px;
  height: 65px;
  cursor: pointer;
  opacity: .45;
  border: 1px solid transparent;
  transition: .3s ease;
  flex-shrink: 0;
}

.thumb-item.active { opacity: 1; border-color: #c29b6b; }
.thumb-item img { width: 100%; height: 100%; object-fit: cover; }

.modal-details {
  padding: 40px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background: linear-gradient(180deg, #151515, #0d0d0d);
  color: white;
  scrollbar-width: thin;
  scrollbar-color: #c29b6b #111;
}

.details-header { margin-bottom: 20px; }

.premium-tag {
  color: #c29b6b;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  text-transform: uppercase;
}

.premium-tag .dot {
  width: 4px;
  height: 4px;
  background: #c29b6b;
  border-radius: 50%;
  box-shadow: 0 0 10px #c29b6b;
}

.modal-details h2 {
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  line-height: 1.2;
  margin: 0 0 10px;
  color: #fff;
}

.meta-info {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 11px;
  color: rgba(255, 255, 255, .45);
  margin-bottom: 25px;
}

.description-box {
  color: rgba(255, 255, 255, .72);
  line-height: 1.8;
  font-size: 14px;
  margin-bottom: 25px;
}

.size-section { margin-bottom: 20px; }

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.label { color: #fff; font-size: 12px; font-weight: 600; }

.size-grid { display: flex; flex-wrap: wrap; gap: 12px; margin: 12px 0 20px; }

.size-option {
  width: 50px;
  height: 50px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, .08);
  background: rgba(255, 255, 255, .03);
  color: white;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: .3s ease;
}

.size-option:hover { border-color: #c29b6b; transform: translateY(-2px); }
.size-option.active { background: #c29b6b; color: #000; border-color: #c29b6b; box-shadow: 0 10px 25px rgba(194, 155, 107, .25); }

.purchase-footer {
  margin-top: auto;
  border-top: 1px solid rgba(255, 255, 255, .06);
  padding-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.label-muted { color: rgba(255, 255, 255, .5); font-size: 11px; display: block; margin-bottom: 4px; }

.price-value { font-size: 34px; font-weight: 700; color: #c29b6b; line-height: 1; }

.price-qty { font-size: 12px; color: rgba(255, 255, 255, .4); display: block; margin-top: 6px; }

.action-buttons { display: flex; flex-direction: column; gap: 10px; width: 100%; }

.btn-main-buy {
  width: 100%;
  min-height: 58px;
  border: 1px solid rgba(255, 255, 255, .15);
  background: transparent;
  color: white;
  text-transform: uppercase;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .15em;
  cursor: pointer;
  border-radius: 16px;
  transition: .35s ease;
}

.btn-main-buy:hover { background: rgba(255, 255, 255, .08); transform: translateY(-2px); }

.btn-buy-now {
  width: 100%;
  min-height: 58px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, #c29b6b, #e3c08e);
  color: #000;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .15em;
  font-size: 11px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: .35s ease;
  box-shadow: 0 15px 35px rgba(194, 155, 107, .25);
}

.btn-buy-now:hover { transform: translateY(-3px); box-shadow: 0 20px 45px rgba(194, 155, 107, .35); }

/* Animações */
.fade-scale-enter-active { transition: .4s ease; }
.fade-scale-enter-from { opacity: 0; transform: scale(.96); }

.modal-fade-enter-active,
.modal-fade-leave-active { transition: .35s ease; }

.modal-fade-enter-from,
.modal-fade-leave-to { opacity: 0; }

@media (max-width: 1100px) {
  .modal-content { grid-template-columns: 1fr; overflow-y: auto; }
  .modal-gallery { border-right: none; border-bottom: 1px solid rgba(255, 255, 255, .05); }
}

@media (max-width: 768px) {
  .modal-content { max-width: 100%; max-height: 96vh; }
  .modal-details { padding: 24px; }
  .modal-details h2 { font-size: 24px; }
  .price-value { font-size: 28px; }
  .main-image-container { height: 280px; }
}
</style>