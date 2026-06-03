<template>
  <div class="login-container">
    <div class="overlay"></div>
    
    <!-- Elementos decorativos de fundo -->
    <div class="ambient-light"></div>
    <div class="particles">
      <div v-for="n in 20" :key="n" class="particle" :style="getParticleStyle(n)"></div>
    </div>

    <div class="login-card" :class="{ 'shake': shakeError, 'loading': isLoading }">
      <!-- Logo/Ícone -->
      <div class="logo-container">
        <div class="logo-ring"></div>
        <div class="logo-inner">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
      </div>

      <h1>VÉRITAS</h1>
      <p class="subtitle">Autenticação Segura</p>
      <div class="divider">
        <span></span>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <span></span>
      </div>

      <form @submit.prevent="login">
        
        <div class="input-group" :class="{ 'active': emailFocused || email, 'error': errors.email }">
          <label>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            E-mail
          </label>
          <input 
            type="email" 
            v-model="email" 
            required 
            @focus="emailFocused = true"
            @blur="emailFocused = false"
            placeholder="seu@email.com"
            :disabled="isLoading"
          />
          <span class="input-line"></span>
          <span class="error-msg" v-if="errors.email">{{ errors.email }}</span>
        </div>

        <div class="input-group" :class="{ 'active': passwordFocused || password, 'error': errors.password }">
          <label>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            Senha
          </label>
          <div class="password-wrapper">
            <input 
              :type="showPassword ? 'text' : 'password'" 
              v-model="password" 
              required 
              @focus="passwordFocused = true"
              @blur="passwordFocused = false"
              placeholder="••••••••"
              :disabled="isLoading"
            />
            <button type="button" class="toggle-password" @click="showPassword = !showPassword">
              <svg v-if="!showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            </button>
          </div>
          <span class="input-line"></span>
          <span class="error-msg" v-if="errors.password">{{ errors.password }}</span>
        </div>

        <div class="options-row">
          <label class="remember-me">
            <input type="checkbox" v-model="rememberMe" />
            <span class="checkmark"></span>
            <span class="remember-text">Lembrar-me</span>
          </label>
          <router-link to="/recuperar-senha" class="forgot-link">Esqueceu a senha?</router-link>
        </div>

        <button type="submit" class="btn-login" :disabled="isLoading">
          <span class="btn-text" v-if="!isLoading">Entrar</span>
          <span class="btn-loader" v-else>
            <svg viewBox="0 0 50 50">
              <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="4"/>
            </svg>
          </span>
          <div class="btn-shine"></div>
        </button>

      </form>

      <div class="social-divider">
        <span>ou continue com</span>
      </div>

      <div class="social-buttons">
        <button type="button" class="social-btn google">
          <svg viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
        </button>
        <button type="button" class="social-btn github">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </button>
      </div>

      <p class="footer-text">
        Novo por aqui?
        <router-link to="/cadastro">Criar conta</router-link>
      </p>

    </div>
    
    <!-- Toast notification -->
    <transition name="toast">
      <div v-if="toast.show" class="toast" :class="toast.type">
        <svg v-if="toast.type === 'error'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="15" y1="9" x2="9" y2="15"/>
          <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <span>{{ toast.message }}</span>
      </div>
    </transition>
  </div>
</template>

<script>
import axios from "axios"
import { authStore } from "../store/auth"

export default {
  data() {
    return {
      email: "",
      password: "",
      showPassword: false,
      rememberMe: false,
      isLoading: false,
      shakeError: false,
      emailFocused: false,
      passwordFocused: false,
      errors: {},
      toast: {
        show: false,
        message: "",
        type: "error"
      }
    }
  },

  methods: {
    getParticleStyle(n) {
      const size = Math.random() * 3 + 1
      const left = Math.random() * 100
      const delay = Math.random() * 20
      const duration = Math.random() * 20 + 10
      return {
        width: `${size}px`,
        height: `${size}px`,
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      }
    },

    showToast(message, type = "error") {
      this.toast = { show: true, message, type }
      setTimeout(() => {
        this.toast.show = false
      }, 4000)
    },

    validate() {
      this.errors = {}
      let valid = true
      
      if (!this.email) {
        this.errors.email = "E-mail é obrigatório"
        valid = false
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
        this.errors.email = "E-mail inválido"
        valid = false
      }
      
      if (!this.password) {
        this.errors.password = "Senha é obrigatória"
        valid = false
      } else if (this.password.length < 6) {
        this.errors.password = "Mínimo 6 caracteres"
        valid = false
      }
      
      return valid
    },

    async login() {
      if (!this.validate()) {
        this.shakeError = true
        setTimeout(() => this.shakeError = false, 500)
        return
      }

      this.isLoading = true

      try {
        const response = await axios.post("http://localhost:3000/auth/login", {
          email: this.email,
          senha: this.password
        })

        const { token, user } = response.data

        authStore.setUser(user, token)
        
        if (this.rememberMe) {
          localStorage.setItem('remember_email', this.email)
        }

        this.showToast("Login realizado com sucesso!", "success")

        setTimeout(() => {
          if (user.role === "admin") {
            this.$router.push("/painel")
          } else {
            this.$router.push("/")
          }
        }, 800)

      } catch (error) {
        this.isLoading = false
        this.shakeError = true
        setTimeout(() => this.shakeError = false, 500)

        // 🔥 MOSTRA O ERRO REAL DO BACKEND NO CONSOLE
        console.log("ERRO BACKEND:", error.response?.data)

        // 🔥 MOSTRA MENSAGEM CORRETA
        const msg = error.response?.data?.error || "Erro no login"
        this.showToast(msg, "error")
      }
    }
  },

  mounted() {
    const remembered = localStorage.getItem('remember_email')
    if (remembered) {
      this.email = remembered
      this.rememberMe = true
    }
  }
}
</script>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.login-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACoCAMAAABt9SM9AAAAA1BMVEUAAACnej3aAAAAR0lEQVR4nO3BAQEAAACCIP+vbkhAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO8GxYgAAb0jQ/cAAAAASUVORK5CYII=")
    no-repeat center center;
  background-size: cover;
  font-family: 'Montserrat', sans-serif;
  overflow: hidden;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(20, 10, 5, 0.85) 100%);
}

/* Luz ambiente pulsante */
.ambient-light {
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse 8s ease-in-out infinite;
  pointer-events: none;
}

@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.8; }
}

/* Partículas flutuantes */
.particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.particle {
  position: absolute;
  background: rgba(212, 175, 55, 0.3);
  border-radius: 50%;
  animation: float linear infinite;
  opacity: 0;
}

@keyframes float {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(-100px) rotate(720deg);
    opacity: 0;
  }
}

/* Card principal */
.login-card {
  position: relative;
  background: rgba(15, 15, 15, 0.92);
  padding: 50px 45px;
  width: 420px;
  border-radius: 20px;
  text-align: center;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.8),
    0 0 0 1px rgba(212, 175, 55, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  color: #fff;
  border: 1px solid rgba(212, 175, 55, 0.15);
  animation: cardEnter 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(30px);
}

@keyframes cardEnter {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Animação de erro (shake) */
.shake {
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

/* Logo animado */
.logo-container {
  position: relative;
  width: 70px;
  height: 70px;
  margin: 0 auto 25px;
}

.logo-ring {
  position: absolute;
  inset: 0;
  border: 2px solid rgba(212, 175, 55, 0.3);
  border-radius: 50%;
  animation: ringPulse 3s ease-in-out infinite;
}

.logo-ring::before {
  content: '';
  position: absolute;
  inset: -5px;
  border: 1px solid rgba(212, 175, 55, 0.1);
  border-radius: 50%;
  animation: ringPulse 3s ease-in-out infinite 0.5s;
}

@keyframes ringPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.7; }
}

.logo-inner {
  position: absolute;
  inset: 8px;
  background: linear-gradient(135deg, #d4af37 0%, #b8941f 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(212, 175, 55, 0.3);
}

.logo-inner svg {
  width: 28px;
  height: 28px;
  color: #111;
}

/* Tipografia */
.login-card h1 {
  font-size: 28px;
  letter-spacing: 6px;
  font-weight: 800;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #fff 0%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 12px;
  letter-spacing: 3px;
  margin-bottom: 10px;
  color: #888;
  text-transform: uppercase;
  font-weight: 500;
}

.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  opacity: 0.6;
}

.divider span {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.4), transparent);
}

.divider svg {
  width: 12px;
  height: 12px;
  color: #d4af37;
  opacity: 0.8;
}

/* Inputs */
.input-group {
  text-align: left;
  margin-bottom: 24px;
  position: relative;
  transition: all 0.3s ease;
}

.input-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #666;
  margin-bottom: 10px;
  transition: color 0.3s ease;
  font-weight: 600;
}

.input-group label svg {
  width: 14px;
  height: 14px;
  opacity: 0.7;
}

.input-group input {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  color: #fff;
  border-radius: 10px;
  font-size: 14px;
  font-family: 'Montserrat', sans-serif;
  transition: all 0.3s ease;
  outline: none;
}

.input-group input::placeholder {
  color: #444;
}

.input-group input:focus {
  border-color: rgba(212, 175, 55, 0.4);
  background: rgba(255, 255, 255, 0.05);
  box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.05);
}

.input-group.active label {
  color: #d4af37;
}

.input-group.active label svg {
  opacity: 1;
  color: #d4af37;
}

/* Linha animada no input */
.input-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #d4af37, transparent);
  transition: all 0.4s ease;
  transform: translateX(-50%);
}

.input-group.active .input-line {
  width: 100%;
}

/* Estado de erro */
.input-group.error input {
  border-color: rgba(231, 76, 60, 0.5);
  background: rgba(231, 76, 60, 0.05);
}

.input-group.error .input-line {
  background: linear-gradient(90deg, transparent, #e74c3c, transparent);
  width: 100%;
}

.error-msg {
  display: block;
  font-size: 11px;
  color: #e74c3c;
  margin-top: 6px;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Wrapper de senha */
.password-wrapper {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 4px;
  transition: color 0.3s;
}

.toggle-password:hover {
  color: #d4af37;
}

.toggle-password svg {
  width: 18px;
  height: 18px;
}

/* Opções */
.options-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  font-size: 12px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #888;
  transition: color 0.3s;
}

.remember-me:hover {
  color: #aaa;
}

.remember-me input {
  display: none;
}

.checkmark {
  width: 16px;
  height: 16px;
  border: 2px solid #444;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.remember-me input:checked + .checkmark {
  background: #d4af37;
  border-color: #d4af37;
}

.checkmark::after {
  content: '';
  width: 4px;
  height: 8px;
  border: solid #111;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translate(-1px, -1px);
  opacity: 0;
  transition: opacity 0.2s;
}

.remember-me input:checked + .checkmark::after {
  opacity: 1;
}

.forgot-link {
  color: #d4af37;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
  position: relative;
}

.forgot-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: #d4af37;
  transition: width 0.3s;
}

.forgot-link:hover::after {
  width: 100%;
}

/* Botão de login */
.btn-login {
  position: relative;
  width: 100%;
  padding: 16px;
  margin-top: 5px;
  background: linear-gradient(135deg, #d4af37 0%, #c5a028 100%);
  border: none;
  border-radius: 10px;
  color: #111;
  font-weight: 700;
  letter-spacing: 2px;
  font-size: 13px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  font-family: 'Montserrat', sans-serif;
  box-shadow: 0 4px 20px rgba(212, 175, 55, 0.3);
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(212, 175, 55, 0.4);
}

.btn-login:active:not(:disabled) {
  transform: translateY(0);
}

.btn-login:disabled {
  opacity: 0.8;
  cursor: not-allowed;
}

.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.7s;
}

.btn-login:hover .btn-shine {
  left: 100%;
}

/* Loader */
.btn-loader {
  display: inline-block;
}

.btn-loader svg {
  width: 24px;
  height: 24px;
  animation: rotate 1s linear infinite;
}

.btn-loader circle {
  stroke-dasharray: 80;
  stroke-dashoffset: 60;
  stroke-linecap: round;
}

@keyframes rotate {
  to { transform: rotate(360deg); }
}

/* Social login */
.social-divider {
  position: relative;
  margin: 28px 0 20px;
  text-align: center;
}

.social-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
}

.social-divider span {
  position: relative;
  background: rgba(15, 15, 15, 0.92);
  padding: 0 15px;
  color: #666;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.social-buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 25px;
}

.social-btn {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.social-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-2px);
  border-color: rgba(212, 175, 55, 0.3);
}

.social-btn svg {
  width: 20px;
  height: 20px;
}

/* Footer */
.footer-text {
  margin-top: 5px;
  font-size: 13px;
  color: #666;
}

.footer-text a {
  color: #d4af37;
  text-decoration: none;
  font-weight: 700;
  transition: all 0.3s;
  position: relative;
}

.footer-text a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: #d4af37;
  transition: width 0.3s;
}

.footer-text a:hover::after {
  width: 100%;
}

/* Toast notification */
.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%) translateY(0);
  background: rgba(20, 20, 20, 0.95);
  border: 1px solid rgba(212, 175, 55, 0.3);
  padding: 14px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  z-index: 1000;
}

.toast.error {
  border-color: rgba(231, 76, 60, 0.4);
}

.toast.success {
  border-color: rgba(46, 204, 113, 0.4);
}

.toast svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.toast.error svg {
  color: #e74c3c;
}

.toast.success svg {
  color: #2ecc71;
}

/* Transições */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

/* Responsivo */
@media (max-width: 480px) {
  .login-card {
    width: 90%;
    padding: 40px 25px;
    margin: 20px;
  }
  
  .login-card h1 {
    font-size: 24px;
  }
}
</style>