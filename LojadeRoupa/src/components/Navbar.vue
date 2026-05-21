<template>
  <nav :class="['nav', { scrolled, 'search-active': showSearch }]">
    <div class="nav-inner container">
      <div class="brand">
        <router-link to="/">KLK <span>GRIFFES</span></router-link>
      </div>

      <ul class="links" v-if="!showSearch">
        <li><router-link to="/">Início</router-link></li>
        <li><router-link to="/colecao">Coleção</router-link></li>
        <li>
          <router-link to="/vip-info" class="link-vip">
            <i class="bi bi-star-fill"></i> VIP CLUB
          </router-link>
        </li>
      </ul>

      <div class="icons">
        <button class="icon-btn" @click="toggleSearch">
          <i :class="showSearch ? 'bi bi-x-lg' : 'bi bi-search'"></i>
        </button>

        <!-- 👤 USER AREA -->
        <div class="user-area" ref="userArea" v-if="!showSearch">
          <button class="icon-btn user-btn" @click="toggleMenu">
            <i class="bi bi-person"></i>
          </button>

          <div v-if="menuAberto" class="user-menu">

            <!-- LOGADO -->
            <template v-if="user">
              <p class="user-name">
                {{ user.nome }}
                <span v-if="user.role === 'admin'" class="admin-badge">ADMIN</span>
              </p>

              <router-link to="/pedidos" @click="menuAberto = false">
                <i class="bi bi-bag"></i> Meus pedidos
              </router-link>

              <router-link to="/perfil" @click="menuAberto = false">
                <i class="bi bi-person"></i> Minha conta
              </router-link>

              <router-link v-if="user.role === 'admin'" to="/painel" @click="menuAberto = false">
                <i class="bi bi-shield-lock"></i> Painel Admin
              </router-link>

              <button class="btn-logout" @click="logout">
                <i class="bi bi-box-arrow-right"></i> Sair
              </button>
            </template>

            <!-- DESLOGADO -->
            <template v-else>
              <p class="user-name-guest">Olá, visitante</p>
              <router-link to="/login" @click="menuAberto = false">
                <i class="bi bi-box-arrow-in-right"></i> Entrar
              </router-link>
              <router-link to="/cadastro" @click="menuAberto = false">
                <i class="bi bi-person-plus"></i> Criar conta
              </router-link>
            </template>

          </div>
        </div>

        <router-link to="/carrinho" class="icon-btn cart-link" v-if="!showSearch">
          <i class="bi bi-cart"></i>
          <span v-if="cartCount > 0" class="badge">{{ cartCount }}</span>
        </router-link>
      </div>
    </div>

    <!-- 🔍 BUSCA -->
    <Transition name="fade-search">
      <div v-if="showSearch" class="search-overlay">
        <div class="container search-content">

          <div class="search-input-wrapper">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="BUSCAR NA KLK GRIFFES..."
              ref="searchInput"
            >
            <button class="btn-search-go" @click="irParaResultados">
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>

          <div v-if="resultados.length > 0">
            <div
              v-for="produto in resultados"
              :key="produto.id"
              class="quick-result-item"
              @click="irParaProduto(produto)"
            >
              <img :src="produto.imagem" />
              <div>
                <span class="cat">{{ produto.categoria }}</span>
                <p>{{ produto.nome }}</p>
              </div>
            </div>
          </div>

          <p v-else-if="searchQuery" class="no-results-msg">
            Nenhum produto encontrado...
          </p>

        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue"
import { authStore } from "../store/auth"
import { useRouter } from "vue-router"

const router = useRouter()

const scrolled = ref(false)
const cartCount = ref(0)
const menuAberto = ref(false)
const showSearch = ref(false)
const searchQuery = ref("")
const searchInput = ref(null)
const userArea = ref(null)

// Reativo: sempre reflete o estado atual do authStore
const user = computed(() => authStore.user)

const produtos = ref([
  { id: 1, nome: "Tênis Nike Air Force", categoria: "Tênis", imagem: "https://via.placeholder.com/50" },
  { id: 2, nome: "Camisa Oversized Premium", categoria: "Roupas", imagem: "https://via.placeholder.com/50" },
  { id: 3, nome: "Relógio Luxo KLK", categoria: "Acessórios", imagem: "https://via.placeholder.com/50" },
  { id: 4, nome: "Jaqueta Streetwear", categoria: "Roupas", imagem: "https://via.placeholder.com/50" }
])

const resultados = computed(() => {
  if (!searchQuery.value) return []
  return produtos.value.filter(p =>
    p.nome.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const toggleMenu = () => { menuAberto.value = !menuAberto.value }

const handleClickOutside = (event) => {
  if (userArea.value && !userArea.value.contains(event.target)) {
    menuAberto.value = false
  }
}

const toggleSearch = () => {
  showSearch.value = !showSearch.value
  searchQuery.value = ""
}

const irParaProduto = (produto) => {
  router.push(`/produto/${produto.id}`)
  showSearch.value = false
}

const irParaResultados = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: searchQuery.value } })
    showSearch.value = false
  }
}

const logout = () => {
  authStore.logout()
  menuAberto.value = false
  router.push("/")
}

const onScroll = () => { scrolled.value = window.scrollY > 20 }

onMounted(() => {
  window.addEventListener("scroll", onScroll)
  document.addEventListener("click", handleClickOutside)
})

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll)
  document.removeEventListener("click", handleClickOutside)
})
</script>

<style scoped>
.nav {
  position: fixed; top: 0; width: 100%; z-index: 1000;
  transition: 0.4s ease; padding: 1.2rem 0; background: #000;
}
.nav.scrolled { padding: 0.8rem 0; box-shadow: 0 4px 20px rgba(0,0,0,0.6); }
.nav-inner { display: flex; align-items: center; justify-content: space-between; }

.brand a { font-size: 1.4rem; font-weight: 800; text-decoration: none; letter-spacing: 2px; color: white; }
.brand span { color: #c29b6b; font-weight: 300; }
.links { list-style: none; display: flex; gap: 2.5rem; margin: 0; padding: 0; }
.links a { text-decoration: none; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; color: white; position: relative; }
.links a::after { content: ""; position: absolute; width: 0%; height: 2px; background: #c29b6b; left: 0; bottom: -5px; transition: 0.3s; }
.links a:hover::after { width: 100%; }

.icons { display: flex; gap: 1.5rem; align-items: center; }
.icon-btn { background: none; border: none; cursor: pointer; color: white; font-size: 1.3rem; transition: 0.2s; }

/* USER BUTTON */
.user-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
}
.user-btn:hover {
  background: #c29b6b;
  color: black;
  transform: scale(1.05);
}

/* USER AREA */
.user-area { position: relative; }

/* DROPDOWN MENU */
.user-menu {
  position: absolute;
  right: 0;
  top: 55px;
  width: 240px;
  padding: 18px;
  border-radius: 14px;
  background: rgba(10,10,10,0.97);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 20px 60px rgba(0,0,0,0.7);
  display: flex;
  flex-direction: column;
  gap: 4px;
  animation: dropdownFade 0.25s ease;
  z-index: 999;
}

@keyframes dropdownFade {
  from { opacity: 0; transform: translateY(-8px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Seta do menu */
.user-menu::before {
  content: "";
  position: absolute;
  top: -7px;
  right: 18px;
  width: 13px;
  height: 13px;
  background: rgba(10,10,10,0.97);
  border-left: 1px solid rgba(255,255,255,0.12);
  border-top: 1px solid rgba(255,255,255,0.12);
  transform: rotate(45deg);
}

/* Nome do usuário */
.user-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: #c29b6b;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  padding-bottom: 10px;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-name-guest {
  font-size: 0.8rem;
  color: #666;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  padding-bottom: 10px;
  margin-bottom: 6px;
}

.admin-badge {
  font-size: 0.55rem;
  background: #c29b6b;
  color: black;
  padding: 2px 7px;
  border-radius: 6px;
  font-weight: 800;
  letter-spacing: 1px;
}

/* Links do menu */
.user-menu a {
  text-decoration: none;
  color: #ddd;
  font-size: 0.85rem;
  padding: 9px 10px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: 0.2s;
}
.user-menu a:hover {
  background: rgba(194,155,107,0.12);
  color: #c29b6b;
  transform: translateX(4px);
}

/* Botão logout */
.btn-logout {
  margin-top: 6px;
  padding: 9px 10px;
  border-radius: 8px;
  border: none;
  background: rgba(255,60,60,0.08);
  color: #ff6b6b;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: 0.2s;
  font-size: 0.85rem;
  width: 100%;
  text-align: left;
}
.btn-logout:hover {
  background: rgba(255,60,60,0.2);
  color: #ff4d4d;
}

/* Carrinho */
.cart-link { position: relative; }
.badge {
  position: absolute; top: -5px; right: -8px;
  background: #c29b6b; color: white; font-size: 0.65rem;
  min-width: 18px; height: 18px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}

/* Busca */
.search-overlay {
  position: absolute; top: 100%; left: 0; width: 100%;
  background: #000; padding: 40px 0 60px;
  border-top: 1px solid #111;
}
.search-input-wrapper {
  display: flex; align-items: center;
  border-bottom: 2px solid #c29b6b; margin-bottom: 30px;
}
.search-input-wrapper input {
  flex: 1; background: transparent; border: none; color: white;
  font-size: 1.8rem; padding: 10px 0; outline: none;
}
.btn-search-go { background: transparent; border: none; color: #c29b6b; font-size: 1.8rem; cursor: pointer; }
.quick-result-item { display: flex; align-items: center; gap: 15px; padding: 10px; cursor: pointer; transition: 0.2s; }
.quick-result-item:hover { background: #0a0a0a; }
.quick-result-item img { width: 50px; height: 65px; object-fit: cover; border-radius: 3px; }
.quick-result-item .cat { color: #c29b6b; font-size: 0.6rem; font-weight: 800; letter-spacing: 1px; }
.quick-result-item p { color: white; margin: 0; font-size: 0.9rem; }
.no-results-msg { color: #555; padding: 20px 0; font-size: 0.9rem; }

.link-vip { color: #c29b6b !important; border: 1px solid rgba(194,155,107,0.4); padding: 5px 15px !important; border-radius: 20px; }
.container { max-width: 1300px; width: 90%; margin: auto; }

.fade-search-enter-active, .fade-search-leave-active { transition: 0.3s ease; }
.fade-search-enter-from, .fade-search-leave-to { opacity: 0; transform: translateY(-10px); }

@media (max-width: 768px) { .links { display: none; } }
</style>
