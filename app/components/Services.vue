<template>
  <section class="py-16 lg:py-24" style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%);">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Título da Seção -->
      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-bold mb-4" style="color: #f5f5dc; font-family: 'Playfair Display', serif;">
          Nossos Serviços
        </h2>
        <p class="text-xl max-w-2xl mx-auto" style="color: #e8e0d1;">
          Oferecemos uma variedade de cortes e serviços para realçar seu estilo pessoal
        </p>
      </div>

      <!-- Grid de Serviços -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <ServiceCard 
          v-for="service in services" 
          :key="service.id"
          :service-name="service.name"
          :description="service.description"
          :price="service.price"
          :image-src="service.image"
        />
      </div>

    </div>
  </section>
</template>

<script setup>
import ServiceCard from './ServiceCard.vue'

// Lista de serviços com os nomes reais das imagens
const services = [
  {
    id: 1,
    name: 'Buzz Cut',
    description: 'Corte militar bem baixo e uniforme em todo o cabelo',
    price: '35',
    image: '/images/BuzzCut.png'
  },
  {
    id: 2,
    name: 'Degradê',
    description: 'Transição suave do cabelo curto para o longo',
    price: '45',
    image: '/images/degrade.png'
  },
  {
    id: 3,
    name: 'French Crop',
    description: 'Corte moderno com franja texturizada e laterais curtas',
    price: '50',
    image: '/images/FrenchCrop.png'
  },
  {
    id: 4,
    name: 'Pompadour',
    description: 'Estilo clássico com volume na parte superior',
    price: '55',
    image: '/images/pompadour.png'
  },
  {
    id: 5,
    name: 'Slicked Back',
    description: 'Cabelo penteado para trás com gel ou pomada',
    price: '50',
    image: '/images/SlickedBack.png'
  },
  {
    id: 6,
    name: 'Undercut',
    description: 'Laterais raspadas com cabelo longo no topo',
    price: '45',
    image: '/images/undercut.png'
  }
]
</script>