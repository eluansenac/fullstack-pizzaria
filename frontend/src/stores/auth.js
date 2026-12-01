import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    usuario: null,
    accessToken: ''
  }),
  getters: {
    autenticado: s => Boolean(s.accessToken && s.usuario),
    administrador: s => s.usuario?.perfil === 'ADMIN'
  },
  actions: {
    async entrar(email, senha) {
      const r = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
      })
      if (r.status === 401) throw new Error('Credenciais inválidas.')
      if (!r.ok) throw new Error('Não foi possível entrar.')
      const dados = await r.json()
      this.usuario = dados.usuario
      this.accessToken = dados.accessToken
    },
    sair() { this.$reset() },
    async conferir() {
      const r = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${this.accessToken}` }
      })
      if (r.status === 401) {
        this.sair()
        return false
      }
      if (!r.ok) throw new Error('Falha ao consultar sessão.')
      return true
    }
  }
})
