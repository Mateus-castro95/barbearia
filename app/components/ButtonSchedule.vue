<template>
  <button 
    class="font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md text-sm" 
    style="background-color: #f59e0b; color: #0f0f0f;"
    @click="$emit('click')"
  >
    <slot>Agendar</slot>
  </button>
</template>

<script setup>
// Componente de botão para agendar serviços
defineEmits(['click'])
</script>