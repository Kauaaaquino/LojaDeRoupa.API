<template>
  <section class="accessories-page">

    <!-- HERO -->
    <div class="hero">
      <div class="overlay"></div>
      <div class="hero-content">
        <h1>ACESSÓRIOS</h1>
        <p>Detalhes que definem presença.</p>
      </div>
    </div>

    <!-- PRODUTOS -->
    <div class="container products">

      <div
        v-for="item in items"
        :key="item.id"
        class="product-card"
      >

        <div class="image-box">
          <img :src="item.image" :alt="item.name" />
        </div>

        <div class="info">
          <h3>{{ item.name }}</h3>
          <p class="price">R$ {{ item.price }}</p>

          <button class="btn">
            Adicionar ao carrinho
          </button>
        </div>

      </div>

    </div>

  </section>
</template>

<script setup>
import { ref } from "vue"

const items = ref([
  {
    id: 1,
    name: "Relógio Minimal Black",
    price: "899,90",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314"
  },
  {
    id: 2,
    name: "Pulseira Couro Premium",
    price: "249,90",
    image: "https://images.unsplash.com/photo-1612810806546-ebbf22b53496"
  },
  {
    id: 3,
    name: "Óculos Dark Edition",
    price: "599,90",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    id: 4,
    name: "Cinto Italiano Slim",
    price: "329,90",
    image: "https://th.bing.com/th/id/OIP.FFnFeGH5pL0ihpTOvuKzDgHaHa?w=155&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
  }
])
</script>

<style scoped>

.accessories-page {
  font-family: 'Montserrat', sans-serif;
  background: #f5f5f5;
}

/* HERO */

.hero {
  position: relative;
  height: 55vh;
  background: url("https://images.unsplash.com/photo-1523170335258-f5ed11844a49")
  no-repeat center center;
  background-size: cover;

  display: flex;
  align-items: center;
  justify-content: center;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.65);
}

.hero-content {
  position: relative;
  text-align: center;
  color: white;
}

.hero-content h1 {
  font-size: 3.5rem;
  letter-spacing: 6px;
  font-weight: 700;
}

.hero-content p {
  margin-top: 10px;
  font-size: 1rem;
  letter-spacing: 3px;
  color: #c29b6b;
}

/* CONTAINER */

.container {
  max-width: 1300px;
  margin: auto;
  padding: 5rem 2rem;
}

/* GRID */

.products {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(260px,1fr));
  gap: 35px;
}

/* CARD */

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  transition: 0.4s;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}

.product-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
}

/* IMAGEM */

.image-box {
  overflow: hidden;
}

.product-card img {
  width: 100%;
  height: 320px;
  object-fit: cover;
  transition: 0.5s;
}

.product-card:hover img {
  transform: scale(1.08);
}

/* INFO */

.info {
  padding: 1.8rem;
  text-align: center;
}

.info h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 10px;
}

.price {
  font-size: 1.1rem;
  color: #c29b6b;
  font-weight: bold;
  margin-bottom: 18px;
}

/* BOTÃO */

.btn {
  background: #111;
  color: white;
  border: none;
  padding: 12px 26px;
  font-size: 0.9rem;
  letter-spacing: 1px;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  background: #c29b6b;
}

</style>