<template>
  <footer class="footer">
    <div class="newsletter">
      <h2>Receba promoções <span class="gold-text">exclusivas</span></h2>
      <p>Cadastre seu e-mail e faça parte do nosso Club</p>

      <div class="newsletter-form">
        <input type="email" placeholder="Digite seu e-mail" />
        <button>CADASTRAR</button>
      </div>
    </div>

    <div class="footer-content">
      <div class="footer-col">
        <h3>KLK <span class="gold-text">GRIFFES</span></h3>
        <p>
          Especialistas em streetwear e moda urbana de alto padrão. 
          Curadoria selecionada para quem não aceita o comum.
        </p>
      </div>

      <div class="footer-col">
        <h3>Institucional</h3>
        <ul>
          <li><router-link to="/vip-info" class="gold-text"><b>BLACK LABEL (VIP)</b></router-link></li>
          <li><a href="#">Quem somos</a></li>
          <li><a href="#">Trocas e devoluções</a></li>
          <li><a href="#">Política de privacidade</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>Contato</h3>
        <p><i class="bi bi-telephone gold-text"></i> (31) 99800-3694</p>
        <p><i class="bi bi-envelope gold-text"></i> contato@lojagriffe.com</p>
        <p><i class="bi bi-geo-alt gold-text"></i> Av. Augusto Lima 479<br> Belo Horizonte - MG</p>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="payments">
        <h4>Pagamento Seguro</h4>
        <div class="icons">
          <img src="https://cdn-icons-png.flaticon.com/512/196/196578.png" alt="Visa">
          <img src="https://cdn-icons-png.flaticon.com/512/196/196561.png" alt="Mastercard">
          <img src="https://cdn-icons-png.flaticon.com/512/825/825454.png" alt="Pix">
        </div>
      </div>

      <div class="shipping">
        <h4>Envio Garantido</h4>
        <div class="icons">
          <img src="https://cdn-icons-png.flaticon.com/512/888/888879.png" alt="Correios">
          <img src="https://cdn-icons-png.flaticon.com/512/888/888857.png" alt="Loggi">
        </div>
      </div>
    </div>

    <div class="copyright">
      <p>© 2026 KLK Griffes — <span class="gold-text">The Art of Streetwear</span></p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #0a0a0a; /* Preto mais profundo como na página VIP */
  color: #fff;
  padding-top: 60px;
  border-top: 1px solid #1a1a1a;
}

.gold-text {
  color: #c29b6b !important;
}

/* NEWSLETTER */
.newsletter {
  text-align: center;
  padding-bottom: 50px;
  max-width: 600px;
  margin: 0 auto;
}

.newsletter h2 {
  font-size: 1.8rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.newsletter p {
  color: #888;
  margin: 10px 0 25px;
}

.newsletter-form {
  display: flex;
  justify-content: center;
  gap: 0; /* Colado para parecer um campo único premium */
}

.newsletter-form input {
  padding: 15px;
  width: 300px;
  border: 1px solid #333;
  background: #111;
  color: white;
  outline: none;
}

.newsletter-form button {
  background: #c29b6b; /* Dourado VIP */
  border: none;
  padding: 0 25px;
  color: #000; /* Texto preto no botão dourado fica mais chique */
  font-weight: 800;
  cursor: pointer;
  transition: 0.3s;
  letter-spacing: 1px;
}

.newsletter-form button:hover {
  background: #e0b685;
  transform: translateY(-2px);
}

/* GRID */
.footer-content {
  max-width: 1200px;
  margin: auto;
  padding: 60px 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 50px;
  border-top: 1px solid #1a1a1a;
}

.footer-col h3 {
  margin-bottom: 20px;
  font-size: 1.1rem;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.footer-col p {
  color: #888;
  line-height: 1.8;
  font-size: 0.95rem;
}

.footer-col ul {
  list-style: none;
  padding: 0;
}

.footer-col li {
  margin-bottom: 12px;
}

.footer-col a {
  color: #888;
  text-decoration: none;
  transition: 0.3s;
  font-size: 0.9rem;
}

.footer-col a:hover {
  color: #c29b6b;
  padding-left: 5px;
}

/* PAGAMENTO E ENVIO */
.footer-bottom {
  display: flex;
  justify-content: center;
  gap: 80px;
  padding-bottom: 40px;
  flex-wrap: wrap;
}

.payments h4, .shipping h4 {
  margin-bottom: 15px;
  color: #555;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-align: center;
}

.icons {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.icons img {
  width: 40px;
  height: 28px;
  object-fit: contain;
  background: rgba(255,255,255,0.05); /* Fundo sutil */
  padding: 5px;
  border-radius: 3px;
  filter: grayscale(1) brightness(0.8); /* Fica discreto, mas ganha cor no hover */
  transition: 0.3s;
}

.icons img:hover {
  filter: grayscale(0) brightness(1);
  background: #fff;
}

/* COPYRIGHT */
.copyright {
  text-align: center;
  padding: 30px;
  background: #000;
  border-top: 1px solid #1a1a1a;
  font-size: 0.8rem;
  color: #444;
  letter-spacing: 1px;
}
</style>