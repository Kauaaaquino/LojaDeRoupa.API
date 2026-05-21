<template>
  <div class="perfil-container">
    <div class="ambient-overlay"></div>
    
    <!-- Elementos decorativos -->
    <div class="light-orb orb-1"></div>
    <div class="light-orb orb-2"></div>
    <div class="grid-pattern"></div>

    <div class="perfil-card" :class="{ 'editing': isEditing }">
      
      <!-- Seção do Avatar -->
      <div class="avatar-section">
        <div class="avatar-ring">
          <div class="avatar-glow"></div>
        </div>
        <div class="avatar" @click="triggerFileInput">
          <img v-if="user.foto" :src="user.foto" alt="Foto do usuário">
          <div v-else class="avatar-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div class="avatar-overlay">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            <span>Alterar foto</span>
          </div>
        </div>
        <input 
          ref="fileInput" 
          type="file" 
          @change="uploadFoto" 
          accept="image/*" 
          class="hidden-input"
        >
      </div>

      <!-- Informações do Usuário -->
      <div class="user-info">
        <h2 class="user-name">{{ user.nome || 'Usuário' }}</h2>
        <div class="user-badge" v-if="user.role">
          <span class="badge-dot"></span>
          {{ user.role === 'admin' ? 'Administrador' : 'Cliente' }}
        </div>
        <p class="user-email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          {{ user.email }}
        </p>
      </div>

      <!-- Divider elegante -->
      <div class="section-divider">
        <span class="divider-line"></span>
        <svg class="divider-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
        <span class="divider-line"></span>
      </div>

      <!-- Dados Pessoais -->
      <div class="data-section">
        <h3 class="section-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          Dados Pessoais
        </h3>
        
        <div class="info-grid">
          <div class="info-item">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <div class="info-content">
              <span class="info-label">CPF</span>
              <span class="info-value">{{ formatCPF(user.cpf) || 'Não informado' }}</span>
            </div>
          </div>

          <div class="info-item">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="info-content">
              <span class="info-label">CEP</span>
              <span class="info-value">{{ formatCEP(user.cep) || 'Não informado' }}</span>
            </div>
          </div>

          <div class="info-item">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <div class="info-content">
              <span class="info-label">Número</span>
              <span class="info-value">{{ user.numeroCasa || 'Não informado' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Ações -->
      <div class="actions-section">
        <button class="btn-edit" @click="toggleEdit" v-if="!isEditing">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          Editar Perfil
        </button>

        <div v-else class="edit-actions">
          <button class="btn-save" @click="saveProfile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Salvar
          </button>
          <button class="btn-cancel" @click="cancelEdit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            Cancelar
          </button>
        </div>

        <div class="divider-or">
          <span></span>
          <p>ou</p>
          <span></span>
        </div>

        <button class="logout-btn" @click="logout">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Sair da Conta
        </button>
      </div>

    </div>

    <!-- Confirmação de logout -->
    <transition name="modal">
      <div v-if="showLogoutModal" class="modal-overlay" @click.self="showLogoutModal = false">
        <div class="modal-content">
          <div class="modal-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </div>
          <h3>Sair da conta?</h3>
          <p>Você precisará fazer login novamente para acessar seus dados.</p>
          <div class="modal-actions">
            <button class="btn-modal-cancel" @click="showLogoutModal = false">Cancelar</button>
            <button class="btn-modal-confirm" @click="confirmLogout">Sim, sair</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Toast -->
    <transition name="toast">
      <div v-if="toast.show" class="toast" :class="toast.type">
        <svg v-if="toast.type === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="15" y1="9" x2="9" y2="15"/>
          <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>
        <span>{{ toast.message }}</span>
      </div>
    </transition>

  </div>
</template>

<script>
export default {
  data() {
    return {
      user: {
        nome: "",
        email: "",
        cpf: "",
        cep: "",
        numeroCasa: "",
        foto: "",
        role: ""
      },
      originalUser: null,
      isEditing: false,
      showLogoutModal: false,
      toast: {
        show: false,
        message: "",
        type: "success"
      }
    }
  },

  mounted() {
    const stored = localStorage.getItem("user")
    if (stored) {
      this.user = { ...this.user, ...JSON.parse(stored) }
    }
  },

  methods: {
    triggerFileInput() {
      this.$refs.fileInput.click()
    },

    uploadFoto(event) {
      const file = event.target.files[0]
      if (!file) return

      if (!file.type.startsWith('image/')) {
        this.showToast('Por favor, selecione uma imagem válida', 'error')
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        this.showToast('A imagem deve ter menos de 5MB', 'error')
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        this.user.foto = e.target.result
        localStorage.setItem("user", JSON.stringify(this.user))
        this.showToast('Foto atualizada com sucesso!', 'success')
      }
      reader.readAsDataURL(file)
    },

    formatCPF(cpf) {
      if (!cpf) return ''
      const cleaned = cpf.replace(/\D/g, '')
      return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    },

    formatCEP(cep) {
      if (!cep) return ''
      const cleaned = cep.replace(/\D/g, '')
      return cleaned.replace(/(\d{5})(\d{3})/, '$1-$2')
    },

    toggleEdit() {
      this.originalUser = { ...this.user }
      this.isEditing = true
    },

    cancelEdit() {
      this.user = { ...this.originalUser }
      this.isEditing = false
    },

    saveProfile() {
      localStorage.setItem("user", JSON.stringify(this.user))
      this.isEditing = false
      this.showToast('Perfil atualizado com sucesso!', 'success')
    },

    logout() {
      this.showLogoutModal = true
    },

    confirmLogout() {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      this.showLogoutModal = false
      this.showToast('Você saiu da conta', 'success')
      setTimeout(() => {
        this.$router.push("/login")
      }, 1000)
    },

    showToast(message, type = 'success') {
      this.toast = { show: true, message, type }
      setTimeout(() => {
        this.toast.show = false
      }, 3500)
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap');

.perfil-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: 'Montserrat', sans-serif;
  background: #0a0a0a;
  overflow: hidden;
  padding: 40px 20px;
}

/* Overlay com gradiente sutil */
.ambient-overlay {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(ellipse at 20% 50%, rgba(212, 175, 55, 0.04) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 50%, rgba(212, 175, 55, 0.03) 0%, transparent 50%);
  pointer-events: none;
}

/* Orbes de luz dourada */
.light-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  opacity: 0.4;
}

.orb-1 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.15), transparent 70%);
  top: -100px;
  left: -100px;
  animation: floatOrb 20s ease-in-out infinite;
}

.orb-2 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.1), transparent 70%);
  bottom: -50px;
  right: -50px;
  animation: floatOrb 25s ease-in-out infinite reverse;
}

@keyframes floatOrb {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

/* Grid pattern sutil */
.grid-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
}

/* CARD PRINCIPAL */
.perfil-card {
  position: relative;
  background: rgba(18, 18, 18, 0.95);
  padding: 50px 45px;
  border-radius: 24px;
  width: 420px;
  text-align: center;
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border: 1px solid rgba(212, 175, 55, 0.12);
  box-shadow: 
    0 25px 80px rgba(0, 0, 0, 0.8),
    0 0 0 1px rgba(255, 255, 255, 0.03),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
  animation: cardEnter 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.4s ease;
}

@keyframes cardEnter {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.perfil-card:hover {
  border-color: rgba(212, 175, 55, 0.2);
  box-shadow: 
    0 30px 90px rgba(0, 0, 0, 0.9),
    0 0 0 1px rgba(212, 175, 55, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* SEÇÃO DO AVATAR */
.avatar-section {
  position: relative;
  margin-bottom: 30px;
}

.avatar-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 110px;
  height: 110px;
}

.avatar-glow {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent, rgba(212, 175, 55, 0.3), transparent);
  animation: rotateGlow 8s linear infinite;
  filter: blur(8px);
}

@keyframes rotateGlow {
  to { transform: rotate(360deg); }
}

.avatar {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  border: 3px solid rgba(212, 175, 55, 0.3);
  transition: all 0.4s ease;
  background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
}

.avatar:hover {
  border-color: rgba(212, 175, 55, 0.6);
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(212, 175, 55, 0.2);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(212, 175, 55, 0.5);
}

.avatar-placeholder svg {
  width: 40px;
  height: 40px;
}

.avatar-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
  color: #d4af37;
}

.avatar:hover .avatar-overlay {
  opacity: 1;
}

.avatar-overlay svg {
  width: 24px;
  height: 24px;
  margin-bottom: 4px;
}

.avatar-overlay span {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.hidden-input {
  display: none;
}

/* INFORMAÇÕES DO USUÁRIO */
.user-info {
  margin-bottom: 30px;
}

.user-name {
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}

.user-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: #d4af37;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 12px;
}

.badge-dot {
  width: 6px;
  height: 6px;
  background: #d4af37;
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(212, 175, 55, 0.5);
}

.user-email {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 13px;
  color: #888;
  font-weight: 400;
}

.user-email svg {
  width: 14px;
  height: 14px;
  opacity: 0.6;
}

/* DIVIDER */
.section-divider {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 30px 0;
  opacity: 0.5;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.4), transparent);
}

.divider-icon {
  width: 14px;
  height: 14px;
  color: #d4af37;
  opacity: 0.8;
}

/* SEÇÃO DE DADOS */
.data-section {
  margin-bottom: 30px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 20px;
}

.section-title svg {
  width: 16px;
  height: 16px;
  opacity: 0.7;
}

.info-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.info-item:hover {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(212, 175, 55, 0.15);
  transform: translateX(4px);
}

.info-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(212, 175, 55, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #d4af37;
  flex-shrink: 0;
}

.info-icon svg {
  width: 18px;
  height: 18px;
}

.info-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.info-label {
  font-size: 10px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 2px;
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: #ccc;
}

/* AÇÕES */
.actions-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn-edit,
.btn-save,
.btn-cancel,
.logout-btn {
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
}

.btn-edit {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05));
  color: #d4af37;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.btn-edit:hover {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.25), rgba(212, 175, 55, 0.1));
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(212, 175, 55, 0.15);
}

.btn-edit svg,
.btn-save svg,
.btn-cancel svg,
.logout-btn svg {
  width: 16px;
  height: 16px;
}

.edit-actions {
  display: flex;
  gap: 10px;
}

.btn-save {
  flex: 1;
  background: linear-gradient(135deg, #d4af37, #b8941f);
  color: #111;
  box-shadow: 0 4px 20px rgba(212, 175, 55, 0.3);
}

.btn-save:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(212, 175, 55, 0.4);
}

.btn-cancel {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  color: #888;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.btn-cancel:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.divider-or {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 5px 0;
}

.divider-or span {
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.06);
}

.divider-or p {
  font-size: 11px;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 500;
}

.logout-btn {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
  color: #888;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.logout-btn:hover {
  background: linear-gradient(135deg, rgba(231, 76, 60, 0.15), rgba(231, 76, 60, 0.05));
  color: #e74c3c;
  border-color: rgba(231, 76, 60, 0.2);
  transform: translateY(-2px);
}

/* MODAL */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: rgba(20, 20, 20, 0.95);
  border: 1px solid rgba(212, 175, 55, 0.15);
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 360px;
  text-align: center;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
  animation: modalEnter 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalEnter {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background: rgba(231, 76, 60, 0.1);
  border: 1px solid rgba(231, 76, 60, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #e74c3c;
}

.modal-icon svg {
  width: 28px;
  height: 28px;
}

.modal-content h3 {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 10px;
}

.modal-content p {
  font-size: 13px;
  color: #888;
  line-height: 1.6;
  margin-bottom: 25px;
}

.modal-actions {
  display: flex;
  gap: 10px;
}

.btn-modal-cancel,
.btn-modal-confirm {
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}

.btn-modal-cancel {
  background: rgba(255, 255, 255, 0.05);
  color: #888;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.btn-modal-cancel:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.btn-modal-confirm {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: #fff;
  box-shadow: 0 4px 15px rgba(231, 76, 60, 0.3);
}

.btn-modal-confirm:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(231, 76, 60, 0.4);
}

/* TOAST */
.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(20, 20, 20, 0.95);
  border: 1px solid rgba(212, 175, 55, 0.2);
  padding: 14px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  z-index: 1001;
}

.toast.error {
  border-color: rgba(231, 76, 60, 0.3);
}

.toast.success {
  border-color: rgba(46, 204, 113, 0.3);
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
.modal-enter-active,
.modal-leave-active,
.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.9) translateY(20px);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

/* RESPONSIVO */
@media (max-width: 480px) {
  .perfil-card {
    width: 100%;
    padding: 35px 25px;
  }
  
  .user-name {
    font-size: 22px;
  }
  
  .edit-actions {
    flex-direction: column;
  }
}
</style>