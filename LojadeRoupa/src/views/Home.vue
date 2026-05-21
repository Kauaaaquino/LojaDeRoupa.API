<template>
  <div class="home-concept">
<!-- INTRO CINEMÁTICA PREMIUM -->
<Transition name="intro-fade">
  <div v-if="exibindoAbertura" class="lux-intro">

    <!-- Background -->
    <div class="intro-bg"></div>

    <!-- Overlay -->
    <div class="intro-overlay"></div>

    <!-- Glow -->
    <div class="intro-glow"></div>

    <!-- Partículas -->
    <div class="particles">
      <span v-for="n in 25" :key="n"></span>
    </div>

    <!-- Luz -->
    <div class="light-sweep"></div>

    <!-- Conteúdo -->
    <div class="intro-center">

      <span class="intro-mini">
        Luxury Urban Concept
      </span>

      <h1 class="brand-name">
        KLK
      </h1>

      <div class="lux-divider">
        <span></span>
      </div>

      <p class="brand-sub">
        Exclusive Fashion Experience
      </p>

    </div>

  </div>
</Transition>

    <!-- 2. HERO SLIDER IMMERSIVE -->
    <section class="hero-immersive">
      <div class="slider">
        <div 
          class="slide" 
          v-for="(slide, index) in slides" 
          :key="index"
          :class="{ active: currentSlide === index }"
        >
          <div class="img-container">
            <img :src="slide.img" :alt="slide.title" />
          </div>
          
          <div class="vignette"></div>
          
          <div class="slide-overlay">
            <div class="slide-content">
              <span class="tag-floating">{{ slide.tag }}</span>
              <h1 class="display-serif">{{ slide.title }}</h1>
              <p class="slide-desc">{{ slide.desc }}</p>

              <button @click="scrollToFeatured" class="btn-primary">
                <span class="btn-text">Explorar Conceito</span>
                <span class="btn-line"></span>
              </button>
            </div>
          </div>
        </div>

        <!-- INDICADOR DE SCROLL -->
        <div class="scroll-indicator" @click="scrollToFeatured">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
          <span>Scroll</span>
        </div>

        <!-- CONTROLES DO SLIDER -->
        <div class="slider-controls">
          <div 
            v-for="(s, i) in slides" 
            :key="i"
            class="control-item"
            :class="{ active: currentSlide === i }"
            @click="goToSlide(i)"
          >
            <span class="num">0{{ i + 1 }}</span>
            <span class="bar"></span>
          </div>
        </div>
      </div>
    </section>

    
<!-- 5. MAIS VENDIDOS -->
<section class="best-sellers">
  <div class="container">
    <div class="section-header">
      <span class="section-tag">Best Sellers</span>
      <h2 class="display-serif">Peças Mais Desejadas</h2>
    </div>

    <div class="products-grid">
      <div 
        class="product-card" 
        v-for="(product, index) in bestSellers" 
        :key="index"
      >
        <div class="product-img">
          <img :src="product.img" :alt="product.name" />
        </div>

        <div class="product-info">
  <h3>{{ product.name }}</h3>

  <router-link
    :to="{
      path: '/colecao',
      query: { produto: product.name }
    }"
    class="btn-view"
  >
    <span>Ver Produto</span>
  </router-link>
</div>
      </div>
    </div>
  </div>
</section>
    <!-- 4. SEÇÃO DE FECHAMENTO (CTA COM BOTÃO ULTRA VISÍVEL) -->
    <section class="final-cta">
      <div class="cta-overlay"></div>
      <div class="cta-content">
        <span class="cta-mini-tag">Limited Availability</span>
        <h2 class="display-serif">Redefina seus Limites</h2>
        <p>Acesse o catálogo da nova temporada e descubra peças que narram sua história.</p>
        
        <div class="cta-button-wrapper">
          <router-link to="/colecao" class="btn-gold-highlight">
            <span class="btn-inner">Ver Coleção Completa</span>
          </router-link>
          <!-- Efeito de brilho pulsante atrás do botão -->
          <div class="btn-glow-effect"></div>
        </div>
      </div>
    </section>
    <!-- 3. SEÇÃO SOBRE -->
    <section id="featured" ref="featured" class="featured-section">
      <div class="container grid-split">
        <div class="visual-reveal">
          <div class="image-wrapper">
            <img src="/public/img/BanerKLK.png" alt="KLK Signature" class="reveal-img">
            <div class="gold-border"></div>
          </div>
        </div>

        <div class="text-content">
          <span class="section-tag">The Identity</span>
          <h2 class="display-serif">Essência Urbana <br>& Rigor Estético</h2>
          <p class="description">
            A KLK Griffes não apenas veste o corpo, mas traduz a pulsação das metrópoles em tecidos nobres. Cada peça é um manifesto de exclusividade, desenhada para quem entende que o luxo está no detalhe e na atitude.
          </p>
          <div class="spec-grid">
            <div class="spec-card">
              <span class="spec-label">Conceito</span>
              <span class="spec-value">Luxury Urban</span>
            </div>
            <div class="spec-card">
              <span class="spec-label">Produção</span>
              <span class="spec-value">Limited Edition</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEEDBACK PREMIUM MINI -->
<section class="lux-feedback">
  <div class="feedback-container">

    <!-- HEADER -->
    <div class="feedback-top">
      <span class="feedback-tag">
        Client Reviews
      </span>

      <h2 class="display-serif">
        Experiência KLK
      </h2>

      <div class="feedback-rating">
        ★★★★★
        <span>4.9 • 2.184 avaliações</span>
      </div>
    </div>

    <!-- FORM -->
    <div class="feedback-box">

      <form class="feedback-form" @submit.prevent="addFeedback">

        <input
          type="text"
          v-model="newFeedback.name"
          placeholder="Seu nome"
          required
        />

        <textarea
          v-model="newFeedback.message"
          placeholder="Compartilhe sua experiência..."
          required
        ></textarea>

        <div class="feedback-bottom">

          <div class="rating-select">
            <span
              v-for="star in 5"
              :key="star"
              class="star"
              :class="{ active: star <= newFeedback.rating }"
              @click="newFeedback.rating = star"
            >
              ★
            </span>
          </div>

          <button type="submit">
            Publicar
          </button>

        </div>

      </form>

    </div>

    <!-- CARDS -->
    <div class="feedback-grid">

      <div
        class="feedback-card"
        v-for="(feedback, index) in feedbacks.slice(0,3)"
        :key="index"
      >

        <div class="card-stars">
          <span
            v-for="star in feedback.rating"
            :key="star"
          >
            ★
          </span>
        </div>

        <p>
          {{ feedback.message }}
        </p>

        <div class="card-user">
          <div class="avatar">
            {{ feedback.name.charAt(0) }}
          </div>

          <span>
            {{ feedback.name }}
          </span>
        </div>

      </div>

    </div>

  </div>
</section>

  </div>
</template>

<script>
export default {
  data() {
    return {
      exibindoAbertura: true,
      currentSlide: 0,
      interval: null,
      modalAberto: false,
produtoSelecionado: null,
      bestSellers: [
  {
    name: "Camiseta KLK Premium",
    img: "/img/CamisetaKLK.png"
  },
  {
    name: "Calça KLK Slim",
    img: "/img/CalçaKLK.png"
  },
  {
    name: "Jaqueta KLK Luxury",
    img: "/img/JaquetaKLK.png"
  }
],
      slides: [
        {
          img: "/public/img/fundo1.png",
          tag: "Nova Coleção '24",
          title: "Elegância que impõe presença",
          desc: "Peças criadas para quem domina o ambiente com autoridade e sofisticação."
        },
        {
          img: "/public/img/fundin.png",
          tag: "The Concept",
          title: "Luxo urbano redefinido",
          desc: "A união perfeita entre o minimalismo contemporâneo e o poder da rua."
        },
        {
          img: "/public/img/fundo3.jpeg",
          tag: "Limited Stock",
          title: "Para poucos. Não para todos.",
          desc: "Drops exclusivos com tiragem numerada. Identidade única em cada costura."
        }
      ],newFeedback: {
      name: "",
      rating: 5,
      message: ""
    },

    feedbacks: [
      {
        name: "Rafael Mendes",
        rating: 5,
        message:
          "Qualidade absurda. O acabamento das peças transmite luxo real. A KLK virou minha marca favorita."
      },
      {
        name: "Lucas Andrade",
        rating: 5,
        message:
          "Atendimento impecável e roupas com presença única. Cada peça parece feita para destacar personalidade."
      },
      {
        name: "Caio Fernandes",
        rating: 5,
        message:
          "Design sofisticado, caimento perfeito e uma identidade forte. A experiência da marca é diferenciada."
      }
    ]
    };
  },
  mounted() {
    const produtoQuery = this.$route.query.produto

  if (produtoQuery) {
    const produtoEncontrado = this.produtct.find(
      p => p.name === produtoQuery
    )

    if (produtoEncontrado) {
      this.abrirModal(produtoEncontrado)
    }
  }
    setTimeout(() => {
      this.exibindoAbertura = false;
    }, 3200);
    this.startSlider();
  },
  beforeUnmount() {
    this.stopSlider();
  },
  methods: {

    abrirModal(produto) {
    this.produtoSelecionado = produto
    this.modalAberto = true
  },

  fecharModal() {
    this.modalAberto = false
  },

    addFeedback() {

    if (
      !this.newFeedback.name ||
      !this.newFeedback.message
    ) return;

    this.feedbacks.unshift({
      name: this.newFeedback.name,
      rating: this.newFeedback.rating,
      message: this.newFeedback.message
    });

    this.newFeedback = {
      name: "",
      rating: 5,
      message: ""
    };
  },
    startSlider() {
      this.interval = setInterval(() => {
        this.nextSlide();
      }, 6000);
    },
    handleParallax(e) {
  const x = (e.clientX / window.innerWidth - 0.5) * 20
  const y = (e.clientY / window.innerHeight - 0.5) * 20

  const active = document.querySelector(".slide.active .img-container")
  if (active) {
    active.style.transform = `scale(1.1) translate(${x}px, ${y}px)`
  }
},
    stopSlider() {
      if (this.interval) clearInterval(this.interval);
    },
    scrollToFeatured() {
      this.$refs.featured.scrollIntoView({ behavior: "smooth" });
    },
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    },
    goToSlide(index) {
      this.currentSlide = index;
      this.stopSlider();
      this.startSlider();
    }
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;600&display=swap');

:root {
  --gold: #c29b6b;
  --black: #050505;
  --white: #ffffff;
}

.home-concept {
  background: var(--black);
  color: var(--white);
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
}

/* =========================================
   INTRO PREMIUM CINEMATOGRÁFICA
========================================= */

.lux-intro {
  position: fixed;
  inset: 0;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  background: #000;

  z-index: 999999;
}

/* BACKGROUND */

.intro-bg {
  position: absolute;
  inset: 0;

  background:
    url('/public/img/fundo1.png')
    center center / cover no-repeat;

  transform: scale(1.15);

  animation:
    bgZoom 7s ease forwards;

  filter:
    brightness(0.35)
    contrast(1.15)
    saturate(1.1);
}

/* OVERLAY */

.intro-overlay {
  position: absolute;
  inset: 0;

  background:
    radial-gradient(
      circle at center,
      rgba(255,255,255,0.02),
      rgba(0,0,0,0.88)
    );
}

/* GLOW */

.intro-glow {
  position: absolute;

  width: 700px;
  height: 700px;

  border-radius: 50%;

  background:
    radial-gradient(
      circle,
      rgba(194,155,107,0.22),
      transparent 70%
    );

  filter: blur(80px);

  animation:
    pulseGlow 4s ease-in-out infinite;
}

/* LIGHT SWEEP */

.light-sweep {
  position: absolute;
  top: -50%;
  left: -30%;

  width: 30%;
  height: 220%;

  background:
    linear-gradient(
      to right,
      transparent,
      rgba(255,255,255,0.16),
      transparent
    );

  transform: rotate(25deg);

  animation:
    sweep 5s linear infinite;
}

/* CONTEÚDO */

.intro-center {
  position: relative;
  z-index: 5;

  text-align: center;

  padding: 40px;
}

/* MINI TAG */

.intro-mini {
  display: inline-block;

  color: #c29b6b;

  text-transform: uppercase;

  letter-spacing: 8px;

  font-size: 0.72rem;

  margin-bottom: 28px;

  opacity: 0;

  animation:
    fadeUp 1s ease forwards;

  animation-delay: .3s;
}

/* LOGO */

.brand-name {
  font-family: 'Playfair Display', serif;

  font-size: clamp(4rem, 12vw, 9rem);

  letter-spacing: 1.8rem;

  margin: 0;

  background:
    linear-gradient(
      135deg,
      #ffffff 0%,
      #f7e7c5 25%,
      #c29b6b 50%,
      #fff6d5 75%,
      #ffffff 100%
    );

  background-size: 300% 300%;

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  text-shadow:
    0 0 40px rgba(194,155,107,0.18);

  opacity: 0;

  transform: translateY(40px);

  animation:
    logoReveal 2s cubic-bezier(.19,1,.22,1) forwards,
    luxuryGradient 6s ease infinite;

  animation-delay: .5s;
}

/* DIVIDER */

.lux-divider {
  width: 220px;
  height: 1px;

  margin: 35px auto;

  overflow: hidden;

  position: relative;
}

.lux-divider span {
  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      to right,
      transparent,
      #c29b6b,
      transparent
    );

  transform: translateX(-100%);

  animation:
    dividerFlow 2s ease forwards;

  animation-delay: 1.2s;
}

/* SUB */

.brand-sub {
  color: rgba(255,255,255,0.82);

  font-size: 1rem;

  letter-spacing: 5px;

  text-transform: uppercase;

  font-weight: 300;

  opacity: 0;

  animation:
    fadeUp 1s ease forwards;

  animation-delay: 1.4s;
}

/* PARTICLES */

.particles {
  position: absolute;
  inset: 0;
}

.particles span {
  position: absolute;

  width: 3px;
  height: 3px;

  border-radius: 50%;

  background: rgba(194,155,107,0.7);

  box-shadow:
    0 0 10px rgba(194,155,107,0.8);

  animation:
    floatingParticles linear infinite;
}

/* posições random */

.particles span:nth-child(1) {
  left: 10%;
  top: 90%;
  animation-duration: 8s;
}

.particles span:nth-child(2) {
  left: 20%;
  top: 100%;
  animation-duration: 11s;
}

.particles span:nth-child(3) {
  left: 40%;
  top: 95%;
  animation-duration: 9s;
}

.particles span:nth-child(4) {
  left: 70%;
  top: 100%;
  animation-duration: 12s;
}

.particles span:nth-child(5) {
  left: 85%;
  top: 90%;
  animation-duration: 10s;
}

/* você pode repetir mais posições */

/* FADE */

.intro-fade-leave-active {
  transition:
    opacity 1.2s ease,
    transform 1.2s ease;
}

.intro-fade-leave-to {
  opacity: 0;
  transform: scale(1.04);
}

/* ANIMAÇÕES */

@keyframes bgZoom {
  to {
    transform: scale(1);
  }
}

@keyframes logoReveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes dividerFlow {
  to {
    transform: translateX(100%);
  }
}

@keyframes luxuryGradient {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

@keyframes pulseGlow {
  0%,100% {
    transform: scale(1);
    opacity: .5;
  }

  50% {
    transform: scale(1.12);
    opacity: .9;
  }
}

@keyframes sweep {
  0% {
    left: -40%;
  }

  100% {
    left: 140%;
  }
}

@keyframes floatingParticles {
  0% {
    transform:
      translateY(0)
      scale(1);

    opacity: 0;
  }

  15% {
    opacity: 1;
  }

  100% {
    transform:
      translateY(-120vh)
      scale(.2);

    opacity: 0;
  }
}

/* RESPONSIVO */

@media (max-width: 768px) {

  .brand-name {
    letter-spacing: 0.8rem;
  }

  .brand-sub {
    font-size: 0.72rem;
    letter-spacing: 3px;
  }

  .intro-mini {
    letter-spacing: 5px;
  }

  .lux-divider {
    width: 140px;
  }
}

.brand-name {
  font-family: 'Playfair Display', serif;
  font-size: clamp(3rem, 10vw, 6rem);
  letter-spacing: 1.5rem;
  margin-bottom: 20px;
  animation: tracking-in 1.5s ease-out forwards;
  text-shadow: 0 0 30px rgba(194,155,107,0.2);
}

.loader-line {
  width: 0;
  height: 1px;
  background: var(--gold);
  margin: 0 auto;
  animation: grow-line 1.8s ease-in-out forwards;
}

.fade-out-leave-active { transition: opacity 0.8s ease; }
.fade-out-leave-to { opacity: 0; }

/* 2. HERO SLIDER */
.hero-immersive {
  height: 100vh;
  position: relative;
  overflow: hidden;
}

.slider, .slide { position: absolute; inset: 0; }

.slide { opacity: 0; transition: opacity 1.2s ease-in-out; }
.slide.active { opacity: 1; z-index: 1; }

.img-container {
  width: 100%;
  height: 100%;
  transform: scale(1.15);
  transition: transform 10s ease-out;
}

.slide.active .img-container { transform: scale(1); }

.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.6);
   will-change: transform;
}

.vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, transparent 20%, rgba(0,0,0,0.9) 100%);
  pointer-events: none;
}

.slide-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding: 0 10%;
  background: linear-gradient(to right, rgba(0,0,0,0.7), transparent);
}

.tag-floating {
  display: inline-block;
  color: var(--gold);
  text-transform: uppercase;
  letter-spacing: 4px;
  font-size: 0.8rem;
  margin-bottom: 20px;
  border-left: 2px solid var(--gold);
  padding-left: 15px;
}

.display-serif {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.1;
  color: #fff;
  margin-bottom: 20px;
}

.slide-desc {
  font-size: 1.1rem;
  max-width: 500px;
  line-height: 1.8;
  margin-bottom: 40px;
 color: #fff;
}

.cta-content p {
  color: #fff;
}
.slide-content > * {
  opacity: 0;
  transform: translateY(40px);
  animation: fadeUp 1s forwards;
}

.slide.active .tag-floating { animation-delay: 0.4s; }
.slide.active h1 { animation-delay: 0.7s; }
.slide.active .slide-desc { animation-delay: 1s; }
.slide.active .btn-primary { animation-delay: 1.3s; }

@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* BOTÃO PRIMARY (SLIDER) */
.btn-primary {
  background: transparent;
  border: none;
  color: #fff;
  padding: 15px 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn-text { text-transform: uppercase; letter-spacing: 3px; font-size: 0.75rem; font-weight: 600; }
.btn-line { width: 60px; height: 2px; background: var(--gold); transition: width 0.4s; }
.btn-primary:hover .btn-line { width: 120px; }

/* 3. SEÇÃO SOBRE */
.featured-section { padding: 160px 10%; background: #080808; }
.grid-split { display: grid; grid-template-columns: 1fr 1fr; gap: 100px; align-items: center; }

.image-wrapper { position: relative; }
.gold-border {
  position: absolute;
  top: -10px; right: -10px; width: 60%; height: 60%;
  border-top: 1px solid var(--gold);
  border-right: 1px solid var(--gold);
}
.reveal-img { width: 100%; position: relative; z-index: 1; }

.section-tag { color: var(--gold); letter-spacing: 5px; text-transform: uppercase; font-size: 0.8rem; display: block; margin-bottom: 20px; }
.description { 
  font-size: 1.1rem; 
  line-height: 1.9; 
  color: #fff; 
  margin-bottom: 40px; 
}

.spec-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 30px; }
.spec-label { display: block; color: var(--gold); font-size: 0.7rem; text-transform: uppercase; margin-bottom: 5px; }
.spec-value { font-weight: 600; letter-spacing: 1px; }

/* 4. FINAL CTA - BOTÃO ULTRA PREMIUM */
.final-cta {
  position: relative;
  padding: 180px 10%;
  text-align: center;
  background: url('/public/img/bannerKLK1.png') center/cover fixed;
  overflow: hidden;
}

.cta-overlay {
  position: absolute;
  inset: 0;

  background: linear-gradient(
    to bottom,
    rgba(0,0,0,0.72),
    rgba(0,0,0,0.45),
    rgba(0,0,0,0.72)
  );

  backdrop-filter: brightness(1.08);
}

.cta-content {
  position: relative;
  z-index: 2;
  max-width: 850px;
  margin: 0 auto;
}

.cta-mini-tag {
  display: block;
  color: #d4af37;
  letter-spacing: 6px;
  text-transform: uppercase;
  font-size: 0.78rem;
  margin-bottom: 22px;
  text-shadow:
    0 0 10px rgba(212,175,55,0.35),
    0 0 20px rgba(194,155,107,0.2);
}

/* TÍTULO */
.cta-content h2 {
  margin-bottom: 25px;
  color: #d4af37;

  text-shadow:
    0 0 15px rgba(212,175,55,0.25),
    0 0 35px rgba(194,155,107,0.18);

  background: linear-gradient(
    135deg,
    #fff6d5 0%,
    #f5d98b 20%,
    #c29b6b 45%,
    #f7e7c5 70%,
    #fff6d5 100%
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* DESCRIÇÃO */
.cta-content p {
  color: #e0c48a;

  font-size: 1.05rem;
  line-height: 1.9;
  max-width: 650px;
  margin: 0 auto;

  text-shadow:
    0 0 10px rgba(194,155,107,0.15);

  font-weight: 300;
  letter-spacing: 0.5px;
}

/* WRAPPER */
.cta-button-wrapper {
  position: relative;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  margin-top: 65px;
}

/* BOTÃO */
.btn-gold-highlight {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 24px 80px;

  background: linear-gradient(
    135deg,
    #ffffff 0%,
    #f5e6c8 25%,
    #c29b6b 50%,
    #f7e7c5 75%,
    #ffffff 100%
  );

  background-size: 300% 300%;

  color: #000;
  text-decoration: none;

  font-weight: 900;
  letter-spacing: 4px;
  text-transform: uppercase;
  font-size: 0.92rem;

  border-radius: 80px;

  overflow: hidden;
  isolation: isolate;

  border: 1px solid rgba(255,255,255,0.2);

  box-shadow:
    0 10px 40px rgba(194,155,107,0.45),
    0 0 30px rgba(255,255,255,0.08),
    inset 0 1px 1px rgba(255,255,255,0.6);

  transform: translateY(-4px);

  animation:
    luxuryGradient 6s ease infinite,
    floatingBtn 4s ease-in-out infinite;

  transition:
    transform 0.45s ease,
    box-shadow 0.45s ease,
    filter 0.45s ease;
}

/* TEXTO */
.btn-inner {
  position: relative;
  z-index: 3;
}

/* BRILHO MOVENDO */
.btn-gold-highlight::before {
  content: "";
  position: absolute;
  top: -120%;
  left: -40%;
  width: 40%;
  height: 320%;

  background: linear-gradient(
    to right,
    transparent,
    rgba(255,255,255,0.9),
    transparent
  );

  transform: rotate(25deg);

  animation: shineSweep 3.5s linear infinite;
  z-index: 2;
}

/* EFEITO DE BORDA */
.btn-gold-highlight::after {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: inherit;

  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0.12),
    rgba(255,255,255,0.02)
  );

  z-index: 1;
}

/* HOVER */
.btn-gold-highlight:hover {
  transform: translateY(-10px) scale(1.04);

  box-shadow:
    0 18px 70px rgba(194,155,107,0.75),
    0 0 50px rgba(255,255,255,0.18),
    inset 0 1px 2px rgba(255,255,255,0.8);

  filter: brightness(1.05);
}

/* GLOW ATRÁS */
.btn-glow-effect {
  position: absolute;
  width: 140%;
  height: 180%;
  background: radial-gradient(
    circle,
    rgba(194,155,107,0.5) 0%,
    rgba(255,255,255,0.12) 30%,
    transparent 75%
  );

  filter: blur(50px);

  animation: pulse-glow 3s ease-in-out infinite;
  z-index: 0;
}

/* PARTÍCULAS LUZ */
.cta-button-wrapper::before,
.cta-button-wrapper::after {
  content: "";
  position: absolute;
  width: 12px;
  height: 12px;
  background: rgba(255,255,255,0.9);
  border-radius: 50%;
  filter: blur(2px);
}

.cta-button-wrapper::before {
  top: 10%;
  left: -30px;
  animation: particleMove1 5s linear infinite;
}

.cta-button-wrapper::after {
  bottom: 10%;
  right: -25px;
  animation: particleMove2 6s linear infinite;
}

/* ANIMAÇÕES */
@keyframes luxuryGradient {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

@keyframes shineSweep {
  0% {
    left: -60%;
  }
  100% {
    left: 140%;
  }
}

@keyframes floatingBtn {
  0%, 100% {
    transform: translateY(-4px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse-glow {
  0%, 100% {
    opacity: 0.45;
    transform: scale(1);
  }

  50% {
    opacity: 0.8;
    transform: scale(1.08);
  }
}

@keyframes particleMove1 {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0;
  }

  20% {
    opacity: 1;
  }

  100% {
    transform: translateY(-80px) translateX(40px) scale(0.2);
    opacity: 0;
  }
}

@keyframes particleMove2 {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0;
  }

  20% {
    opacity: 1;
  }

  100% {
    transform: translateY(70px) translateX(-50px) scale(0.2);
    opacity: 0;
  }
}

/* RESPONSIVO */
@media (max-width: 900px) {
  .final-cta {
    padding: 130px 8%;
  }

  .btn-gold-highlight {
    width: 100%;
    padding: 22px 28px;
    font-size: 0.8rem;
    letter-spacing: 2px;
  }

  .cta-button-wrapper {
    width: 100%;
  }
}

/* CONTROLES E INDICADORES */
.slider-controls {
  position: absolute;
  bottom: 60px;
  right: 10%;
  z-index: 10;
  display: flex;
  gap: 30px;
}

.control-item { cursor: pointer; opacity: 0.4; transition: 0.4s; text-align: right; }
.control-item.active { opacity: 1; }
.control-item .bar { display: block; width: 40px; height: 2px; background: #fff; margin-top: 8px; transition: 0.4s; }
.control-item.active .bar { width: 80px; background: var(--gold); }

.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 0.7rem;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.mouse { width: 22px; height: 38px; border: 2px solid rgba(255,255,255,0.3); border-radius: 20px; position: relative; }
.wheel { width: 2px; height: 6px; background: var(--gold); position: absolute; top: 8px; left: 50%; transform: translateX(-50%); animation: scroll-wheel 2s infinite; }

/* ANIMAÇÕES */
@keyframes pulse-glow {
  0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.1); }
}

@keyframes scroll-wheel {
  0% { opacity: 1; transform: translate(-50%, 0); }
  100% { opacity: 0; transform: translate(-50%, 15px); }
}

@keyframes tracking-in {
  from { letter-spacing: -0.5em; opacity: 0; }
  to { letter-spacing: 1.5rem; opacity: 1; }
}

@keyframes grow-line {
  from { width: 0; }
  to { width: 200px; }
}

@media (max-width: 900px) {
  .grid-split { grid-template-columns: 1fr; gap: 60px; }
  .slider-controls { right: 50%; transform: translateX(50%); }
  .btn-gold-highlight { padding: 20px 40px; width: 100%; }
}

/* 5. BEST SELLERS (UPGRADE PREMIUM) */
.best-sellers {
  padding: 160px 10%;
  background: radial-gradient(circle at top, #0a0a0a, #050505 70%);
  position: relative;
}

.section-header {
  text-align: center;
  margin-bottom: 100px;
}

.section-header .display-serif {
  font-size: clamp(2rem, 4vw, 3rem);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 50px;
}

/* CARD */
.product-card {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  background: rgba(255,255,255,0.02);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.05);
  transition: all 0.5s ease;
}

/* efeito glow leve */
.product-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 0%, rgba(194,155,107,0.15), transparent 70%);
  opacity: 0;
  transition: 0.5s;
}

.product-card:hover::before {
  opacity: 1;
}

.product-card:hover {
  transform: translateY(-12px) scale(1.01);
  border-color: rgba(194,155,107,0.3);
}

/* IMAGEM */
.product-img {
  overflow: hidden;
  position: relative;
}

.product-img img {
  width: 100%;
  height: 460px;
  object-fit: cover;
  transition: transform 0.8s ease, filter 0.6s ease;
  filter: brightness(0.85);
}

.product-card:hover img {
  transform: scale(1.12);
  filter: brightness(1);
}

/* INFO */
.product-info {
  padding: 30px;
  position: relative;
  z-index: 2;
}

.product-info h3 {
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 1px;
  margin-bottom: 12px;
  color: #fff;
}

/* preço premium */
.price {
  color: var(--gold);
  font-weight: 700;
  letter-spacing: 2px;
  font-size: 0.9rem;
  position: relative;
}

.price::after {
  content: "";
  display: block;
  width: 30px;
  height: 1px;
  background: var(--gold);
  margin-top: 8px;
  transition: width 0.4s;
}

.product-card:hover .price::after {
  width: 60px;
}

/* INFO */

.product-info {
  padding: 28px;
  position: relative;
  z-index: 2;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.product-info h3 {
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 1px;
  margin-bottom: 22px;
  color: #fff;
}

/* botão abaixo do nome */

.product-info .btn-view {
  margin-top: 2px;
}

/* BOTÃO VER PRODUTO MINI LUXURY */

.btn-view {
  position: relative;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 12px 24px;

  border-radius: 50px;

  overflow: hidden;
  isolation: isolate;

  text-decoration: none;

  background:
    linear-gradient(
      135deg,
      #ffffff 0%,
      #f5e6c8 25%,
      #c29b6b 50%,
      #f7e7c5 75%,
      #ffffff 100%
    );

  background-size: 250% 250%;

  color: #000;

  font-size: 0.68rem;
  font-weight: 800;

  letter-spacing: 2px;
  text-transform: uppercase;

  border: 1px solid rgba(255,255,255,0.18);

  backdrop-filter: blur(10px);

  box-shadow:
    0 6px 24px rgba(194,155,107,0.28),
    inset 0 1px 1px rgba(255,255,255,0.5);

  transform: translateY(18px);

  transition:
    transform 0.4s ease,
    box-shadow 0.4s ease,
    filter 0.4s ease;

  animation: miniLuxuryGradient 6s ease infinite;
}

/* brilho animado */
.btn-view::before {
  content: "";

  position: absolute;

  top: -120%;
  left: -55%;

  width: 35%;
  height: 320%;

  background:
    linear-gradient(
      to right,
      transparent,
      rgba(255,255,255,0.95),
      transparent
    );

  transform: rotate(25deg);

  animation: miniShine 3.2s linear infinite;

  z-index: 2;
}

/* camada glass */
.btn-view::after {
  content: "";

  position: absolute;
  inset: 2px;

  border-radius: inherit;

  background:
    linear-gradient(
      to bottom,
      rgba(255,255,255,0.15),
      rgba(255,255,255,0.03)
    );

  z-index: 1;
}

.btn-view span {
  position: relative;
  z-index: 3;
}

/* HOVER */

.product-card:hover .btn-view {
  transform: translateY(0) scale(1.04);

  box-shadow:
    0 12px 38px rgba(194,155,107,0.45),
    0 0 20px rgba(255,255,255,0.08);
}

.btn-view:hover {
  transform: translateY(-4px) scale(1.06);

  box-shadow:
    0 16px 45px rgba(194,155,107,0.58),
    0 0 28px rgba(255,255,255,0.12);

  filter: brightness(1.06);
}

/* ANIMAÇÕES */

@keyframes miniLuxuryGradient {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

@keyframes miniShine {
  0% {
    left: -60%;
  }

  100% {
    left: 140%;
  }
}

/* RESPONSIVO */

@media (max-width: 768px) {

  .btn-view {
    padding: 11px 20px;

    font-size: 0.62rem;

    letter-spacing: 1.5px;
  }
}

/* =========================================
   FEEDBACK PREMIUM MODERNO
========================================= */

.lux-feedback {
  padding: 120px 8%;
  background:
    radial-gradient(circle at top, rgba(194,155,107,0.08), transparent 35%),
    #050505;
}

.feedback-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* HEADER */

.feedback-top {
  text-align: center;
  margin-bottom: 50px;
}

.feedback-tag {
  color: #c29b6b;
  text-transform: uppercase;
  letter-spacing: 4px;
  font-size: 0.72rem;
}

.feedback-top h2 {
  margin: 18px 0;
}

.feedback-rating {
  color: #d4af37;
  letter-spacing: 3px;
  font-size: 1rem;
}

.feedback-rating span {
  color: rgba(255,255,255,0.6);
  margin-left: 10px;
  letter-spacing: 1px;
  font-size: 0.85rem;
}

/* FORM */

.feedback-box {
  margin-bottom: 50px;

  padding: 30px;

  border-radius: 24px;

  background:
    linear-gradient(
      145deg,
      rgba(255,255,255,0.04),
      rgba(255,255,255,0.015)
    );

  border: 1px solid rgba(255,255,255,0.05);

  backdrop-filter: blur(12px);
}

.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.feedback-form input,
.feedback-form textarea {
  width: 100%;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.06);

  border-radius: 16px;

  padding: 18px 20px;

  color: #fff;

  outline: none;

  transition: 0.35s;
}

.feedback-form textarea {
  min-height: 120px;
  resize: none;
}

.feedback-form input:focus,
.feedback-form textarea:focus {
  border-color: rgba(194,155,107,0.4);

  box-shadow:
    0 0 20px rgba(194,155,107,0.08);
}

/* FOOTER FORM */

.feedback-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

/* STARS */

.rating-select {
  display: flex;
  gap: 8px;
}

.star {
  font-size: 1.4rem;
  color: rgba(255,255,255,0.2);
  cursor: pointer;
  transition: 0.3s;
}

.star.active {
  color: #d4af37;
}

.star:hover {
  transform: scale(1.1);
}

/* BUTTON */

.feedback-bottom button {
  border: none;

  padding: 14px 28px;

  border-radius: 50px;

  cursor: pointer;

  background:
    linear-gradient(
      135deg,
      #ffffff,
      #f5e6c8,
      #c29b6b
    );

  color: #000;

  font-size: 0.72rem;

  font-weight: 800;

  text-transform: uppercase;

  letter-spacing: 2px;

  transition: 0.35s;
}

.feedback-bottom button:hover {
  transform: translateY(-3px);

  box-shadow:
    0 10px 30px rgba(194,155,107,0.25);
}

/* GRID */

.feedback-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

/* CARD */

.feedback-card {
  padding: 28px;

  border-radius: 22px;

  background:
    linear-gradient(
      145deg,
      rgba(255,255,255,0.04),
      rgba(255,255,255,0.015)
    );

  border: 1px solid rgba(255,255,255,0.05);

  transition: 0.35s ease;
}

.feedback-card:hover {
  transform: translateY(-6px);

  border-color: rgba(194,155,107,0.25);

  box-shadow:
    0 15px 40px rgba(0,0,0,0.35);
}

.card-stars {
  color: #d4af37;
  margin-bottom: 16px;
  letter-spacing: 2px;
}

.feedback-card p {
  color: rgba(255,255,255,0.78);

  line-height: 1.8;

  font-size: 0.92rem;

  margin-bottom: 24px;
}

/* USER */

.card-user {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 42px;
  height: 42px;

  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  background:
    linear-gradient(
      135deg,
      #f7e7c5,
      #c29b6b
    );

  color: #000;

  font-weight: 800;
}

.card-user span {
  color: #fff;
  font-size: 0.9rem;
}

/* RESPONSIVO */

@media (max-width: 900px) {

  .feedback-grid {
    grid-template-columns: 1fr;
  }

  .feedback-bottom {
    flex-direction: column;
    align-items: stretch;
  }

  .feedback-bottom button {
    width: 100%;
  }
}

/* RESPONSIVO */
@media (max-width: 900px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>