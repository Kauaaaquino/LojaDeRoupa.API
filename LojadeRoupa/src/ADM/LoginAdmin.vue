<template>
  <div class="admin-login-container">

    <div class="admin-login-card">
      <h1>🔐 Painel do Administrador</h1>
      <p class="subtitle">Acesso restrito para administradores</p>

      <form @submit.prevent="loginAdmin">

        <div class="input-group">
          <label>Email</label>
          <input
            type="email"
            v-model="email"
            placeholder="Digite seu email"
            required
          />
        </div>

        <div class="input-group">
          <label>Senha</label>
          <input
            type="password"
            v-model="senha"
            placeholder="Digite sua senha"
            required
          />
        </div>

        <button type="submit" class="btn-login" :disabled="carregando">
          {{ carregando ? 'Entrando...' : 'Entrar no Painel' }}
        </button>

      </form>

      <p v-if="erro" class="erro">{{ erro }}</p>
    </div>

  </div>
</template>

<script>
import { authStore } from "../store/auth"

export default {
  data() {
    return {
      email: "",
      senha: "",
      erro: "",
      carregando: false
    }
  },

  methods: {
    async loginAdmin() {
      this.erro = ""
      this.carregando = true

      try {
        const res = await fetch("http://localhost:3000/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: this.email,
            senha: this.senha
          })
        })

        const data = await res.json()

        if (!res.ok) {
          this.erro = data.error || "Erro ao fazer login"
          return
        }

        if (data.user.role !== "admin") {
          this.erro = "Acesso negado. Somente administradores."
          return
        }

        authStore.setUser(data.user, data.token)

        this.$router.push("/painel")

      } catch (err) {
        this.erro = "Erro ao conectar com o servidor"
      } finally {
        this.carregando = false
      }
    }
  }
}
</script>

<style scoped>

.admin-login-container{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:linear-gradient(135deg,#111,#1f1f1f);
}

.admin-login-card{
  background:white;
  padding:40px;
  width:350px;
  border-radius:12px;
  box-shadow:0 10px 25px rgba(0,0,0,0.2);
  text-align:center;
}

h1{
  margin-bottom:5px;
}

.subtitle{
  color:gray;
  margin-bottom:25px;
}

.input-group{
  display:flex;
  flex-direction:column;
  text-align:left;
  margin-bottom:15px;
}

input{
  padding:10px;
  border-radius:6px;
  border:1px solid #ccc;
  margin-top:5px;
}

input:focus{
  outline:none;
  border-color:#000;
}

.btn-login{
  width:100%;
  padding:12px;
  border:none;
  border-radius:6px;
  background:black;
  color:white;
  font-weight:bold;
  cursor:pointer;
  margin-top:10px;
}

.btn-login:hover{
  background:#333;
}

.btn-login:disabled{
  opacity:0.6;
  cursor:not-allowed;
}

.erro{
  color:red;
  margin-top:15px;
}

</style>
