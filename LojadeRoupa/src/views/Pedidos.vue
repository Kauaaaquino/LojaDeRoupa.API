<template>
  <div class="pedidos-page">
    <div class="card">
      <h1>Meus Pedidos</h1>

      <div v-if="carregando" class="loading">
        Carregando pedidos...
      </div>

      <table v-else>
        <thead>
          <tr>
            <th>Total</th>
            <th>Status</th>
            <th>Data</th>
            
          </tr>
        </thead>

        <tbody>
          <tr v-for="p in pedidos" :key="p._id">
            <td class="preco">R$ {{ Number(p.total).toFixed(2) }}</td>

            <td>
              <span :class="['status', p.status]">
                {{ p.status }}
              </span>
            </td>

            <td class="data">
              {{ p.createdAt ? new Date(p.createdAt).toLocaleString() : '-' }}
            </td>
          </tr>

          <tr v-if="pedidos.length === 0">
            <td colspan="3" class="vazio">
              Nenhum pedido encontrado
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
const API = 'http://localhost:3000/api'

export default {
  data() {
    return {
      pedidos: [],
      carregando: false
    }
  },

  mounted() {
    this.carregarPedidos()
  },

  methods: {
    token() {
      return localStorage.getItem('token') || ''
    },

async carregarPedidos() {
  this.carregando = true

  try {
    const res = await fetch(`${API}/compras`, {
      headers: {
        Authorization: `Bearer ${this.token()}`
      }
    })

    if (!res.ok) {
      throw new Error('Erro na API')
    }

    const data = await res.json()

    console.log("Pedidos recebidos:", data)

    this.pedidos = Array.isArray(data) ? data : []

  } catch (err) {
    console.error(err)
    alert('Erro ao carregar pedidos')
  } finally {
    this.carregando = false
  }
}
  }
}
</script>

<style scoped>
/* Fundo geral */
.pedidos-page {
  background: #0d0d0d;
  min-height: 100vh;
  padding: 40px 20px;
  color: #fff;
  display: flex;
  justify-content: center;
}

/* Card principal */
.card {
  background: #141414;
  padding: 30px;
  border-radius: 12px;
  width: 100%;
  max-width: 900px;
  box-shadow: 0 0 20px rgba(212, 175, 55, 0.2);
  border: 1px solid rgba(212, 175, 55, 0.2);
}

/* Título */
h1 {
  text-align: center;
  margin-bottom: 25px;
  color: #d4af37;
  letter-spacing: 1px;
}

/* Loading */
.loading {
  text-align: center;
  color: #d4af37;
  font-size: 16px;
}

/* Tabela */
table {
  width: 100%;
  border-collapse: collapse;
}

/* Cabeçalho */
thead {
  background: #1a1a1a;
}

th {
  padding: 12px;
  text-align: left;
  color: #d4af37;
  font-weight: 500;
  border-bottom: 1px solid #333;
}

/* Linhas */
td {
  padding: 12px;
  border-bottom: 1px solid #222;
}

/* Hover */
tbody tr:hover {
  background: rgba(212, 175, 55, 0.05);
}

/* Preço */
.preco {
  font-weight: bold;
  color: #d4af37;
}

/* Data */
.data {
  color: #aaa;
  font-size: 14px;
}

/* Status */
.status {
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  text-transform: capitalize;
  font-weight: 500;
}

/* Status específicos */
.status.pendente {
  background: #d4af37;
  color: #000;
}

.status.caminho {
  background: #333;
  color: #d4af37;
  border: 1px solid #d4af37;
}

.status.finalizado {
  background: #0f5132;
  color: #4ade80;
}

/* Sem pedidos */
.vazio {
  text-align: center;
  padding: 20px;
  color: #777;
}
</style>