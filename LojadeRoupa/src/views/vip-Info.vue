<template>
  <div class="vip-page">
    <!-- HERO -->
    <section class="vip-hero">
      <div class="container hero-content">
        <span class="badge-gold">MEMBRO EXCLUSIVO</span>
        <h1>KLK <span class="gold-text">COUTURE CLUB</span></h1>
        <p class="subtitle">
          Não é apenas sobre vestir, é sobre pertencer ao topo da pirâmide.
        </p>
        <button @click="handleAssinatura" class="btn-primary">
          QUERO ME TORNAR VIP
        </button>
      </div>
    </section>

    <!-- PREÇO -->
    <section class="vip-pricing">
      <div class="pricing-card">
        <h3>PLANO ANUAL</h3>

        <div class="price">
          <span class="currency">R$</span>
          <span class="amount">79</span>
          <span class="cents">,90</span>
          <span class="period">/ano</span>
        </div>

        <button class="btn-gold" @click="handleAssinatura">
          ASSINAR AGORA
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

/* ================= REDIRECIONAR ================= */
const handleAssinatura = () => {
  router.push("/checkout?vip=true")
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;800&display=swap');

/* Configurações Gerais */
.vip-page {
  background: #050505;
  color: #ffffff;
  min-height: 100vh;
  font-family: 'Montserrat', sans-serif;
  letter-spacing: 0.5px;
  overflow-x: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* TEXTOS */
.gold-text {
  color: #D4AF37;
  background: linear-gradient(135deg, #FFE07D 0%, #D4AF37 50%, #9A7B1C 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
}

.badge-gold {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 3px;
  color: #D4AF37;
  border: 1px solid rgba(212, 175, 55, 0.3);
  padding: 6px 16px;
  border-radius: 50px;
  margin-bottom: 1.5rem;
  background: rgba(212, 175, 55, 0.05);
}

/* BOTÕES */
.btn-primary, .btn-gold {
  background: linear-gradient(135deg, #FFE07D 0%, #D4AF37 100%);
  color: #000000;
  border: none;
  font-weight: 600;
  letter-spacing: 2px;
  padding: 16px 32px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.85rem;
  text-transform: uppercase;
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.2);
}

.btn-primary:hover, .btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.4);
  filter: brightness(1.1);
}

/* HERO */
.vip-hero {
  padding: 120px 0 80px 0;
  text-align: center;
  background: radial-gradient(circle at center, #111111 0%, #050505 100%);
}

.vip-hero h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.vip-hero .subtitle {
  font-size: 1.1rem;
  color: #888;
  max-width: 600px;
  margin: 0 auto 2.5rem auto;
}

/* PRICING */
.vip-pricing {
  padding: 60px 0 100px 0;
  display: flex;
  justify-content: center;
}

.pricing-card {
  background: #0d0d0d;
  border: 1px solid rgba(255,255,255,0.05);
  padding: 45px 40px;
  border-radius: 12px;
  text-align: center;
  max-width: 380px;
  width: 100%;
}

.price {
  margin-bottom: 2rem;
}

.amount {
  font-size: 4rem;
  font-weight: 800;
}
</style>