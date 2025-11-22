<template>
  <section class="py-16 lg:py-24" style="background-color: rgba(26, 26, 26, 0.8);">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        
        <!-- Lado Esquerdo - Imagem da Frente -->
        <div class="flex justify-center lg:justify-start order-2 lg:order-1">
          <div class="w-full max-w-md sm:max-w-lg lg:max-w-xl aspect-[3/2] lg:aspect-auto lg:h-[400px] rounded-2xl border-2 overflow-hidden" style="border-color: rgba(245, 158, 11, 0.3);">
            <img 
              src="/images/imageFrente.png" 
              alt="Fachada da Barbearia Elite"
              class="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>

        <!-- Lado Direito - Texto de Apresentação -->
        <div class="text-left order-1 lg:order-2">
          <h2 class="text-4xl md:text-5xl font-bold mb-6" style="color: #f5f5dc; font-family: 'Playfair Display', serif;">
            Sobre Nós
          </h2>
          <h3 class="text-2xl md:text-3xl font-bold mb-6" style="color: #f59e0b;">
            Tradição Familiar
          </h3>
          <p class="text-lg mb-6 leading-relaxed" style="color: #e8e0d1;">
            Há mais de duas décadas, a Barbearia Elite tem sido sinônimo de qualidade 
            e tradição no cuidado masculino. Fundada por uma família apaixonada pela 
            arte da barbearia, mantemos vivos os valores de excelência e dedicação.
          </p>
          <p class="text-lg mb-6 leading-relaxed" style="color: #e8e0d1;">
            Nossa equipe de profissionais experientes combina técnicas clássicas 
            com as tendências mais modernas, garantindo que cada cliente saia 
            satisfeito e com visual impecável.
          </p>
          <p class="text-lg leading-relaxed" style="color: #e8e0d1;">
            Venha conhecer nosso espaço acolhedor e descubra por que somos 
            referência em <span style="color: #f59e0b;">estilo e qualidade</span> 
            na região.
          </p>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
// Componente Sobre Nós da Barbearia Elite
</script>