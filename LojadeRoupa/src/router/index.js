import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Masculino from '../views/Masculino.vue'
import Login from '../views/Login.vue'
import Cadastro from '../views/Cadastro.vue'
import Carrinho from '../views/Carrinho.vue'
import Perfil from '../views/Perfil.vue'
import Colecao from '../views/Colecao.vue'
import Sobre from "../views/Sobre.vue"
import vipinfo from "../views/vip-Info.vue"
import checkout from "../views/Checkout.vue"
import pedidos from "../views/Pedidos.vue"
import ProdutoDetalhe from "../views/ProdutoDetalhe.vue"

// ADM
import PainelAdmin from "../ADM/PainelAdmin.vue"
import LoginAdmin from "../ADM/LoginAdmin.vue"

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/masculino', name: 'Masculino', component: Masculino },
  { path: '/login', name: 'Login', component: Login },
  { path: '/cadastro', name: 'Cadastro', component: Cadastro },
  { path: '/carrinho', name: 'Carrinho', component: Carrinho },
  { path: "/perfil", component: Perfil },
  { path: "/colecao", name: "Colecao", component: Colecao },
  { path: "/sobre", name: "Sobre", component: Sobre },
  { path: '/vip-info', name: 'vip-info', component: vipinfo },
  { path: '/checkout', name: 'Checkout', component: checkout },
  { path: '/pedidos', name: 'Pedidos', component: pedidos },
  { path: '/produto/:id', name: 'ProdutoDetalhe', component: ProdutoDetalhe },

  // ADM
  { path: "/admin-login", name: "LoginAdmin", component: LoginAdmin },
  {
    path: "/painel",
    name: "PainelAdmin",
    component: PainelAdmin,
    meta: { requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return {
      top: 0,
      behavior: "smooth"
    }
  }
})

// Guard de navegação para proteger o painel
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAdmin) {
    const token = localStorage.getItem('token')
    if (!token) {
      next('/admin-login')
      return
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      if (payload.role !== 'admin') {
        next('/login')
        return
      }
    } catch {
      next('/admin-login')
      return
    }
  }
  next()
})

export default router
