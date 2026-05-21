<template>
  <div class="cadastro-container">
    <div class="overlay"></div>
    <div class="cadastro-card">
      <h2>Cadastro</h2>
      <p class="subtitle">Preencha seus dados para logar no site</p>

      <form @submit.prevent="solicitarConvite">
        <div class="input-group">
          <label for="nome">Nome</label>
          <input type="text" id="nome" v-model="nome" required name="nome" />
        </div>

        <div class="input-group">
          <label for="emailConvite">E-mail</label>
          <input type="email" id="emailConvite" v-model="emailConvite" required name="email"/>
        </div>

        <div class="input-group">
          <label for="cpf">CPF</label>
          <input type="text" id="cpf" v-model="cpf" required />
        </div>

        <div class="input-group">
         <label for="cep">CEP</label>
          <input type="text" id="cep" v-model="cep" required />
        </div>

        <div class="input-group">
          <label for="numeroCasa">Número da Casa</label>
          <input type="text" id="numeroCasa" v-model="numeroCasa" required />
        </div>

        <!-- Campo de senha -->
        <div class="input-group">
          <label for="senha">Senha</label>
          <div class="password-wrapper">
            <input
              :type="showPassword ? 'text' : 'password'"
              id="senha"
              v-model="senha"
              required
              name="senha"
            />
            <button
              type="button"
              class="toggle-password"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? "🙈" : "👁️" }}
            </button>
          </div>
        </div>

        <button type="submit" class="btn-login">Cadastrar</button>
      </form>

    </div>
  </div>
</template>

<script>
import axios from "axios"

export default {
  name: "Cadastro",

  data() {
  return {
    nome: "",
    emailConvite: "",
    senha: "",
    cpf: "",
    cep: "",
    numeroCasa: "",
    showPassword: false
  }
},

  methods: {
    async solicitarConvite() {

      try {

      const response = await axios.post("http://localhost:3000/users", {
        nome: this.nome,
        email: this.emailConvite,
        senha: this.senha,
        cpf: this.cpf,
        cep: this.cep,
        numeroCasa: this.numeroCasa
      })

        alert("Usuário criado com sucesso!")

        this.$router.push("/login")

      } catch (error) {

        alert("Erro ao cadastrar usuário")

        console.log(error)

      }

    }
  }
}
</script>

<style scoped>

/* FUNDO DA PÁGINA */

.cadastro-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;

  background: url("https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a")
    no-repeat center center;

  background-size: cover;

  font-family: 'Montserrat', sans-serif;
}

/* CARD */

.cadastro-card {

  width: 420px;

  padding: 50px;

  border-radius: 20px;

  background: rgba(255,255,255,0.92);

  backdrop-filter: blur(18px);

  box-shadow:
  0 30px 80px rgba(0,0,0,0.6);

  text-align: center;

  transition: all .4s ease;
  
  position: relative;

  z-index: 2;
}

.cadastro-card:hover{
  transform: translateY(-8px);
}

/* TITULO */

.cadastro-card h2 {

  font-family: "Georgia", serif;

  font-size: 24px;

  color: #111;

  letter-spacing: 2px;

  margin-bottom: 8px;
}

.subtitle{
  color:#666;
  font-size:14px;
  margin-bottom:30px;
}

/* INPUTS */

.input-group{
  text-align:left;
  margin-bottom:14px;
}

.input-group label{
  display:block;
  font-size:13px;
  font-weight:600;
  margin-bottom:6px;
  color:#444;
}

.input-group input{

  width:100%;

  padding:9px;

  border-radius:10px;

  border:1px solid #ddd;

  font-size:13px;

  transition:.3s;
}

.input-group input:focus{

  border-color:#c29b6b;

  box-shadow:0 0 0 3px rgba(194,155,107,0.25);

  outline:none;
}

/* BOTÃO */

.btn-login{

  width:100%;

  padding:11px;

  margin-top:10px;

  border:none;

  border-radius:10px;

  font-size:14px;

  font-weight:600;

  letter-spacing:1px;

  background:linear-gradient(135deg,#111,#222);

  color:white;

  cursor:pointer;

  transition:.3s;
}

.btn-login:hover{

  background:linear-gradient(135deg,#c29b6b,#9c7445);

  transform:translateY(-2px);

  box-shadow:0 10px 25px rgba(0,0,0,0.4);

}

/* SENHA */

.password-wrapper{
  position:relative;
}

.password-wrapper input{
  padding-right:40px;
}

.toggle-password{

  position:absolute;

  right:10px;

  top:50%;

  transform:translateY(-50%);

  border:none;

  background:transparent;

  cursor:pointer;

  font-size:17px;
}

/* RESPONSIVO */

@media(max-width:500px){

.cadastro-card{
  width:340px;
  padding:30px;
}

}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.65);
}

</style>