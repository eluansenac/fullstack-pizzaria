<script setup>
import { useAuthStore } from '../stores/auth.js'
const auth = useAuthStore()
</script>

<template>
  <h1>Olá, {{ auth.usuario?.nome || 'visitante' }}!</h1>
  <p>Perfil: {{ auth.usuario?.perfil }}</p>
</template>
