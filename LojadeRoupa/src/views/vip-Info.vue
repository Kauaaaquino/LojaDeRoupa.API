<template>
  <div class="vip-page">
    <section class="vip-hero">
      <div class="container">
        <span class="badge-gold">MEMBRO EXCLUSIVO</span>
        <h1>KLK <span class="gold-text">BLACK LABEL</span></h1>
        <p class="subtitle">Não é apenas sobre vestir, é sobre pertencer ao topo da pirâmide.</p>
        <button @click="handleAssinatura" class="btn-primary">QUERO ME TORNAR VIP</button>
      </div>
    </section>

    <section class="vip-benefits container">
      <div class="section-title">
        <h2>VANTAGENS DO CLUB</h2>
        <div class="line"></div>
      </div>

      <div class="benefits-grid">
        <div class="benefit-card">
          <i class="bi bi-gem"></i>
          <h3>Peças Limitadas</h3>
          <p>Acesso antecipado e exclusivo a coleções que nunca chegarão na loja pública.</p>
        </div>
        <div class="benefit-card">
          <i class="bi bi-truck"></i>
          <h3>Frete Priority</h3>
          <p>Seus pedidos são processados primeiro e o frete é por nossa conta (Brasil todo).</p>
        </div>
        <div class="benefit-card">
          <i class="bi bi-headset"></i>
          <h3>Concierge 24h</h3>
          <p>Atendimento prioritário via WhatsApp para ajustes e consultoria de estilo.</p>
        </div>
      </div>
    </section>

    <section id="assinar" class="vip-pricing">
      <div class="pricing-card">
        <div class="card-header">
          <h3>PLANO ANUAL</h3>
          <div class="price">
            <span class="currency">R$</span>
            <span class="amount">79,90</span>
          </div>
        </div>
        <ul class="price-list">
          <li><i class="bi bi-check2-circle"></i> Acesso à Loja VIP Secreta</li>
          <li><i class="bi bi-check2-circle"></i> Cupom mensal de 15% OFF</li>
          <li><i class="bi bi-check2-circle"></i> Convites para eventos presenciais</li>
          <li><i class="bi bi-check2-circle"></i> Drop de aniversário (Brinde Exclusivo)</li>
        </ul>
        <button class="btn-gold" @click="handleAssinatura">ASSINAR AGORA</button>
        <p class="footer-note">Cancele quando quiser. Cobrança anual recorrente.</p>
      </div>
    </section>

    <Transition name="fade">
      <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <button class="close-btn" @click="closeModal">&times;</button>
          
          <div class="modal-header">
            <h2>FINALIZAR ASSINATURA</h2>
            <p>Pagamento 100% Seguro e Criptografado</p>
          </div>

          <div class="payment-tabs">
            <button :class="{ active: paymentMethod === 'card' }" @click="paymentMethod = 'card'">
              <i class="bi bi-credit-card-fill"></i> CARTÃO
            </button>
            <button :class="{ active: paymentMethod === 'pix' }" @click="paymentMethod = 'pix'">
              <i class="bi bi-qr-code-scan"></i> PIX
            </button>
          </div>

          <div v-if="paymentMethod === 'card'" class="card-form animate-in">
            <div class="input-group">
              <label>NÚMERO DO CARTÃO</label>
              <input type="text" placeholder="0000 0000 0000 0000" v-model="cardData.number">
            </div>
            <div class="input-row">
              <div class="input-group">
                <label>VALIDADE</label>
                <input type="text" placeholder="MM/AA" v-model="cardData.expiry">
              </div>
              <div class="input-group">
                <label>CVV</label>
                <input type="text" placeholder="123" v-model="cardData.cvv">
              </div>
            </div>
            <div class="input-group">
              <label>NOME COMPLETO (COMO NO CARTÃO)</label>
              <input type="text" placeholder="MARIA S OLIVEIRA" v-model="cardData.name">
            </div>
            <button class="btn-gold" @click="confirmCardPayment">CONFIRMAR PAGAMENTO</button>
          </div>

          <div v-if="paymentMethod === 'pix'" class="pix-checkout animate-in">
            <div class="qr-container">
               <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=KLK-BLACK-LABEL-EXEMPLO-PIX" alt="QR Code Pix">
            </div>
            <p class="pix-text">Escaneie o QR Code ou copie a chave PIX abaixo:</p>
            <div class="copy-box">
              <input type="text" readonly value="00020126330014br.gov.bcb.pix011112345678901" ref="pixInput">
              <button @click="copyPixCode">COPIAR</button>
            </div>
            <div class="pix-timer">
              <i class="bi bi-clock-history"></i> Aguardando pagamento... expira em 10:00
            </div>
          </div>
          

          <div class="secure-footer">
            <i class="bi bi-shield-lock-fill"></i> Checkout Seguro via Gateway KLK
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

// ==============================
// ESTADOS
// ==============================
const showModal = ref(false);
const paymentMethod = ref('card');
const pixInput = ref(null);

// ==============================
// DADOS DO CARTÃO
// ==============================
const cardData = reactive({
  number: '',
  expiry: '',
  cvv: '',
  name: ''
});

// ==============================
// ABRIR / FECHAR MODAL
// ==============================
const handleAssinatura = () => {
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

// ==============================
// COPIAR PIX
// ==============================
const copyPixCode = () => {
  const code = pixInput.value.value;
  navigator.clipboard.writeText(code);
  alert("Chave PIX copiada com sucesso!");
};

// ==============================
// PAGAMENTO CARTÃO
// ==============================
const confirmCardPayment = () => {
  if (!cardData.number || !cardData.name) {
    alert("Por favor, preencha os dados do cartão.");
    return;
  }

  alert("Pagamento aprovado! Bem-vindo ao VIP.");

  setVip(true); // ativa VIP

  showModal.value = false;
};

// ==============================
// PAGAMENTO PIX
// ==============================
const confirmPixPayment = () => {
  alert("Pagamento PIX confirmado!");

  setVip(true);

  showModal.value = false;
};

// ==============================
// (OPCIONAL) REMOVER VIP - DEBUG
// ==============================
const resetVip = () => {
  setVip(false);
  alert("VIP removido (modo teste)");
};
</script>

<style scoped>
/* CORES E VARIÁVEIS */
:root {
  --gold: #c29b6b;
  --dark-bg: #0a0a0a;
  --card-bg: #111;
}

.vip-page {
  background: #0a0a0a;
  color: rgb(255, 255, 255);
  min-height: 100vh;
  padding-top: 40px;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 5%;
}

/* --- Hero --- */
.vip-hero {
  height: 60vh;
  display: flex;
  align-items: center;
  text-align: center;
  background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1500&q=80');
  background-size: cover;
  background-position: center;
}

.badge-gold {
  color: #c29b6b;
  letter-spacing: 4px;
  font-size: 0.8rem;
  font-weight: 700;
}

.vip-hero h1 {
  font-size: clamp(2.5rem, 6vw, 4rem);
  margin: 20px 0;
  font-weight: 900;
}

.gold-text { color: #c29b6b; }

.subtitle {
  font-size: 1.1rem;
  color: #ccc;
  max-width: 600px;
  margin: 0 auto 40px;
}

/* --- Botões --- */
.btn-primary {
  background: transparent;
  color: #c29b6b;
  border: 1px solid #c29b6b;
  padding: 15px 40px;
  font-weight: 700;
  letter-spacing: 2px;
  cursor: pointer;
  transition: 0.3s;
}

.btn-primary:hover {
  background: #c29b6b6b;
  color: rgba(255, 255, 255, 0.678);
}

.btn-gold {
  background: #c29b6b;
  color: black;
  border: none;
  padding: 18px;
  width: 100%;
  font-weight: 800;
  cursor: pointer;
  margin-top: 10px;
  transition: 0.3s;
  text-transform: uppercase;
}

.btn-gold:hover {
  filter: brightness(1.2);
  transform: translateY(-2px);
}

/* --- Benefícios --- */
.vip-benefits { padding: 80px 0; }
.section-title { text-align: center; margin-bottom: 60px; }
.line { width: 50px; height: 3px; background: #c29b6b; margin: 15px auto; }

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.benefit-card {
  text-align: center;
  padding: 40px;
  background: #111;
  border: 1px solid #222;
}

.benefit-card i { font-size: 2.5rem; color: #c29b6b; margin-bottom: 20px; display: block; }
.benefit-card p { color: #888; font-size: 0.9rem; }

/* --- Pricing --- */
.vip-pricing {
  padding: 80px 0;
  background: #000;
  display: flex;
  justify-content: center;
}

.pricing-card {
  background: #111;
  width: 100%;
  max-width: 450px;
  padding: 50px;
  border: 2px solid #c29b6b;
  border-radius: 4px;
  text-align: center;
}

.price { margin: 25px 0; }
.amount { font-size: 4rem; font-weight: 800; color: #c29b6b; }
.price-list { list-style: none; padding: 0; text-align: left; margin-bottom: 30px; }
.price-list li { margin-bottom: 15px; display: flex; align-items: center; gap: 10px; color: #ddd; }
.price-list i { color: #c29b6b; }
.footer-note { font-size: 0.7rem; color: #555; margin-top: 15px; }

/* --- MODAL DE CHECKOUT --- */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.92);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  backdrop-filter: blur(10px);
}

.modal-content {
  background: #111;
  border: 1px solid #c29b6b;
  width: 95%;
  max-width: 480px;
  padding: 40px;
  position: relative;
  box-shadow: 0 0 50px rgba(194, 155, 107, 0.1);
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 20px;
  background: none;
  border: none;
  color: #c29b6b;
  font-size: 2.5rem;
  cursor: pointer;
  line-height: 1;
}

.modal-header { text-align: center; margin-bottom: 30px; }
.modal-header h2 { font-size: 1.4rem; letter-spacing: 2px; }
.modal-header p { font-size: 0.8rem; color: #666; margin-top: 5px; }

/* Tabs de Pagamento */
.payment-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.payment-tabs button {
  flex: 1;
  padding: 12px;
  background: #000;
  border: 1px solid #333;
  color: #888;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: 0.3s;
}

.payment-tabs button.active {
  border-color: #c29b6b;
  color: #c29b6b;
  background: #1a1a1a;
}

/* Formulário de Cartão */
.input-group { margin-bottom: 15px; text-align: left; }
.input-group label { display: block; font-size: 0.7rem; color: #c29b6b; margin-bottom: 6px; font-weight: 700; }
.input-group input { width: 100%; background: #000; border: 1px solid #222; padding: 12px; color: white; outline: none; }
.input-group input:focus { border-color: #c29b6b; }
.input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }

/* Estilos Pix */
.pix-checkout { text-align: center; }
.qr-container { background: white; padding: 10px; width: 180px; margin: 0 auto 20px; }
.qr-container img { width: 100%; display: block; }
.pix-text { font-size: 0.85rem; color: #aaa; margin-bottom: 10px; }
.copy-box { display: flex; background: #000; border: 1px solid #333; margin-bottom: 20px; }
.copy-box input { flex: 1; background: none; border: none; color: #777; padding: 10px; font-size: 0.75rem; overflow: hidden; }
.copy-box button { background: #c29b6b; border: none; padding: 0 20px; font-weight: bold; cursor: pointer; }
.pix-timer { font-size: 0.8rem; color: #c29b6b; }

.secure-footer {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #222;
  text-align: center;
  font-size: 0.7rem;
  color: #444;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* ANIMAÇÕES */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.animate-in {
  animation: slideUp 0.4s ease-out;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .modal-content { padding: 30px 20px; }
  .pricing-card { margin: 0 20px; }
}
</style>