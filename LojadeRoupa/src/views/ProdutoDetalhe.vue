<template>
  <div class="produto-page">
    <h1>Produto ID: {{ id }}</h1>

    <p v-if="produto">
      Nome: {{ produto.nome }}
    </p>

    <p v-else>
      Produto não encontrado
    </p>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router"
import { computed } from "vue"

// ✅ pega a rota corretamente
const route = useRoute()

// ⚠️ SEMPRE use computed ou variável segura
const id = computed(() => route.params.id)

// 🛍️ produtos fake
const produtos = [
  { id: 1, nome: "Tênis Nike Air Force" },
  { id: 2, nome: "Camisa Oversized Premium" },
  { id: 3, nome: "Relógio Luxo KLK" },
  { id: 4, nome: "Jaqueta Streetwear" }
]

// 🔥 busca produto corretamente
const produto = computed(() => {
  return produtos.find(p => p.id == id.value)
})
</script>