<template>
  <div class="backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group" style="background-color: rgba(82, 69, 47, 0.3); border-color: rgba(245, 158, 11, 0.2);">
    <!-- Imagem do Serviço -->
    <div class="w-full aspect-square rounded-xl overflow-hidden mb-4 border" style="border-color: rgba(245, 158, 11, 0.3);">
      <img 
        :src="imageSrc" 
        :alt="`Corte ${serviceName}`"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
    </div>
    
    <!-- Nome do Serviço -->
    <h4 class="text-xl font-semibold mb-2 text-center" style="color: #f5f5dc;">
      {{ serviceName }}
    </h4>
    
    <!-- Descrição -->
    <p class="text-sm mb-4 text-center leading-relaxed" style="color: #e8e0d1;">
      {{ description }}
    </p>
    
    <!-- Preço e Botão Agendar -->
    <div class="flex items-center justify-between">
      <span class="text-2xl font-bold" style="color: #fcd34d;">
        R$ {{ price }}
      </span>
      <ButtonSchedule @click="handleScheduleClick" />
    </div>
  </div>
</template>

<script setup>
import ButtonSchedule from './ButtonSchedule.vue'

// Props do componente
const props = defineProps({
  serviceName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: [String, Number],
    required: true
  },
  imageSrc: {
    type: String,
    required: true
  }
})

// Função para lidar com o clique do botão agendar
const handleScheduleClick = () => {
  console.log(`Agendando serviço: ${props.serviceName}`)
  // Lógica para agendar o serviço específico
}
</script>