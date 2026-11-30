<script setup>
import { ref } from 'vue'

const email = ref('')
const senha = ref('')
const token = ref('')
const usuario = ref(null)
const carregando = ref(false)
const erro = ref('')

async function entrar() {
  if (carregando.value) return
  carregando.value = true
  erro.value = ''
  try {
    const resposta = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, senha: senha.value })
    })
    if (!resposta.ok) {
      throw new Error(resposta.status === 401 ? 'Credenciais inválidas.' : 'Não foi possível entrar.')
    }
    const dados = await resposta.json()
    token.value = dados.accessToken
    usuario.value = dados.usuario
  } catch (falha) {
    erro.value = falha.message || 'Falha de comunicação.'
  } finally {
    senha.value = ''
    carregando.value = false
  }
}

// Logout local: não revoga o JWT já emitido, que vale até expirar.
function sair() {
  token.value = ''
  usuario.value = null
  senha.value = ''
  erro.value = ''
}

async function conferir() {
  erro.value = ''
  try {
    const resposta = await fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token.value}` }
    })
    if (resposta.status === 401) {
      sair()
      erro.value = 'Sessão inválida.'
      return
    }
    if (!resposta.ok) throw new Error('Falha ao consultar sessão.')
    const dados = await resposta.json()
    alert(`Perfil confirmado: ${dados.perfil}`)
  } catch {
    erro.value = 'Falha ao consultar sessão.'
  }
}
</script>

<template>
  <form v-if="!usuario" @submit.prevent="entrar">
    <h2>Entrar na pizzaria</h2>
    <label for="email">E-mail</label>
    <input id="email" v-model="email" type="email" required
      autocomplete="username" />
    <label for="senha">Senha</label>
    <input id="senha" v-model="senha" type="password" required
      autocomplete="current-password" />
    <p v-if="erro" role="alert">{{ erro }}</p>
    <button :disabled="carregando" type="submit">
      {{ carregando ? 'Entrando...' : 'Entrar' }}
    </button>
  </form>
  <section v-else>
    <p>Olá, {{ usuario.nome }} ({{ usuario.perfil }})</p>
    <p v-if="erro" role="alert">{{ erro }}</p>
    <button type="button" @click="conferir">Conferir sessão</button>
    <button type="button" @click="sair">Sair</button>
  </section>
</template>

<style scoped>
form, section {
  max-width: 360px;
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #ddd;
  border-radius: 12px;
}
form { display: grid; gap: .75rem; }
input, button { padding: .8rem; font: inherit; }
button {
  background: #005baa;
  color: white;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}
button:disabled { opacity: .6; cursor: wait; }
section button { margin-right: .5rem; }
</style>
