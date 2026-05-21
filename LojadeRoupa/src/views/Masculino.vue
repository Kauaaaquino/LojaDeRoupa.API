<template>
  <div class="griffe-store">
    <header class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="eyebrow">Nova Coleção 2026</span>
        <h1>KLK GRIFFES</h1>
        <p>A essência do luxo urbano e a exclusividade que você merece.</p>
        <button class="btn-primary" @click="scrollToProducts">Explorar Coleção</button>
      </div>
    </header>

    <section class="container filter-bar" id="products">
      <div class="search-wrapper">
        <input v-model="q" type="text" placeholder="Procurar peça exclusiva..." />
        <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </div>

      <select v-model="sortBy" class="custom-select">
        <option value="relevance">Destaques</option>
        <option value="price_asc">Menor valor</option>
        <option value="price_desc">Maior valor</option>
      </select>
    </section>

    <main class="container">
      <div class="product-grid">
        <div class="product-card" v-for="p in paginated" :key="p.id" @click="openDetails(p)">
          <div class="image-wrapper">
            <img :src="p.image" :alt="p.name" />
            <div class="quick-view">Visualizar</div>
          </div>
          <div class="product-info">
            <span class="category">Premium Streetwear</span>
            <h3>{{ p.name }}</h3>
            <p class="price">R$ {{ p.price.toFixed(2).replace('.', ',') }}</p>
          </div>
        </div>
      </div>

      <div class="pagination-wrapper" v-if="totalPages > 1">
        <button @click="prevPage" :disabled="page===1" class="page-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>
        <span class="page-info">Página {{ page }} / {{ totalPages }}</span>
        <button @click="nextPage" :disabled="page === totalPages" class="page-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      </div>
    </main>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="selectedProduct" class="modal-overlay" @click.self="closeDetails">
          <Transition name="drop-in">
            <div class="modal-card">
              <button class="close-btn" @click="closeDetails">&times;</button>
              
              <div class="modal-grid">
                <div class="modal-img">
                  <img :src="selectedProduct.image" :alt="selectedProduct.name" />
                </div>
                <div class="modal-details">
                  <span class="modal-brand">Edição Limitada</span>
                  <h2>{{ selectedProduct.name }}</h2>
                  <div class="modal-price-box">
                    <span class="main-price">R$ {{ selectedProduct.price.toFixed(2).replace('.', ',') }}</span>
                    <span class="installments">ou 10x de R$ {{ (selectedProduct.price / 10).toFixed(2).replace('.', ',') }}</span>
                  </div>
                  <p class="description">{{ selectedProduct.description }}</p>
                  
                  <div class="size-box">
                    <label>Selecione o Tamanho</label>
                    <div class="sizes">
                      <button v-for="s in ['P', 'M', 'G', 'XL']" :key="s">{{s}}</button>
                    </div>
                  </div>

                  <button class="add-to-cart">Adicionar à Bag</button>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue"

const q = ref("")
const sortBy = ref("relevance")
const page = ref(1)
const perPage = ref(8)
const selectedProduct = ref(null)

const products = ref([
  { id: 1, name: "Trench Coat Obsidian", price: 1290.00, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800", description: "Corte alfaiataria italiana em lã virgem. Proteção térmica máxima com design minimalista." },
  { id: 2, name: "Sneaker Nero Limited", price: 899.90, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800", description: "Couro legítimo trabalhado à mão com solado tratorado exclusivo." },
  { id: 3, name: "Moletom Silk Harmony", price: 450.00, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800", description: "Algodão de alta gramatura com toque de seda. Conforto inigualável." },
  { id: 4, name: "Calça Tailored Grey", price: 620.00, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800", description: "Modelagem slim fit com ajuste perfeito. Ideal para eventos exclusivos." },
  { id: 5, name: "Óculos Dark Vision", price: 1100.00, image: "https://images.unsplash.com/photo-1511499767390-90342f16b20f?q=80&w=800", description: "Lentes polarizadas com armação em acetato premium." },
  { id: 6, name: "Relógio Chrono Gold", price: 3400.00, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=800", description: "Maquinário suíço banhado a ouro 18k." }
])

const filtered = computed(() => {
  let list = products.value.filter(p => p.name.toLowerCase().includes(q.value.toLowerCase()))
  if (sortBy.value === "price_asc") list.sort((a,b)=>a.price-b.price)
  if (sortBy.value === "price_desc") list.sort((a,b)=>b.price-a.price)
  return list
})

const totalPages = computed(() => Math.ceil(filtered.value.length / perPage.value))
const paginated = computed(() => {
  const start = (page.value - 1) * perPage.value
  return filtered.value.slice(start, start + perPage.value)
})

const prevPage = () => page.value--
const nextPage = () => page.value++
const openDetails = (p) => selectedProduct.value = p
const closeDetails = () => selectedProduct.value = null

watch(selectedProduct, (val) => {
  document.body.style.overflow = val ? 'hidden' : '';
})

const scrollToProducts = () => {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}
</script>

<style scoped>
/* CORES E FONTES */
.griffe-store {
  font-family: 'Playfair Display', serif; /* Fonte de luxo */
  background: #ffffff;
  color: #1a1a1a;
  --accent: #c29b6b; /* Dourado suave para grifes */
}

.container { max-width: 1400px; margin: 0 auto; padding: 0 40px; }

/* HERO */
.hero {
  position: relative;
  height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1600') center/cover;
  color: white;
  text-align: center;
}
.hero-overlay {
  position: absolute; inset: 0; background: rgba(0,0,0,0.4);
}
.hero-content { position: relative; z-index: 1; }
.eyebrow { text-transform: uppercase; letter-spacing: 5px; font-size: 0.9rem; margin-bottom: 20px; display: block; }
.hero h1 { font-size: 5rem; font-weight: 900; margin-bottom: 20px; }
.hero p { font-size: 1.2rem; font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto 40px; }

/* FILTROS */
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px 20px;
}
.search-wrapper { position: relative; width: 400px; }
.search-wrapper input {
  width: 100%; padding: 15px 50px; border: none; border-bottom: 1px solid #ddd;
  font-family: 'Inter', sans-serif; outline: none; transition: 0.3s;
}
.search-wrapper input:focus { border-color: #1a1a1a; }
.search-icon { position: absolute; left: 15px; top: 15px; color: #888; }
.custom-select {
  border: none; background: none; font-weight: 600; cursor: pointer; font-size: 1rem;
}

/* CARDS DE PRODUTO */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 50px 30px;
}
.product-card { cursor: pointer; transition: 0.4s; }
.image-wrapper {
  position: relative; overflow: hidden; background: #f8f8f8;
  height: 450px;
}
.image-wrapper img { width: 100%; height: 100%; object-fit: cover; transition: 0.8s; }
.quick-view {
  position: absolute; bottom: -50px; left: 0; width: 100%; background: #1a1a1a;
  color: white; padding: 15px; text-align: center; transition: 0.3s;
}
.product-card:hover .quick-view { bottom: 0; }
.product-card:hover img { transform: scale(1.05); }

.product-info { padding-top: 20px; }
.category { font-size: 0.7rem; text-transform: uppercase; color: #888; letter-spacing: 2px; }
.product-info h3 { margin: 8px 0; font-size: 1.1rem; }
.price { font-weight: 600; color: #1a1a1a; }

/* BOTÕES */
.btn-primary {
  background: white; color: black; border: none; padding: 18px 45px;
  font-weight: bold; text-transform: uppercase; letter-spacing: 2px;
  cursor: pointer; transition: 0.3s;
}
.btn-primary:hover { background: var(--accent); color: white; }

/* MODAL DE LUXO */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.8);
  display: flex; align-items: center; justify-content: center; z-index: 2000;
  backdrop-filter: blur(8px);
}
.modal-card {
  background: white; width: 95%; max-width: 1100px; border-radius: 4px;
  position: relative; overflow: hidden;
}
.modal-grid { display: grid; grid-template-columns: 1.2fr 1fr; }
.modal-img img { width: 100%; height: 100%; max-height: 80vh; object-fit: cover; }
.modal-details { padding: 60px; display: flex; flex-direction: column; }

.modal-brand { color: var(--accent); font-weight: bold; text-transform: uppercase; font-size: 0.8rem; }
.modal-details h2 { font-size: 2.5rem; margin: 15px 0; }
.main-price { font-size: 1.8rem; font-weight: bold; display: block; }
.installments { color: #666; font-size: 0.9rem; }

.description { margin: 30px 0; line-height: 1.8; color: #444; font-family: 'Inter', sans-serif; }

.sizes { display: flex; gap: 10px; margin: 15px 0 40px; }
.sizes button {
  width: 50px; height: 50px; border: 1px solid #ddd; background: none;
  cursor: pointer; transition: 0.3s;
}
.sizes button:hover { border-color: black; }

.add-to-cart {
  background: #1a1a1a; color: white; border: none; padding: 20px;
  font-weight: bold; cursor: pointer; text-transform: uppercase;
}
.add-to-cart:hover { background: #333; }

.close-btn {
  position: absolute; right: 20px; top: 20px; background: none; border: none;
  font-size: 2rem; cursor: pointer; z-index: 10;
}

/* RESPONSIVO */
@media (max-width: 768px) {
  .modal-grid { grid-template-columns: 1fr; }
  .hero h1 { font-size: 3rem; }
  .modal-details { padding: 30px; }
  .container { padding: 0 20px; }
}

/* ANIMAÇÕES */
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.drop-in-enter-active { transition: all 0.4s ease-out; }
.drop-in-enter-from { opacity: 0; transform: translateY(40px); }
</style>