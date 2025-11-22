<template>
  <button 
    class="border-2 font-bold py-4 px-8 rounded-lg transition-all duration-300 hover:opacity-80" 
    style="border-color: #f5f5dc; color: #f5f5dc; background-color: transparent;"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
// Componente de botão secundário reutilizável
defineEmits(['click'])
</script>