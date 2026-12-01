<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth.js'

const auth = useAuthStore(), router = useRouter()

function sair() {
  auth.sair()
  router.replace('/login')
}
</script>

<template>
  <nav>
    <RouterLink to="/">Cardápio</RouterLink>
    <RouterLink v-if="!auth.autenticado" to="/login">Login</RouterLink>
    <RouterLink v-if="auth.autenticado" to="/dashboard">Painel</RouterLink>
    <RouterLink v-if="auth.administrador" to="/admin">Admin</RouterLink>
    <button v-if="auth.autenticado" @click="sair">Sair</button>
  </nav>
  <RouterView />
</template>

<style scoped>
/* O Vue remove os espaços entre os links; o gap mantém o menu legível. */
nav { display: flex; gap: 1rem; }
</style>
