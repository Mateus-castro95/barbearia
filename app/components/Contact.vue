<template>
  <section class="py-16 lg:py-24" style="background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #362c1a 100%);">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Título da Seção -->
      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-bold mb-4" style="color: #f5f5dc; font-family: 'Playfair Display', serif;">
          Entre em Contato
        </h2>
        <p class="text-xl max-w-2xl mx-auto" style="color: #e8e0d1;">
          Visite nossa barbearia ou entre em contato para agendar seu horário
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        
        <!-- Lado Esquerdo - Informações de Contato -->
        <div class="space-y-8">
          
          <!-- Endereço -->
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style="background-color: rgba(245, 158, 11, 0.2);">
              <svg class="w-6 h-6" style="color: #f59e0b;" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold mb-2" style="color: #f5f5dc;">Endereço</h3>
              <p class="text-lg leading-relaxed" style="color: #e8e0d1;">
                Rua das Flores, 123<br>
                Centro - São Paulo, SP<br>
                CEP: 01234-567
              </p>
            </div>
          </div>

          <!-- Telefone -->
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style="background-color: rgba(245, 158, 11, 0.2);">
              <svg class="w-6 h-6" style="color: #f59e0b;" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold mb-2" style="color: #f5f5dc;">Telefone</h3>
              <p class="text-lg" style="color: #e8e0d1;">
                <a href="tel:+5511999887766" class="hover:opacity-80 transition-opacity">
                  (11) 99988-7766
                </a>
              </p>
              <p class="text-lg" style="color: #e8e0d1;">
                <a href="tel:+551133445566" class="hover:opacity-80 transition-opacity">
                  (11) 3344-5566
                </a>
              </p>
            </div>
          </div>

          <!-- Email -->
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style="background-color: rgba(245, 158, 11, 0.2);">
              <svg class="w-6 h-6" style="color: #f59e0b;" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold mb-2" style="color: #f5f5dc;">Email</h3>
              <p class="text-lg" style="color: #e8e0d1;">
                <a href="mailto:contato@barbearia-elite.com" class="hover:opacity-80 transition-opacity">
                  contato@barbearia-elite.com
                </a>
              </p>
            </div>
          </div>

          <!-- Horário de Funcionamento -->
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style="background-color: rgba(245, 158, 11, 0.2);">
              <svg class="w-6 h-6" style="color: #f59e0b;" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold mb-2" style="color: #f5f5dc;">Horário de Funcionamento</h3>
              <div class="space-y-1 text-lg" style="color: #e8e0d1;">
                <p>Segunda a Sexta: 9h às 19h</p>
                <p>Sábado: 8h às 17h</p>
                <p>Domingo: 9h às 15h</p>
              </div>
            </div>
          </div>

        </div>

        <!-- Lado Direito - Mapa -->
        <div class="lg:mt-0 mt-8">
          <div class="w-full h-96 lg:h-[500px] rounded-2xl border-2 overflow-hidden" style="border-color: rgba(245, 158, 11, 0.3);">
            <!-- Mapa do Google Maps Embed -->
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6333824!3d-23.5505199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5a2b2ed7f3a1%3A0xab35da2f5ca62674!2sPra%C3%A7a%20da%20S%C3%A9%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt!2sbr!4v1635959999999!5m2!1spt!2sbr"
              width="100%" 
              height="100%" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade"
              class="w-full h-full"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
// Componente de Contato da Barbearia Elite
</script>