<template>
  <button 
    class="font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg" 
    style="background-color: #f59e0b; color: #0f0f0f;"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
// Componente de botão primário reutilizável
defineEmits(['click'])
</script>