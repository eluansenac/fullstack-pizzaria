<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore(), router = useRouter()
const email = ref(''), senha = ref('')
const erro = ref(''), carregando = ref(false)

async function entrar() {
  if (carregando.value) return
  carregando.value = true
  erro.value = ''
  try {
    await auth.entrar(email.value, senha.value)
    await router.replace('/dashboard')
  } catch (e) {
    erro.value = e.message || 'Falha ao entrar.'
  } finally {
    senha.value = ''
    carregando.value = false
  }
}
</script>

<template>
  <form @submit.prevent="entrar">
    <h1>Entrar</h1>
    <label for="email">E-mail</label>
    <input id="email" v-model="email" type="email" required />
    <label for="senha">Senha</label>
    <input id="senha" v-model="senha" type="password" required />
    <button :disabled="carregando">
      {{ carregando ? 'Entrando...' : 'Entrar' }}
    </button>
    <p v-if="erro" role="alert">{{ erro }}</p>
  </form>
</template>
