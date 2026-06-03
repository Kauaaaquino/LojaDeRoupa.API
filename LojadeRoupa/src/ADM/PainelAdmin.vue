<template>
  <div class="admin-wrap">

    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-brand">
        <span class="brand-logo">V</span>
        <div>
          <p class="brand-name">VÉRITAS</p>
          <p class="brand-sub">Painel Admin</p>
        </div>
      </div>

      <nav class="sidebar-nav">
        <button
          :class="['nav-item', { active: abaAtiva === 'dashboard' }]"
          @click="abaAtiva = 'dashboard'"
        >
          <span class="nav-icon"><i class="bi bi-grid-1x2-fill"></i></span> Dashboard
        </button>
        <button
          :class="['nav-item', { active: abaAtiva === 'produtos' }]"
          @click="abaAtiva = 'produtos'; carregarProdutos()"
        >
          <span class="nav-icon"><i class="bi bi-box-seam-fill"></i></span> Produtos
        </button>
        <button
          :class="['nav-item', { active: abaAtiva === 'usuarios' }]"
          @click="abaAtiva = 'usuarios'; carregarUsuarios()"
        >
          <span class="nav-icon"><i class="bi bi-people-fill"></i></span> Usuários
        </button>
        <button
          :class="['nav-item', { active: abaAtiva === 'compras' }]"
          @click="abaAtiva = 'compras'; carregarCompras()"
        >
          <span class="nav-icon"><i class="bi bi-receipt-cutoff"></i></span> Pedidos
        </button>
      </nav>

      <button class="sidebar-logout" @click="sair">
        <i class="bi bi-box-arrow-left"></i> Sair da Conta
      </button>
    </aside>

    <!-- Main content -->
    <main class="main-content">

      <!-- Header -->
      <header class="top-bar">
        <h1 class="page-title">
          <span v-if="abaAtiva === 'dashboard'">Visão Geral</span>
          <span v-if="abaAtiva === 'produtos'">Gerenciar Produtos</span>
          <span v-if="abaAtiva === 'usuarios'">Gerenciar Usuários</span>
          <span v-if="abaAtiva === 'compras'">Controle de Pedidos</span>
        </h1>
        <div class="top-bar-right">
          <span class="admin-badge">● Sistema Online</span>
        </div>
      </header>

      <!-- Toast Notification -->
      <transition name="toast">
        <div v-if="toast.visivel" :class="['toast', toast.tipo]">
          <i v-if="toast.tipo === 'sucesso'" class="bi bi-check-circle-fill"></i>
          <i v-else class="bi bi-exclamation-triangle-fill"></i>
          {{ toast.mensagem }}
        </div>
      </transition>

      <!-- ==================== DASHBOARD ==================== -->
      <section v-if="abaAtiva === 'dashboard'" class="section-dashboard">
        <div class="stats-grid">
          <div class="stat-card" @click="abaAtiva = 'produtos'; carregarProdutos()">
            <div class="stat-header">
              <p class="stat-label">Produtos Cadastrados</p>
              <span class="stat-icon"><i class="bi bi-box-seam"></i></span>
            </div>
            <p class="stat-number">{{ totalProdutos }}</p>
            <p class="stat-hint">Gerenciar catálogo →</p>
          </div>
          
          <div class="stat-card" @click="abaAtiva = 'usuarios'; carregarUsuarios()">
            <div class="stat-header">
              <p class="stat-label">Usuários Registrados</p>
              <span class="stat-icon"><i class="bi bi-people"></i></span>
            </div>
            <p class="stat-number">{{ totalUsuarios }}</p>
            <p class="stat-hint">Visualizar clientes →</p>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <p class="stat-label">Administradores</p>
              <span class="stat-icon"><i class="bi bi-shield-lock"></i></span>
            </div>
            <p class="stat-number">{{ totalAdmins }}</p>
            <p class="stat-hint text-gold">Acesso total ao painel</p>
          </div>
        </div>

        <div class="dashboard-hint">
          <i class="bi bi-info-circle text-gold"></i>
          <p>Seja bem-vindo ao painel corporativo VÉRITAS. Use o menu de navegação lateral para gerenciar as operações do e-commerce.</p>
        </div>
      </section>

      <!-- ==================== PRODUTOS ==================== -->
      <section v-if="abaAtiva === 'produtos'" class="section-content">
        <!-- Formulário Adicionar / Editar -->
        <div class="form-card">
          <h2 class="form-title">{{ editandoProduto ? '✎ Editar Produto' : '+ Cadastrar Novo Produto' }}</h2>

          <div class="form-grid">
            <div class="input-group">
              <label>Nome do Produto</label>
              <input v-model="formProduto.nome" placeholder="Ex: Camiseta KLK Premium" />
            </div>
            <div class="input-group">
              <label>Preço de Venda (R$)</label>
              <input v-model="formProduto.preco" type="number" step="0.01" placeholder="0,00" />
            </div>
            <div class="input-group">
              <label>Categoria Genuína</label>
              <select v-model="formProduto.categoria">
                <option value="">Selecione uma grife...</option>
                <option value="prada">Prada</option>
                <option value="klk">KLK</option>
                <option value="louis Vuitton">Louis Vuitton</option>
                <option value="gucci">Gucci</option>
              </select>
            </div>
            <div class="input-group">
              <label>URL da Imagem Ilustrativa</label>
              <input v-model="formProduto.imagem" placeholder="https://enderecodaimagem.com/foto.jpg" />
            </div>
            <div class="input-group full-width">
              <label>Descrição Detalhada do Item</label>
              <textarea v-model="formProduto.descricao" rows="3" placeholder="Fios, acabamento, detalhes de caimento..."></textarea>
            </div>
          </div>

          <div class="form-actions">
            <button class="btn-primary" @click="salvarProduto" :disabled="carregando">
              <span v-if="carregando"><span class="spinner"></span> Gravando...</span>
              <span v-else>{{ editandoProduto ? 'Salvar Alterações' : 'Publicar Produto' }}</span>
            </button>
            <button v-if="editandoProduto" class="btn-secondary" @click="cancelarEdicaoProduto">
              Cancelar
            </button>
          </div>
        </div>

        <!-- Lista de Produtos -->
        <div class="list-card">
          <div class="list-header">
            <h2 class="form-title">Catálogo Ativo <span class="badge">{{ produtos.length }}</span></h2>
            <div class="search-wrapper">
              <i class="bi bi-search search-icon"></i>
              <input class="search-input" v-model="buscaProduto" placeholder="Buscar produto..." />
            </div>
          </div>

          <div v-if="carregandoProdutos" class="loading-state">
            <div class="spinner"></div> Buscando catálogo no servidor...
          </div>

          <div v-else-if="produtosFiltrados.length === 0" class="empty-state">
            <i class="bi bi-box-open font-large"></i>
            <p>Nenhum item corresponde aos critérios de busca.</p>
          </div>

          <div v-else class="product-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th width="80">Preview</th>
                  <th>Nome do Item</th>
                  <th>Grife / Marca</th>
                  <th>Preço Unitário</th>
                  <th width="180" style="text-align: right;">Ações de Controle</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="produto in produtosFiltrados" :key="produto._id">
                  <td>
                    <img
                      :src="produto.imagem || '/img/placeholder1.png'"
                      class="table-img"
                      @error="e => e.target.src='/img/placeholder1.png'"
                    />
                  </td>
                  <td class="td-name">{{ produto.nome }}</td>
                  <td><span class="tag-brand">{{ produto.categoria || '—' }}</span></td>
                  <td class="td-price">R$ {{ Number(produto.preco).toFixed(2) }}</td>
                  <td style="text-align: right;">
                    <div class="td-actions">
                      <button class="btn-edit" @click="iniciarEdicaoProduto(produto)"><i class="bi bi-pencil"></i> Editar</button>
                      <button class="btn-delete" @click="confirmarExclusao('produto', produto._id, produto.nome)"><i class="bi bi-trash3"></i> Excluir</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ==================== USUÁRIOS ==================== -->
      <section v-if="abaAtiva === 'usuarios'" class="section-content">
        <div class="list-card">
          <div class="list-header">
            <h2 class="form-title">Base de Clientes <span class="badge">{{ usuarios.length }}</span></h2>
            <div class="search-wrapper">
              <i class="bi bi-search search-icon"></i>
              <input class="search-input" v-model="buscaUsuario" placeholder="Nome, e-mail ou documento..." />
            </div>
          </div>

          <div v-if="carregandoUsuarios" class="loading-state">
            <div class="spinner"></div> Carregando lista de usuários...
          </div>

          <div v-else-if="usuariosFiltrados.length === 0" class="empty-state">
            <i class="bi bi-person-x font-large"></i>
            <p>Nenhum usuário localizado.</p>
          </div>

          <div v-else class="product-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th width="60">Perfil</th>
                  <th>Nome Completo</th>
                  <th>E-mail de Cadastro</th>
                  <th>Nível de Permissão</th>
                  <th>CPF</th>
                  <th width="200" style="text-align: right;">Ações de Acesso</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="usuario in usuariosFiltrados" :key="usuario._id">
                  <td>
                    <div class="avatar-circle">
                      {{ (usuario.nome || 'U')[0].toUpperCase() }}
                    </div>
                  </td>
                  <td class="td-name">{{ usuario.nome || '—' }}</td>
                  <td class="td-email">{{ usuario.email }}</td>
                  <td>
                    <span :class="['role-badge', usuario.role === 'admin' ? 'role-admin' : 'role-user']">
                      {{ usuario.role === 'admin' ? 'Administrador' : 'Cliente' }}
                    </span>
                  </td>
                  <td class="td-cpf">{{ usuario.cpf || '—' }}</td>
                  <td style="text-align: right;">
                    <div class="td-actions">
                      <button
                        class="btn-edit"
                        @click="alternarRole(usuario)"
                        :title="usuario.role === 'admin' ? 'Rebaixar para user' : 'Promover a admin'"
                      >
                        <i :class="usuario.role === 'admin' ? 'bi bi-shield-down' : 'bi bi-shield-up'"></i>
                        {{ usuario.role === 'admin' ? 'Destituir' : 'Promover' }}
                      </button>
                      <button class="btn-delete" @click="confirmarExclusao('usuario', usuario._id, usuario.email)"><i class="bi bi-trash3"></i> Banir</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ==================== PEDIDOS (COMPRAS) ==================== -->
      <section v-if="abaAtiva === 'compras'" class="section-content">
        <div class="list-card">
          <div class="list-header">
            <h2 class="form-title">Registro de Pedidos Ocorridos</h2>
          </div>

          <div v-if="carregandoCompras" class="loading-state">
            <div class="spinner"></div> Atualizando fluxo financeiro...
          </div>

          <div v-else-if="compras.length === 0" class="empty-state">
            <i class="bi bi-currency-dollar font-large"></i>
            <p>Nenhuma transação efetuada até o momento.</p>
          </div>

          <div v-else class="product-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>E-mail de Contato</th>
                  <th>Faturamento Total</th>
                  <th>Data e Hora</th>
                  <th>Status Atual</th>
                  <th style="text-align: center; width: 320px;">Atualizar Fluxo logístico</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="c in compras" :key="c._id">
                  <td class="td-name">{{ c.cliente }}</td>
                  <td class="td-email">{{ c.email }}</td>
                  <td class="td-price-bold">R$ {{ Number(c.total).toFixed(2) }}</td>
                  <td class="text-muted">{{ new Date(c.createdAt).toLocaleString() }}</td>
                  <td>
                    <span :class="['order-tag', c.status]">
                      {{ c.status === 'pendente' ? 'Aguardando' : c.status === 'caminho' ? 'Em Rota' : 'Entregue' }}
                    </span>
                  </td>
                  <td>
                    <div class="acoes-status">
                      <button 
                        class="btn-status pendente"
                        @click="alterarStatus(c, 'pendente')"
                        :class="{ ativo: c.status === 'pendente' }"
                      >
                        <i class="bi bi-hourglass-split"></i> Pendente
                      </button>
                      <button 
                        class="btn-status caminho"
                        @click="alterarStatus(c, 'caminho')"
                        :class="{ ativo: c.status === 'caminho' }"
                      >
                        <i class="bi bi-truck"></i> Enviado
                      </button>
                      <button 
                        class="btn-status finalizado"
                        @click="alterarStatus(c, 'finalizado')"
                        :class="{ ativo: c.status === 'finalizado' }"
                      >
                        <i class="bi bi-check2-all"></i> Entregue
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </main>

    <!-- Modal de Confirmação Crítica -->
    <div v-if="modal.visivel" class="modal-overlay" @click.self="modal.visivel = false">
      <div class="modal-box">
        <div class="modal-icon-warn">
          <i class="bi bi-exclamation-octagon-fill"></i>
        </div>
        <h3 class="modal-title">Confirmar Operação</h3>
        <p class="modal-text">Você está prestes a remover permanentemente do banco de dados o registro: <strong>{{ modal.nome }}</strong>. Deseja prosseguir?</p>
        <div class="modal-actions">
          <button class="btn-confirm-critical" @click="executarExclusao">Sim, Excluir</button>
          <button class="btn-secondary" @click="modal.visivel = false">Desistir</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
// Mantido o seu script exatamente igual para não quebrar a lógica de funcionamento reativo do seu Vue.js.
const API = 'http://localhost:3000/api'

export default {
  data() {
    return {
      abaAtiva: 'dashboard',
      compras: [],
      carregandoCompras: false,
      totalProdutos: 0,
      totalUsuarios: 0,
      totalAdmins: 0,
      produtos: [],
      buscaProduto: '',
      carregandoProdutos: false,
      editandoProduto: false,
      produtoEditandoId: null,
      formProduto: { nome: '', preco: '', categoria: '',marca: '', imagem: '', descricao: '' },
      usuarios: [],
      buscaUsuario: '',
      carregandoUsuarios: false,
      carregando: false,
      toast: { visivel: false, mensagem: '', tipo: 'sucesso' },
      modal: { visivel: false, nome: '', tipo: '', id: null },
    }
  },
  computed: {
    produtosFiltrados() {
      if (!this.produtos) return []
      return this.produtos.filter(p => p.nome?.toLowerCase().includes(this.buscaProduto.toLowerCase()))
    },
    usuariosFiltrados() {
      if (!this.usuarios) return []
      return this.usuarios.filter(u => 
        (u.nome?.toLowerCase().includes(this.buscaUsuario.toLowerCase()) ||
         u.email?.toLowerCase().includes(this.buscaUsuario.toLowerCase()))
      )
    }
  },
  mounted() {
    this.verificarAuth()
    this.carregarDashboard()
  },
  methods: {
    async carregarCompras() {
      this.carregandoCompras = true
      try {
        const res = await fetch(`${API}/compras`, { headers: this.headers() })
        if (this.handle401(res)) return
        if (!res.ok) throw new Error()
        this.compras = await res.json()
      } catch {
        this.mostrarToast('Erro ao carregar compras', 'erro')
      } finally {
        this.carregandoCompras = false
      }
    },
    token() { return localStorage.getItem('token') },
    headers() {
      return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token()}`
      }
    },
    handle401(res) {
      if (res.status === 401) { this.sair(); return true; }
      return false
    },
    verificarAuth() {
      const token = this.token()
      if (!token) { this.$router.push('/login'); return; }
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        if (payload.exp * 1000 < Date.now()) { this.sair(); return; }
        if (payload.role !== 'admin') { alert('Acesso negado'); this.$router.push('/'); }
      } catch { this.sair() }
    },
    sair() {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      this.$router.push('/login')
    },
    mostrarToast(mensagem, tipo = 'sucesso') {
      this.toast = { visivel: true, mensagem, tipo }
      setTimeout(() => this.toast.visivel = false, 3000)
    },
    async carregarDashboard() {
      try {
        const [rProd, rUser] = await Promise.all([
          fetch(`${API}/produtos`, { headers: this.headers() }),
          fetch(`${API}/usuarios`, { headers: this.headers() })
        ])
        if (!this.handle401(rProd) && rProd.ok) {
          const prods = await rProd.json()
          this.totalProdutos = prods.length
        }
        if (!this.handle401(rUser) && rUser.ok) {
          const users = await rUser.json()
          this.totalUsuarios = users.length
          this.totalAdmins = users.filter(u => u.role === 'admin').length
        }
      } catch { this.mostrarToast('Erro ao carregar dashboard', 'erro') }
    },
    async carregarProdutos() {
      this.carregandoProdutos = true
      try {
        const res = await fetch(`${API}/produtos`, { headers: this.headers() })
        if (this.handle401(res)) return
        if (!res.ok) throw new Error()
        this.produtos = await res.json()
        this.totalProdutos = this.produtos.length
      } catch { this.mostrarToast('Erro ao carregar produtos', 'erro') }
      finally { this.carregandoProdutos = false }
    },
    async salvarProduto() {
      if (!this.formProduto.nome || !this.formProduto.preco) {
        this.mostrarToast('Preencha nome e preço', 'erro')
        return
      }
      this.carregando = true
      try {
        const url = this.editandoProduto ? `${API}/produtos/${this.produtoEditandoId}` : `${API}/produtos`
        const method = this.editandoProduto ? 'PUT' : 'POST'
        const res = await fetch(url, { method, headers: this.headers(), body: JSON.stringify(this.formProduto) })
        if (this.handle401(res)) return
        if (!res.ok) throw new Error()
        this.mostrarToast('Salvo com sucesso')
        this.cancelarEdicaoProduto()
        await this.carregarProdutos()
      } catch { this.mostrarToast('Erro ao salvar', 'erro') }
      finally { this.carregando = false }
    },
    confirmarExclusao(tipo, id, nome) {
      this.modal = { visivel: true, tipo, id, nome }
    },
    iniciarEdicaoProduto(produto) {
      this.editandoProduto = true
      this.produtoEditandoId = produto._id
      this.formProduto = { ...produto }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    cancelarEdicaoProduto() {
      this.editandoProduto = false
      this.produtoEditandoId = null
      this.formProduto = { nome: '', preco: '', categoria: '', imagem: '', descricao: '' }
    },
    async carregarUsuarios() {
      this.carregandoUsuarios = true
      try {
        const res = await fetch(`${API}/usuarios`, { headers: this.headers() })
        if (this.handle401(res)) return
        if (!res.ok) throw new Error()
        this.usuarios = await res.json()
        this.totalUsuarios = this.usuarios.length
        this.totalAdmins = this.usuarios.filter(u => u.role === 'admin').length
      } catch { this.mostrarToast('Erro ao carregar usuários', 'erro') }
      finally { this.carregandoUsuarios = false }
    },
    async alternarRole(usuario) {
      const novaRole = usuario.role === 'admin' ? 'user' : 'admin'
      try {
        const res = await fetch(`${API}/usuarios/${usuario._id}`, {
          method: 'PUT',
          headers: this.headers(),
          body: JSON.stringify({ role: novaRole })
        })
        if (this.handle401(res)) return
        if (!res.ok) throw new Error()
        usuario.role = novaRole
        this.mostrarToast('Regra de acesso modificada')
      } catch { this.mostrarToast('Erro ao alterar privilégios', 'erro') }
    },
    async executarExclusao() {
      const { tipo, id } = this.modal
      this.modal.visivel = false
      try {
        const endpoint = tipo === 'produto' ? 'produtos' : 'usuarios'
        const res = await fetch(`${API}/${endpoint}/${id}`, { method: 'DELETE', headers: this.headers() })
        if (this.handle401(res)) return
        if (!res.ok) throw new Error()
        this.mostrarToast('Registro removido do sistema')
        if (tipo === 'produto') { await this.carregarProdutos() } 
        else { await this.carregarUsuarios() }
      } catch { this.mostrarToast('Erro ao excluir', 'erro') }
    },
    async alterarStatus(compra, novoStatus) {
      try {
        const res = await fetch(`${API}/compras/${compra._id}/status`, {
          method: 'PUT',
          headers: this.headers(),
          body: JSON.stringify({ status: novoStatus })
        })
        if (this.handle401(res)) return
        if (!res.ok) throw new Error()
        compra.status = novoStatus
        this.mostrarToast('Status logístico modificado')
      } catch { this.mostrarToast('Erro ao atualizar status', 'erro') }
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap');

/* ---- Variaveis Globais de Design ---- */
:deep(*) {
  box-sizing: border-box;
}

/* ---- Layout Principal ---- */
.admin-wrap {
  display: flex;
  min-height: 100vh;
  background: #050505;
  font-family: 'Montserrat', sans-serif;
  color: #e5dec9;
}

/* ---- Sidebar Corporativa ---- */
.sidebar {
  width: 260px;
  min-height: 100vh;
  background: #0b0b0b;
  border-right: 1px solid rgba(212, 175, 55, 0.12);
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  z-index: 20;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 32px 24px;
  border-bottom: 1px solid rgba(212, 175, 55, 0.08);
}

.brand-logo {
  width: 42px;
  height: 42px;
  border: 1px solid #d4af37;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 24px;
  color: #d4af37;
  background: rgba(212, 175, 55, 0.03);
  letter-spacing: 0;
}

.brand-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 4px;
  color: #d4af37;
  line-height: 1;
}

.brand-sub {
  font-size: 9px;
  letter-spacing: 2px;
  color: #6e6e6e;
  margin-top: 5px;
  text-transform: uppercase;
  font-weight: 500;
}

.sidebar-nav {
  flex: 1;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 14px 18px;
  background: transparent;
  border: none;
  color: #8c8c8c;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  text-align: left;
}

.nav-item:hover {
  background: rgba(212, 175, 55, 0.05);
  color: #e5dec9;
}

.nav-item.active {
  background: rgba(212, 175, 55, 0.09);
  color: #d4af37;
  font-weight: 600;
  box-shadow: inset 3px 0 0 0 #d4af37;
}

.nav-icon {
  font-size: 15px;
}

.sidebar-logout {
  margin: 20px 16px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: #7c7c7c;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: 'Montserrat', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.sidebar-logout:hover {
  border-color: rgba(231, 76, 60, 0.4);
  color: #e74c3c;
  background: rgba(231, 76, 60, 0.05);
}

/* ---- Painel Principal ---- */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 48px;
  border-bottom: 1px solid rgba(212, 175, 55, 0.06);
  background: #050505;
  position: sticky;
  top: 0;
  z-index: 15;
  backdrop-filter: blur(8px);
}

.page-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 500;
  letter-spacing: 1px;
  color: #ffffff;
}

.admin-badge {
  font-size: 11px;
  letter-spacing: 1.5px;
  color: #d4af37;
  background: rgba(212, 175, 55, 0.07);
  padding: 6px 14px;
  border-radius: 2px;
  border: 1px solid rgba(212, 175, 55, 0.15);
  font-weight: 500;
  text-transform: uppercase;
}

/* ---- Toast Fluido ---- */
.toast {
  position: fixed;
  top: 32px;
  right: 32px;
  z-index: 150;
  padding: 16px 24px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.5px;
  box-shadow: 0 16px 40px rgba(0,0,0,0.8);
  display: flex;
  align-items: center;
  gap: 12px;
}
.toast.sucesso {
  background: #091a10;
  border: 1px solid #1e5a36;
  color: #52be80;
}
.toast.erro {
  background: #1c0d0d;
  border: 1px solid #641e1e;
  color: #ec7063;
}
.toast-enter-active, .toast-leave-active { transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(-20px); }

/* ---- Dashboard ---- */
.section-dashboard {
  padding: 48px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 40px;
}

.stat-card {
  background: #0b0b0b;
  border: 1px solid rgba(212, 175, 55, 0.08);
  padding: 32px 28px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.stat-card:hover {
  border-color: rgba(212, 175, 55, 0.3);
  background: #101010;
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.4);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.stat-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #707070;
  font-weight: 500;
}

.stat-icon {
  font-size: 18px;
  color: rgba(212, 175, 55, 0.4);
}

.stat-number {
  font-family: 'Cormorant Garamond', serif;
  font-size: 54px;
  font-weight: 400;
  color: #d4af37;
  line-height: 1;
  margin-bottom: 12px;
}

.stat-hint {
  font-size: 11px;
  color: #4a4a4a;
  letter-spacing: 1px;
}
.stat-card:hover .stat-hint {
  color: #d4af37;
}

.dashboard-hint {
  background: #0b0b0b;
  border: 1px solid rgba(255,255,255,0.03);
  padding: 24px;
  color: #808080;
  font-size: 13px;
  line-height: 1.6;
  display: flex;
  align-items: center;
  gap: 16px;
}

/* ---- Containers Gerais ---- */
.section-content {
  padding: 32px 48px;
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.form-card, .list-card {
  background: #0b0b0b;
  border: 1px solid rgba(212, 175, 55, 0.06);
  padding: 36px;
}

.form-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px;
  font-weight: 500;
  color: #ffffff;
  letter-spacing: 1px;
  margin-bottom: 28px;
}

/* ---- Formularios Limpos ---- */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.full-width { grid-column: 1 / -1; }

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-group label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #8c8c8c;
  font-weight: 500;
}

.input-group input,
.input-group select,
.input-group textarea {
  background: #050505;
  border: 1px solid #1a1a1a;
  color: #e5dec9;
  padding: 13px 16px;
  border-radius: 0px;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  transition: all 0.2s ease;
  resize: none;
}

.input-group input:focus,
.input-group select:focus,
.input-group textarea:focus {
  outline: none;
  border-color: #d4af37;
  background: #080808;
}

.input-group select option {
  background: #0b0b0b;
}

.form-actions {
  display: flex;
  gap: 16px;
  margin-top: 28px;
}

/* ---- Botoes Profissionais ---- */
.btn-primary {
  padding: 14px 32px;
  background: #d4af37;
  color: #050505;
  border: none;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary:hover { 
  background: #eed37a; 
  box-shadow: 0 4px 15px rgba(212,175,55,0.2);
}
.btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }

.btn-secondary {
  padding: 14px 28px;
  background: transparent;
  color: #a6a6a6;
  border: 1px solid #1e1e1e;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary:hover { border-color: #707070; color: #ffffff; }

.btn-edit {
  padding: 7px 14px;
  background: transparent;
  color: #d4af37;
  border: 1px solid rgba(212,175,55,0.25);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-edit:hover { background: rgba(212,175,55,0.06); border-color: #d4af37; }

.btn-delete {
  padding: 7px 14px;
  background: transparent;
  color: #ec7063;
  border: 1px solid rgba(236,112,99,0.2);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-delete:hover { background: rgba(236,112,99,0.05); border-color: #ec7063; }

/* ---- Barra de busca integrada ---- */
.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  border-bottom: 1px solid rgba(255,255,255,0.03);
  padding-bottom: 16px;
  gap: 16px;
}

.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 14px;
  color: #4a4a4a;
  font-size: 13px;
}

.search-input {
  background: #050505;
  border: 1px solid #1a1a1a;
  color: #e5dec9;
  padding: 10px 16px 10px 38px;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  width: 260px;
  transition: all 0.2s ease;
}
.search-input:focus { outline: none; border-color: #d4af37; width: 300px; }

.badge {
  background: rgba(212,175,55,0.1);
  color: #d4af37;
  padding: 4px 12px;
  font-size: 11px;
  margin-left: 12px;
  border: 1px solid rgba(212,175,55,0.15);
  font-family: 'Montserrat', sans-serif;
}

/* ---- Datatable Avançada ---- */
.product-table-wrap { overflow-x: auto; }

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.data-table th {
  text-align: left;
  padding: 14px 16px;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #606060;
  border-bottom: 2px solid #161616;
  font-weight: 600;
}

.data-table td {
  padding: 16px;
  border-bottom: 1px solid #121212;
  vertical-align: middle;
}

.data-table tr:hover td {
  background: rgba(212,175,55,0.01);
}

.table-img {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border: 1px solid #1e1e1e;
}

.td-name { font-weight: 500; color: #ffffff; }
.td-price { color: #d4af37; font-weight: 500; font-family: 'Montserrat', sans-serif; }
.td-price-bold { color: #ffffff; font-weight: 600; }
.td-email { color: #808080; font-size: 12px; }
.td-cpf { color: #606060; font-size: 12px; }

.td-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

/* ---- Tags de Identificação ---- */
.tag-brand {
  background: #141414;
  border: 1px solid #222;
  padding: 4px 12px;
  font-size: 11px;
  color: #a6a6a6;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.role-badge {
  padding: 4px 12px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.role-admin {
  background: rgba(46, 204, 113, 0.08);
  color: #2ecc71;
  border: 1px solid rgba(46, 204, 113, 0.2);
}

.role-user {
  background: rgba(255,255,255,0.03);
  color: #8c8c8c;
  border: 1px solid #1a1a1a;
}

.avatar-circle {
  width: 34px;
  height: 34px;
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid rgba(212, 175, 55, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 15px;
  color: #d4af37;
  font-weight: 600;
}

/* ---- Status Logísticos ---- */
.order-tag {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 2px;
  display: inline-block;
}
.order-tag.pendente { background: rgba(243, 156, 18, 0.1); color: #f39c12; border: 1px solid rgba(243, 156, 18, 0.2); }
.order-tag.caminho { background: rgba(52, 152, 219, 0.1); color: #3498db; border: 1px solid rgba(52, 152, 219, 0.2); }
.order-tag.finalizado { background: rgba(46, 204, 113, 0.1); color: #2ecc71; border: 1px solid rgba(46, 204, 113, 0.2); }

.acoes-status {
  display: flex;
  gap: 4px;
  justify-content: center;
}

.btn-status {
  padding: 6px 12px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.5px;
  border: 1px solid #1a1a1a;
  background: #050505;
  color: #606060;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-status:hover { color: #ffffff; border-color: #444; }

.btn-status.pendente.ativo { background: #f39c12; color: #000; border-color: #f39c12; font-weight: 600; }
.btn-status.caminho.ativo { background: #3498db; color: #fff; border-color: #3498db; font-weight: 600; }
.btn-status.finalizado.ativo { background: #2ecc71; color: #000; border-color: #2ecc71; font-weight: 600; }

/* ---- Utilitários ---- */
.text-gold { color: #d4af37 !important; }
.text-muted { color: #555; font-size: 12px; }
.font-large { font-size: 32px; color: #222; margin-bottom: 12px; display: block; }

.spinner {
  display: inline-block;
  width: 12px;
  height: 12px;
  border: 2px solid rgba(255,255,255,0.2);
  border-radius: 50%;
  border-top-color: currentColor;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ---- Estados de Interface ---- */
.loading-state, .empty-state {
  text-align: center;
  padding: 60px;
  color: #555;
  font-size: 13px;
  letter-spacing: 0.5px;
}

/* ---- Modal de Segurança ---- */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  backdrop-filter: blur(6px);
}

.modal-box {
  background: #0b0b0b;
  border: 1px solid rgba(236,112,99,0.2);
  padding: 40px;
  max-width: 440px;
  width: 90%;
  text-align: center;
}

.modal-icon-warn {
  font-size: 40px;
  color: #ec7063;
  margin-bottom: 16px;
}

.modal-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 24px;
  color: #ffffff;
  margin-bottom: 16px;
  letter-spacing: 1px;
}

.modal-text {
  color: #8c8c8c;
  font-size: 13px;
  line-height: 1.7;
  margin-bottom: 32px;
}
.modal-text strong { color: #ffffff; }

.modal-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.btn-confirm-critical {
  padding: 12px 24px;
  background: #ec7063;
  color: #ffffff;
  border: none;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-confirm-critical:hover { background: #e74c3c; }

/* ---- Responsividade Elegante ---- */
@media (max-width: 1024px) {
  .stats-grid { grid-template-columns: 1fr; }
  .form-grid { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .sidebar { width: 70px; }
  .brand-name, .brand-sub, .nav-item span:last-child, .sidebar-logout { display: none; }
  .brand-logo { margin: 0 auto; }
  .sidebar-brand { justify-content: center; padding: 24px 12px; }
  .nav-item { justify-content: center; padding: 16px; }
  .section-content, .section-dashboard { padding: 24px 16px; }
  .top-bar { padding: 20px 16px; }
  .search-input { width: 100%; }
  .search-input:focus { width: 100%; }
}
</style>