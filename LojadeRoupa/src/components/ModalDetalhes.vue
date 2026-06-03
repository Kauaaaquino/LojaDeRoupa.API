<template>
  <div v-if="produtoSelecionado" class="modal-details">
    
    <header class="details-header">
      <div class="premium-tag">
        <span class="dot"></span> EDIÇÃO LIMITADA KLK
      </div>

      <h2>{{ produtoSelecionado.nome }}</h2>

      <div class="meta-info">
        <span class="modal-category">{{ produtoSelecionado.categoria }}</span>
        <span class="sku">REF: KLK-{{ produtoSelecionado._id }}</span>
      </div>
    </header>

    <div class="description-box">
      <p>{{ produtoSelecionado.descricao }}</p>
    </div>

    <div v-if="produtoSelecionado.tamanhos?.length" class="size-section">
      <div class="section-header">
        <span class="label">Selecione o Tamanho</span>
        <button class="size-guide" @click="abrirGuiaMedidas">
          Guia de Medidas
        </button>
      </div>

      <div class="size-grid">
        <button
          v-for="size in produtoSelecionado.tamanhos"
          :key="size"
          @click="tamanhoSelecionado = size"
          :class="['size-option', { active: tamanhoSelecionado === size }]"
        >
          {{ size }}
        </button>
      </div>
    </div>

    <div class="purchase-footer">
      <div class="price-block">
        <span class="label">Valor do Investimento</span>
        <div class="price-value">
          R$ {{ produtoSelecionado.preco }}
        </div>
      </div>

      <div class="action-buttons">
        <template v-if="assinante">
          <button class="btn-main-buy" @click="comprar">
            Adicionar à Sacola
          </button>

          <button class="btn-buy-now" @click="comprarAgora">
            Comprar Agora
          </button>
        </template>

        <button v-else class="btn-vip-unlock" @click="assinar">
          Obter Acesso VIP 💎
        </button>
      </div>
    </div>

  </div>

  <!-- Loading -->
  <div v-else class="loading">
    Carregando produto...
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue"
import axios from "axios"
import { IProduto } from "../interface/IProduto";

// props
const props = defineProps<{
  produtoId: string
}>()

// estados
const produtoSelecionado = ref<IProduto | null>(null)
const tamanhoSelecionado = ref<string | null>(null)
const assinante = ref(true)

// buscar produto
const buscarProduto = async () => {
  try {
    const res = await axios.get(
      `http://localhost:3000/produtos/${props.produtoId}`
    )
    produtoSelecionado.value = res.data
  } catch (error) {
    console.error("Erro ao buscar produto:", error)
  }
}

// ações
const comprar = () => {
  if (!produtoSelecionado.value) return

  console.log("Carrinho:", {
    productId: produtoSelecionado.value._id,
    nome: produtoSelecionado.value.nome,
    preco: produtoSelecionado.value.preco,
    tamanho: tamanhoSelecionado.value,
    quantidade: 1
  })
}

const comprarAgora = () => {
  if (!produtoSelecionado.value) return

  console.log("Compra direta:", produtoSelecionado.value)
}

const assinar = () => {
  console.log("Ir para assinatura")
}

const abrirGuiaMedidas = () => {
  alert("Abrir guia de medidas")
}

onMounted(buscarProduto)
</script>9

<style scoped>
.modal-details {
  padding: 24px;
  color: #fff;
  background: #0f0f0f;
  border-radius: 16px;
  max-width: 500px;
}

.details-header h2 {
  font-size: 24px;
  font-weight: 600;
  margin: 8px 0;
}

.premium-tag {
  font-size: 12px;
  color: gold;
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 6px;
  height: 6px;
  background: gold;
  border-radius: 50%;
}

.meta-info {
  font-size: 12px;
  color: #aaa;
  display: flex;
  justify-content: space-between;
}

.description-box {
  margin: 16px 0;
  font-size: 14px;
  color: #ccc;
}

.size-section {
  margin: 16px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 8px;
}

.size-guide {
  background: none;
  border: none;
  color: #00cfff;
  cursor: pointer;
}

.size-grid {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.size-option {
  padding: 8px 12px;
  border: 1px solid #444;
  background: transparent;
  color: #fff;
  cursor: pointer;
  border-radius: 8px;
  transition: 0.2s;
}

.size-option:hover {
  border-color: #00cfff;
}

.size-option.active {
  background: #00cfff;
  color: #000;
  font-weight: bold;
}

.purchase-footer {
  margin-top: 20px;
}

.price-block {
  margin-bottom: 12px;
}

.price-value {
  font-size: 20px;
  font-weight: bold;
  color: #00ff88;
}

.action-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-main-buy,
.btn-buy-now,
.btn-vip-unlock {
  flex: 1;
  padding: 10px;
  border: none;
  cursor: pointer;
  border-radius: 10px;
  font-weight: 600;
  transition: 0.2s;
}

.btn-main-buy {
  background: #00cfff;
  color: #000;
}

.btn-buy-now {
  background: #00ff88;
  color: #000;
}

.btn-vip-unlock {
  background: gold;
  color: #000;
}

.btn-main-buy:hover,
.btn-buy-now:hover,
.btn-vip-unlock:hover {
  opacity: 0.8;
}
</style>