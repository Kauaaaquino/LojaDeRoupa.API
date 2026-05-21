<template>
  <div class="colecao">
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="subtitle">ESTILO & EXCLUSIVIDADE</span>
        <h1>Coleção KLK</h1>
        <p>Luxo contemporâneo para homens que definem seu próprio estilo com audácia e sofisticação.</p>
        <div class="scroll-indicator">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
        </div>
      </div>
    </section>
    <div class="container">
      <nav class="filtros-container">
        <div class="filtros">
          <button v-for="marca in ['Todas', 'Prada', 'KLK', 'Louis Vuitton', 'Gucci']" :key="marca"
            @click="marcaSelecionada = marca" :class="['filter-btn', { active: marcaSelecionada === marca }]">
            {{ marca }}
          </button>
        </div>
      </nav>

      <section class="produtos">
        <div v-for="produto in produtosFiltrados" :key="produto.id" class="produto-card">
          <div class="image-wrapper" @click="abrirModal(produto)">
            <img :src="produto.imagens ? produto.imagens[0] : produto.imagem" :alt="produto.nome" loading="lazy">

            <div class="badge-status">
              <span v-if="produto.exclusivo && !assinante" class="locked-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4" />
                </svg>
                MEMBRO VIP
              </span>
              <span v-else-if="produto.exclusivo && assinante" class="vip-badge">ACESSO LIBERADO</span>
            </div>

            <div class="quick-view-overlay">
              <span>{{ produto.exclusivo && !assinante ? 'Desbloquear Peça' : 'Ver Detalhes' }}</span>
            </div>
          </div>

          <div class="info">
            <span class="categoria">{{ produto.categoria }}</span>
            <div class="info-header">
              <h3>{{ produto.nome }}</h3>
              <p class="preco">R$ {{ produto.preco }}</p>
            </div>
            <button class="btn-card-action" @click="abrirModal(produto)">
              {{ produto.exclusivo && !assinante ? "Solicitar Acesso" : "Visualizar" }}
            </button>
          </div>
        </div>
      </section>

      <Transition name="modal-fade">
        <div v-if="mostrarModal" class="modal-overlay" @click="fecharModal">
          <div class="modal-content" @click.stop>

            <button class="fechar-modal" @click="fecharModal">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div class="modal-gallery">
              <div class="main-image-container" @mousemove="zoomImage" @mouseleave="resetZoom">
                <button class="nav prev" @click="prevImagem">‹</button>
                <Transition name="fade-scale" mode="out-in">
                  <img :key="imagemAtual"
                    :src="produtoSelecionado?.imagens ? produtoSelecionado?.imagens[imagemAtual] : produtoSelecionado?.imagem" />
                </Transition>
                <Transition name="modal-fade">
                  <div v-if="guiaMedidasAberto" class="modal-overlay" @click="fecharGuiaMedidas">

                    <div class="guia-modal" @click.stop>

                      <button class="fechar-modal" @click="fecharGuiaMedidas">✕</button>

                      <h2>Guia de Medidas</h2>
                      <p class="guia-sub">Escolha o tamanho ideal com base nas suas medidas</p>

                      <table class="guia-tabela">
                        <thead>
                          <tr>
                            <th>Tamanho</th>
                            <th>Peito (cm)</th>
                            <th>Cintura (cm)</th>
                            <th>Ombro (cm)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>P</td>
                            <td>96-100</td>
                            <td>78-82</td>
                            <td>44</td>
                          </tr>
                          <tr>
                            <td>M</td>
                            <td>100-104</td>
                            <td>82-86</td>
                            <td>46</td>
                          </tr>
                          <tr>
                            <td>G</td>
                            <td>104-108</td>
                            <td>86-90</td>
                            <td>48</td>
                          </tr>
                          <tr>
                            <td>GG</td>
                            <td>108-114</td>
                            <td>90-96</td>
                            <td>50</td>
                          </tr>
                        </tbody>
                      </table>

                      <div class="guia-dica">
                        💡 Dica: Se você prefere um caimento mais ajustado, escolha um tamanho menor.
                      </div>

                    </div>

                  </div>
                </Transition>
                <button class="nav next" @click="nextImagem">›</button>
              </div>

              <div v-if="produtoSelecionado?.imagens" class="gallery-controls">
                <div class="dots">
                  <span v-for="(img, index) in produtoSelecionado?.imagens" :key="'dot' + index"
                    :class="{ active: imagemAtual === index }"></span>
                </div>
                <div class="thumbnails-track">
                  <div v-for="(img, index) in produtoSelecionado?.imagens" :key="index" class="thumb-item"
                    :class="{ active: imagemAtual === index }" @click="imagemAtual = index">
                    <img :src="img" />
                  </div>
                </div>
              </div>
            </div>

            <div class="modal-details">
              <header class="details-header">
                <div class="premium-tag">
                  <span class="dot"></span> EDIÇÃO LIMITADA KLK
                </div>
                <h2>{{ produtoSelecionado?.nome }}</h2>
                <div class="meta-info">
                  <span class="modal-category">{{ produtoSelecionado?.categoria }}</span>
                  <span class="sku">REF: KLK-{{ produtoSelecionado?.id }}</span>
                </div>
              </header>

              <div class="description-box">
                <p>{{ produtoSelecionado?.descricao }}</p>
              </div>

              <div v-if="produtoSelecionado?.tamanhos" class="size-section">
                <div class="section-header">
                  <span class="label">Selecione o Tamanho</span>
                  <button class="size-guide" @click="abrirGuiaMedidas">
                    Guia de Medidas
                  </button>
                </div>
                <div class="size-grid">
                  <button v-for="size in produtoSelecionado?.tamanhos" :key="size" @click="tamanhoSelecionado = size"
                    :class="['size-option', { active: tamanhoSelecionado === size }]">
                    {{ size }}
                  </button>
                </div>
              </div>

              <div class="purchase-footer">
                <div class="price-block">
                  <span class="label">Valor do Investimento</span>
                  <div class="price-value">R$ {{ produtoSelecionado?.preco }}</div>
                </div>

                <div class="action-buttons">
                  <template v-if="assinante">
                    <button class="btn-main-buy" @click="comprar">Adicionar à Sacola</button>
                    <button class="btn-buy-now" @click="comprarAgora">Comprar Agora</button>
                  </template>
                  <button v-else class="btn-vip-unlock" @click="assinar">
                    Obter Acesso VIP 💎
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </Transition>
    </div>

    <Transition name="toast-slide">
      <div v-if="toast.visivel" :class="['toast-notification', toast.tipo]">
        <div class="toast-content">
          <span class="toast-icon">{{ toast.tipo === 'vip' ? '✨' : '✓' }}</span>
          <p>{{ toast.mensagem }}</p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script lang="ts">
import axios from "axios";
import { authStore } from "../store/auth";
import { IProduto } from "../interface/IProduto";
import { useRouter } from "vue-router";

export default {
  name: "ColecaoKLK",
  data(): {
    produtos: IProduto[];
    produtoSelecionado: IProduto | null;
    tamanhoSelecionado: string | null;
    marcaSelecionada: string;
    assinante: boolean;
    mostrarModal: boolean;
    imagemAtual: number;
    guiaMedidasAberto: boolean;
    toast: { visivel: boolean; mensagem: string; tipo: string };
  } {
    return {
      produtos: [],
      produtoSelecionado: null,
      tamanhoSelecionado: null,
      marcaSelecionada: "Todas",
      assinante: false,
      mostrarModal: false,
      imagemAtual: 0,
      guiaMedidasAberto: false,
      toast: { visivel: false, mensagem: "", tipo: "" }
    };
  },
  computed: {
    produtosFiltrados(): IProduto[] {
      let lista = this.produtos;

      if (this.marcaSelecionada !== "Todas") {
        lista = lista.filter(p => p.marca === this.marcaSelecionada);
      }

      return lista;
    }
  },
  async mounted() {
    this.assinante = localStorage.getItem("assinante") === "true";

    const token = localStorage.getItem("token");

    try {
      const response = await axios.get<IProduto[]>(
        "http://localhost:3000/api/produtos",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      this.produtos = response.data;

    } catch (error: any) {
      console.error(error.response?.data || error);
    }
  },
  methods: {
    abrirModal(produto: IProduto) {
      if (produto.exclusivo && !this.assinante) {
        this.mostrarToast("Conteúdo reservado para membros VIP", "vip");
        return;
      }
      this.produtoSelecionado = produto;
      this.tamanhoSelecionado = null;
      this.imagemAtual = 0;
      this.mostrarModal = true;
      document.body.style.overflow = 'hidden';
    },
    abrirGuiaMedidas() {
      this.guiaMedidasAberto = true
      document.body.style.overflow = 'hidden'
    },
    fecharGuiaMedidas() {
      this.guiaMedidasAberto = false
      document.body.style.overflow = 'auto'
    },
    fecharModal() {
      this.mostrarModal = false;
      document.body.style.overflow = 'auto';
    },
    async comprar() {
  // 🔹 garante que existe produto
  const produto = this.produtoSelecionado;
  if (!produto) return;

  const userRaw = localStorage.getItem("user");

  if (!userRaw) {
    this.mostrarToast("Identifique-se...", "vip");
    return;
  }

  // 🔹 garante que user não é null
  let user;
  try {
    user = JSON.parse(userRaw);
  } catch {
    this.mostrarToast("Erro ao identificar usuário", "erro");
    return;
  }

  if (!user) {
    this.mostrarToast("Identifique-se para continuar", "vip");
    return;
  }

  // 🔹 valida tamanho (se existir)
  if (produto.tamanhos && !this.tamanhoSelecionado) {
    this.mostrarToast("Selecione um tamanho", "erro");
    return;
  }

  try {
    const userId = user._id || user.id;

    // 🔹 1. buscar carrinho atual
    const { data } = await axios.get(`http://localhost:3000/cart/${userId}`);
    let produtos = data?.products || [];

    // 🔹 2. verificar se já existe
    const index = produtos.findIndex((p: any) =>
      p.productId === produto.id &&
      p.tamanho === this.tamanhoSelecionado
    );

    if (index !== -1) {
      // 🔹 3. aumenta quantidade
      produtos[index].quantidade += 1;
    } else {
      // 🔹 4. adiciona novo item
      produtos.push({
         cartId: Date.now() + Math.random(),
        productId: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        quantidade: 1,
        tamanho: this.tamanhoSelecionado,
        image: produto.imagens
          ? produto.imagens[0]
          : produto.imagem
      });
    }

    // 🔹 5. salva carrinho atualizado
    await axios.put(`http://localhost:3000/cart/${userId}`, {
      products: produtos
    });

    this.mostrarToast("Item adicionado com sucesso", "sucesso");

  } catch (error) {
    console.error(error);
    this.mostrarToast("Erro ao adicionar item", "erro");
  }
},
    async comprarAgora() {
      await this.comprar()
      this.router.push("/checkout")
    },
    nextImagem() {
      if (this.produtoSelecionado && this.produtoSelecionado.imagens)
        this.imagemAtual = (this.imagemAtual + 1) % this.produtoSelecionado.imagens.length;
    },
    prevImagem() {
      if (this.produtoSelecionado && this.produtoSelecionado.imagens)
        this.imagemAtual = (this.imagemAtual - 1 + this.produtoSelecionado.imagens.length) % this.produtoSelecionado.imagens.length;
    },
    zoomImage(e:any) {
      const img = e.currentTarget.querySelector("img")
      const rect = e.currentTarget.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      img.style.transformOrigin = `${x}% ${y}%`
      img.style.transform = "scale(1.4)"
    },
    resetZoom(e:any) {
      const img = e.currentTarget.querySelector("img")
      img.style.transform = "scale(1)"
    },
    assinar() {
      localStorage.setItem("assinante", "true");
      this.assinante = true;
      this.mostrarToast("Associação VIP Ativada ✨", "vip");
      setTimeout(() => this.fecharModal(), 1200);
    },
    mostrarToast(mensagem:string, tipo: string) {
      this.toast = { visivel: true, mensagem, tipo };
      setTimeout(() => this.toast.visivel = false, 3500);
    }
  },

  setup() {
    const router = useRouter();
    return { router };
  }
}


</script>

<style scoped>

/* =========================================
   BASE
========================================= */

*{
  box-sizing: border-box;
}

html{
  scroll-behavior: smooth;
}

.colecao{
  font-family: 'Inter', sans-serif;
  background:
    radial-gradient(circle at top, rgba(194,155,107,.12), transparent 30%),
    #050505;
  color: #f5f5f5;
  min-height: 100vh;
  overflow: hidden;
}

.container{
  width: 100%;
  max-width: 1500px;
  margin: auto;
  padding: 70px 50px;
}

/* =========================================
   HERO
========================================= */

.hero{
  position: relative;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
  linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.75)),
  url('/img/bannerColecao.png')
  center center/cover no-repeat;
}

.hero::before{
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      120deg,
      transparent 0%,
      rgba(255,255,255,.05) 45%,
      transparent 100%
    );
  animation: shine 8s linear infinite;
}

@keyframes shine{
  0%{
    transform: translateX(-100%);
  }
  100%{
    transform: translateX(100%);
  }
}

.hero-overlay{
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at top, rgba(194,155,107,.2), transparent 40%);
}

.hero-content{
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 0 20px;
  animation: heroReveal 1.3s ease;
}

@keyframes heroReveal{
  from{
    opacity: 0;
    transform: translateY(40px);
  }
  to{
    opacity: 1;
    transform: translateY(0);
  }
}

.subtitle{
  display: inline-block;
  padding: 8px 18px;
  border: 1px solid rgba(194,155,107,.35);
  background: rgba(255,255,255,.03);
  backdrop-filter: blur(10px);
  letter-spacing: .35em;
  text-transform: uppercase;
  font-size: 10px;
  font-weight: 700;
  color: #d6b17c;
  margin-bottom: 25px;
}

.hero-content h1{
  font-family: 'Playfair Display', serif;
  font-size: clamp(55px, 9vw, 120px);
  line-height: .95;
  margin: 0;
  font-weight: 700;
  color: white;
  text-shadow: 0 10px 40px rgba(0,0,0,.45);
}

.hero-content p{
  margin: 30px auto 0;
  max-width: 680px;
  font-size: 17px;
  line-height: 1.9;
  color: rgba(255,255,255,.78);
  font-weight: 300;
}

/* =========================================
   SCROLL
========================================= */

.scroll-indicator{
  position: absolute;
  bottom: 35px;
  left: 50%;
  transform: translateX(-50%);
}

.mouse{
  width: 24px;
  height: 40px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 30px;
  position: relative;
}

.wheel{
  width: 3px;
  height: 7px;
  border-radius: 10px;
  background: #d6b17c;
  position: absolute;
  left: 50%;
  top: 8px;
  transform: translateX(-50%);
  animation: wheel 1.7s infinite;
}

@keyframes wheel{
  0%{
    opacity: 1;
    top: 8px;
  }
  100%{
    opacity: 0;
    top: 22px;
  }
}

/* =========================================
   FILTROS
========================================= */

.filtros-container{
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 20px 0;
  margin-bottom: 60px;
  backdrop-filter: blur(20px);
  background: rgba(5,5,5,.75);
  border-bottom: 1px solid rgba(255,255,255,.05);
}

.filtros{
  display: flex;
  justify-content: center;
  gap: 18px;
  flex-wrap: wrap;
}

.filter-btn{
  position: relative;
  border: 1px solid rgba(255,255,255,.08);
  background: rgba(255,255,255,.02);
  color: rgba(255,255,255,.55);
  padding: 14px 24px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .22em;
  text-transform: uppercase;
  cursor: pointer;
  transition: .35s ease;
  overflow: hidden;
}

.filter-btn::before{
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(194,155,107,.25),
    transparent
  );
  transform: translateX(-120%);
  transition: .6s;
}

.filter-btn:hover::before{
  transform: translateX(120%);
}

.filter-btn:hover,
.filter-btn.active{
  color: white;
  border-color: rgba(194,155,107,.5);
  background: rgba(194,155,107,.08);
  box-shadow: 0 0 30px rgba(194,155,107,.08);
}

/* =========================================
   GRID
========================================= */

.produtos{
  display: grid;
  grid-template-columns: repeat(auto-fill,minmax(320px,1fr));
  gap: 40px;
}

.produto-card{
  position: relative;
  transition: .5s ease;
}

.produto-card:hover{
  transform: translateY(-10px);
}

/* =========================================
   CARD IMAGE
========================================= */

.image-wrapper{
  position: relative;
  overflow: hidden;
  aspect-ratio: 4/5;
  background: linear-gradient(to bottom,#101010,#0b0b0b);
  border: 1px solid rgba(255,255,255,.05);
}

.image-wrapper::after{
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to top,
      rgba(0,0,0,.65),
      transparent 50%
    );
}

.image-wrapper img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 1s cubic-bezier(.19,1,.22,1);
}

.produto-card:hover .image-wrapper img{
  transform: scale(1.08);
}

/* =========================================
   BADGES
========================================= */

.badge-status{
  position: absolute;
  top: 18px;
  left: 18px;
  z-index: 5;
}

.locked-badge,
.vip-badge{
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .15em;
  text-transform: uppercase;
  backdrop-filter: blur(15px);
}

.locked-badge{
  background: rgba(0,0,0,.55);
  border: 1px solid rgba(255,255,255,.08);
  color: white;
}

.vip-badge{
  background: linear-gradient(135deg,#d6b17c,#8d6330);
  color: white;
}

/* =========================================
   OVERLAY
========================================= */

.quick-view-overlay{
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,.25);
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: .4s ease;
}

.quick-view-overlay span{
  background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.12);
  color: white;
  padding: 14px 26px;
  backdrop-filter: blur(12px);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .15em;
  text-transform: uppercase;
  transform: translateY(15px);
  transition: .4s ease;
}

.produto-card:hover .quick-view-overlay{
  opacity: 1;
}

.produto-card:hover .quick-view-overlay span{
  transform: translateY(0);
}

/* =========================================
   INFO
========================================= */

.info{
  padding-top: 24px;
}

.categoria{
  color: #d6b17c;
  font-size: 10px;
  letter-spacing: .2em;
  text-transform: uppercase;
  font-weight: 700;
  display: block;
  margin-bottom: 12px;
}

.info-header{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 20px;
}

.info h3{
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  line-height: 1.2;
  color: white;
  margin: 0;
}

.preco{
  font-size: 18px;
  font-weight: 700;
  color: #d6b17c;
  white-space: nowrap;
}

/* =========================================
   BUTTON
========================================= */

.btn-card-action{
  width: 100%;
  height: 54px;
  border: 1px solid rgba(194,155,107,.25);
  background: transparent;
  color: white;
  text-transform: uppercase;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .2em;
  cursor: pointer;
  transition: .35s ease;
}

.btn-card-action:hover{
  background: linear-gradient(135deg,#d6b17c,#8d6330);
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 15px 40px rgba(194,155,107,.18);
}

/* =========================================
   MODAL OVERLAY
========================================= */

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(5, 5, 5, 0.78);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  overflow-y: auto;
}

/* =========================================
   MODAL CONTENT
========================================= */

.modal-content {
  background: linear-gradient(
    145deg,
    #111111,
    #181818,
    #0d0d0d
  );

  width: 1280px;
  max-width: 96%;

  display: grid;
  grid-template-columns: 1fr 1fr;

  position: relative;

  border: 1px solid rgba(194, 155, 107, 0.12);

  box-shadow:
    0 50px 100px rgba(0,0,0,0.65),
    0 0 0 1px rgba(255,255,255,0.02);

  overflow: hidden;

  max-height: 95vh;
}

/* =========================================
   FECHAR
========================================= */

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

/* =========================================
   GALERIA
========================================= */

.modal-gallery {
  background:
    radial-gradient(circle at top left, rgba(194,155,107,.08), transparent 40%),
    #0f0f0f;

  padding: 35px;

  display: flex;
  flex-direction: column;
  align-items: center;

  border-right: 1px solid rgba(255,255,255,.05);
}

.main-image-container {
  width: 100%;
  height: 420px;

  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;
  overflow: hidden;

  background:
    linear-gradient(
      145deg,
      #191919,
      #101010
    );
}

.main-image-container img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;

  transition:
    transform .5s ease,
    filter .4s ease;

  filter:
    drop-shadow(0 20px 35px rgba(0,0,0,.55));
}

/* =========================================
   SETAS
========================================= */

.nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);

  background: rgba(0,0,0,.45);

  border: none;

  width: 48px;
  height: 48px;

  border-radius: 50%;

  color: white;

  font-size: 34px;

  cursor: pointer;

  z-index: 5;

  transition: .3s ease;
}

.nav:hover {
  background: #c29b6b;
  color: #000;
}

.nav.prev {
  left: 10px;
}

.nav.next {
  right: 10px;
}

/* =========================================
   THUMBNAILS
========================================= */

.gallery-controls {
  margin-top: 20px;
  width: 100%;
}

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

  background: rgba(255,255,255,.2);

  transition: .3s ease;
}

.dots span.active {
  background: #c29b6b;
  transform: scale(1.3);
}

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

.thumb-item.active {
  opacity: 1;
  border-color: #c29b6b;
}

.thumb-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* =========================================
   DETAILS
========================================= */

.modal-details {
  padding: 40px;

  display: flex;
  flex-direction: column;

  overflow-y: auto;

  background:
    linear-gradient(
      180deg,
      #151515,
      #0d0d0d
    );

  color: white;

  scrollbar-width: thin;
  scrollbar-color: #c29b6b #111;
}

.modal-details::-webkit-scrollbar {
  width: 6px;
}

.modal-details::-webkit-scrollbar-track {
  background: #111;
}

.modal-details::-webkit-scrollbar-thumb {
  background: #c29b6b;
}

/* =========================================
   TITULOS
========================================= */

.premium-tag {
  color: #c29b6b;

  font-size: 10px;
  font-weight: 700;

  letter-spacing: 2px;

  display: flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 18px;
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

  color: rgba(255,255,255,.45);

  margin-bottom: 25px;
}

.description-box {
  color: rgba(255,255,255,.72);

  line-height: 1.8;
  font-size: 14px;

  margin-bottom: 25px;
}

/* =========================================
   TAMANHOS
========================================= */

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 14px;
}

.label {
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.size-guide {
  background: none;
  border: none;

  color: #c29b6b;

  cursor: pointer;

  font-size: 11px;
  font-weight: 600;
}

.size-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  margin: 18px 0 35px;
}

.size-option {
  width: 50px;
  height: 50px;

  border-radius: 14px;

  border: 1px solid rgba(255,255,255,.08);

  background: rgba(255,255,255,.03);

  color: white;

  cursor: pointer;

  font-size: 12px;
  font-weight: 600;

  transition: .3s ease;
}

.size-option:hover {
  border-color: #c29b6b;
  transform: translateY(-2px);
}

.size-option.active {
  background: #c29b6b;
  color: #000;
  border-color: #c29b6b;

  box-shadow:
    0 10px 25px rgba(194,155,107,.25);
}

/* =========================================
   FOOTER
========================================= */

.purchase-footer {
  margin-top: 20px;

  border-top: 1px solid rgba(255,255,255,.06);

  padding-top: 30px;

  display: flex;
  flex-direction: column;

  gap: 20px;
}

.price-block .label {
  color: rgba(255,255,255,.5);
  font-size: 11px;
}

.price-value {
  font-size: 34px;
  font-weight: 700;

  color: #c29b6b;
}

/* =========================================
   BOTÕES
========================================= */

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 5px;

  width: 100%;
}

.btn-main-buy,
.btn-buy-now,
.btn-vip-unlock {
  width: 100%;
  min-height: 58px;

  border: none;

  border-radius: 16px;

  font-weight: 700;

  text-transform: uppercase;
  letter-spacing: 1px;

  cursor: pointer;

  transition: .35s ease;

  font-size: 11px;

  flex-shrink: 0;
}

.btn-main-buy {
  background: white;
  color: #000;
}

.btn-main-buy:hover {
  transform: translateY(-2px);
  background: #f5f5f5;
}

.btn-buy-now,
.btn-vip-unlock {
  background:
    linear-gradient(
      135deg,
      #c29b6b,
      #e3c08e
    );

  color: #000;

  box-shadow:
    0 15px 35px rgba(194,155,107,.25);
}

.btn-buy-now:hover,
.btn-vip-unlock:hover {
  transform: translateY(-3px);
  box-shadow:
    0 20px 45px rgba(194,155,107,.35);
}

/* =========================================
   GUIA DE MEDIDAS
========================================= */

.guia-modal{
  width: 650px;
  max-width: 95%;
  background: #0f0f0f;
  color: white;
  padding: 45px;
  border: 1px solid rgba(255,255,255,.06);
  box-shadow: 0 40px 120px rgba(0,0,0,.5);

  position: relative;
}

.guia-modal h2{
  font-family: 'Playfair Display', serif;
  font-size: 34px;
}

.guia-sub{
  color: rgba(255,255,255,.55);
  margin-bottom: 30px;
}

.guia-tabela{
  width: 100%;
  border-collapse: collapse;
}

.guia-tabela th,
.guia-tabela td{
  padding: 15px;
  border-bottom: 1px solid rgba(255,255,255,.06);
}

.guia-tabela th{
  color: #d6b17c;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: .15em;
}

.guia-dica{
  margin-top: 25px;
  padding: 16px;
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.05);
  color: rgba(255,255,255,.7);
  font-size: 13px;
}

/* =========================================
   TOAST
========================================= */

.toast-notification{
  position: fixed;
  right: 30px;
  bottom: 30px;
  z-index: 99999;
}

.toast-content{
  background: rgba(15,15,15,.95);
  border: 1px solid rgba(255,255,255,.06);
  backdrop-filter: blur(20px);
  color: white;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 25px 50px rgba(0,0,0,.45);
}

/* =========================================
   ANIMAÇÕES
========================================= */

.modal-fade-enter-active,
.modal-fade-leave-active{
  transition: .35s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to{
  opacity: 0;
}

.fade-scale-enter-active{
  transition: .4s ease;
}

.fade-scale-enter-from{
  opacity: 0;
  transform: scale(.96);
}

.toast-slide-enter-active,
.toast-slide-leave-active{
  transition: .4s ease;
}

.toast-slide-enter-from,
.toast-slide-leave-to{
  opacity: 0;
  transform: translateY(30px);
}

/* =========================================
   RESPONSIVO
========================================= */

@media (max-width: 1100px) {

  .modal-content {
    grid-template-columns: 1fr;
    width: 100%;
    max-height: 95vh;
    overflow-y: auto;
  }

  .modal-gallery {
    padding: 25px;
  }

  .modal-details {
    padding: 30px;
  }

  .main-image-container {
    height: 340px;
  }
}

@media (max-width: 768px){

  .modal-overlay {
    padding: 10px;
  }

  .modal-content{
    grid-template-columns: 1fr;
    max-height: 96vh;
  }

  .modal-gallery{
    padding: 20px;
  }

  .modal-details{
    padding: 24px;
  }

  .modal-details h2{
    font-size: 26px;
  }

  .price-value{
    font-size: 28px;
  }

  .main-image-container {
    height: 280px;
  }

  .btn-main-buy,
  .btn-buy-now,
  .btn-vip-unlock {
    min-height: 54px;
    font-size: 10px;
  }

  .guia-modal {
    padding: 30px 20px;
  }

  .guia-modal h2 {
    font-size: 26px;
  }

  .guia-tabela th,
  .guia-tabela td {
    padding: 12px 8px;
    font-size: 12px;
  }
}
/* =========================================
   SIZE
========================================= */

.size-grid{
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 20px 0 35px;
}

.size-option{
  width: 50px;
  height: 50px;
  border: 1px solid rgba(255,255,255,.08);
  background: rgba(255,255,255,.02);
  color: white;
  cursor: pointer;
  transition: .3s ease;
}

.size-option:hover,
.size-option.active{
  background: linear-gradient(135deg,#d6b17c,#8d6330);
  border-color: transparent;
}

/* =========================================
   BUTTONS MODAL
========================================= */

.btn-main-buy,
.btn-buy-now,
.btn-vip-unlock{
  width: 100%;
  height: 58px;
  border: none;
  cursor: pointer;
  text-transform: uppercase;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .2em;
  transition: .35s ease;
}

.btn-main-buy{
  background: white;
  color: black;
  margin-bottom: 12px;
}

.btn-main-buy:hover{
  transform: translateY(-3px);
}

.btn-buy-now,
.btn-vip-unlock{
  background: linear-gradient(135deg,#d6b17c,#8d6330);
  color: white;
}

.btn-buy-now:hover,
.btn-vip-unlock:hover{
  transform: translateY(-3px);
  box-shadow: 0 20px 40px rgba(194,155,107,.25);
}

/* =========================================
   TOAST
========================================= */

.toast-notification{
  position: fixed;
  right: 30px;
  bottom: 30px;
  z-index: 99999;
}

.toast-content{
  background: rgba(15,15,15,.95);
  border: 1px solid rgba(255,255,255,.06);
  backdrop-filter: blur(20px);
  color: white;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 25px 50px rgba(0,0,0,.45);
}

/* =========================================
   GUIA
========================================= */

.guia-modal{
  width: 650px;
  max-width: 95%;
  background: #0f0f0f;
  color: white;
  padding: 45px;
  border: 1px solid rgba(255,255,255,.06);
  box-shadow: 0 40px 120px rgba(0,0,0,.5);
}

.guia-modal h2{
  font-family: 'Playfair Display', serif;
  font-size: 34px;
}

.guia-sub{
  color: rgba(255,255,255,.55);
  margin-bottom: 30px;
}

.guia-tabela{
  width: 100%;
  border-collapse: collapse;
}

.guia-tabela th,
.guia-tabela td{
  padding: 15px;
  border-bottom: 1px solid rgba(255,255,255,.06);
}

.guia-tabela th{
  color: #d6b17c;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: .15em;
}

.guia-dica{
  margin-top: 25px;
  padding: 16px;
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.05);
  color: rgba(255,255,255,.7);
  font-size: 13px;
}

/* =========================================
   ANIMAÇÕES
========================================= */

.modal-fade-enter-active,
.modal-fade-leave-active{
  transition: .35s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to{
  opacity: 0;
}

.fade-scale-enter-active{
  transition: .4s ease;
}

.fade-scale-enter-from{
  opacity: 0;
  transform: scale(.96);
}

.toast-slide-enter-active,
.toast-slide-leave-active{
  transition: .4s ease;
}

.toast-slide-enter-from,
.toast-slide-leave-to{
  opacity: 0;
  transform: translateY(30px);
}

/* =========================================
   RESPONSIVO
========================================= */

@media(max-width: 1100px){

  .modal-content{
    grid-template-columns: 1fr;
    overflow-y: auto;
  }

  .modal-details{
    padding: 35px;
  }

  .main-image-container{
    height: 380px;
  }
}

@media(max-width: 768px){

  .container{
    padding: 40px 20px;
  }

  .hero-content h1{
    font-size: 58px;
  }

  .hero-content p{
    font-size: 14px;
  }

  .produtos{
    grid-template-columns: 1fr;
  }

  .modal-gallery{
    padding: 25px;
  }

  .modal-details{
    padding: 25px;
  }

  .modal-details h2{
    font-size: 30px;
  }

  .price-value{
    font-size: 30px;
  }
}

</style>