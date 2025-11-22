<template>
  <section class="py-16 lg:py-24" style="background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #362c1a 100%);">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        
        <!-- Lado Esquerdo - Texto de Apresentação -->
        <div class="text-left">
          <h1 class="text-5xl md:text-6xl font-bold mb-6" style="color: #f5f5dc; font-family: 'Playfair Display', serif;">
            ✂️ Barbearia Elite
          </h1>
          <h2 class="text-3xl md:text-4xl font-bold mb-6" style="color: #f59e0b;">
            Tradição & Estilo
          </h2>
          <p class="text-xl mb-8 leading-relaxed" style="color: #e8e0d1;">
            Mais de 20 anos oferecendo os melhores cortes e cuidados masculinos 
            com a elegância que você merece. Nossa tradição familiar combina 
            técnicas clássicas com tendências modernas.
          </p>
          
          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4">
            <ButtonPrimary @click="handleAgendarClick">
              Agendar Horário
            </ButtonPrimary>
            <ButtonSecondary @click="handleServicosClick">
              Ver Serviços
            </ButtonSecondary>
          </div>
        </div>

        <!-- Lado Direito - Imagem do Barbeiro -->
        <div class="flex justify-center lg:justify-end mt-8 lg:mt-0">
          <div class="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg aspect-[3/4] lg:aspect-auto lg:h-[500px] rounded-2xl border-2 overflow-hidden" style="border-color: rgba(245, 158, 11, 0.3);">
            <img 
              src="/images/imagemHero.png" 
              alt="Barbeiro profissional cortando cabelo de cliente"
              class="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import ButtonPrimary from './ButtonPrimary.vue'
import ButtonSecondary from './ButtonSecondary.vue'

// Componente Hero da Barbearia Elite
const handleAgendarClick = () => {
  console.log('Agendar horário clicado')
  // Lógica para agendar horário
}

const handleServicosClick = () => {
  console.log('Ver serviços clicado')
  // Lógica para ver serviços
}
</script>