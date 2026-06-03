import { reactive } from "vue"

// Estado global reativo de autenticação
// Compartilhado entre Navbar, Login e qualquer outro componente
export const authStore = reactive({
  user: null,

  // Carrega o user do localStorage (chamados na inicialização)
  init() {
    try {
      const raw = localStorage.getItem("user")
      this.user = raw ? JSON.parse(raw) : null
    } catch {
      localStorage.removeItem("user")
      this.user = null
    }
  },

  // Chamado após login bem-sucedido
  setUser(user, token) {
    localStorage.setItem("token", token)
    localStorage.setItem("user", JSON.stringify(user))
    this.user = user
  },

  // Chamado no logout
  logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    this.user = null
  }
})

// Inicializa ao importar o módulo
authStore.init()
