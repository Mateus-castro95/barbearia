# Sistema de Design - Barbearia Elite

## Paleta de Cores

### Cores Primárias (Marrom)
- `primary-50` até `primary-950`: Tons de marrom do mais claro ao mais escuro
- **Uso principal**: Backgrounds secundários, textos suaves, elementos de apoio

### Cores Secundárias (Dourado)
- `secondary-50` até `secondary-950`: Tons de dourado/amarelo
- **Uso principal**: CTAs, destaques, elementos premium, preços

### Cores Dark (Preto/Cinza)
- `dark-50` até `dark-950`: Tons de preto e cinza
- **Uso principal**: Backgrounds principais, textos principais, elementos estruturais

### Cores Semânticas
```css
/* Sucesso */
success-light: #d1fae5
success: #10b981
success-dark: #047857

/* Aviso */
warning-light: #fef3c7
warning: #f59e0b
warning-dark: #d97706

/* Erro */
error-light: #fee2e2
error: #ef4444
error-dark: #dc2626

/* Informação */
info-light: #dbeafe
info: #3b82f6
info-dark: #1d4ed8
```

### Cores Específicas da Barbearia
```css
barber-leather: #8b4513  /* Couro */
barber-wood: #a0522d     /* Madeira */
barber-brass: #b8860b    /* Latão */
barber-cream: #f5f5dc    /* Creme */
barber-charcoal: #36454f /* Carvão */
```

## Como Usar

### Backgrounds
```html
<!-- Background principal escuro -->
<div class="bg-dark-900">

<!-- Background com gradiente -->
<div class="bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900">

<!-- Cards com transparência -->
<div class="bg-primary-800/30 backdrop-blur-sm">
```

### Textos
```html
<!-- Texto principal claro -->
<h1 class="text-barber-cream">

<!-- Texto secundário -->
<p class="text-primary-200">

<!-- Texto de destaque dourado -->
<span class="text-secondary-400">
```

### Botões
```html
<!-- Botão principal dourado -->
<button class="bg-secondary-500 hover:bg-secondary-600 text-dark-900">

<!-- Botão outline -->
<button class="border-2 border-barber-cream text-barber-cream hover:bg-barber-cream hover:text-dark-900">
```

### Bordas e Sombras
```html
<!-- Borda sutil dourada -->
<div class="border border-secondary-500/20">

<!-- Sombra especial da barbearia -->
<div class="shadow-barber">

<!-- Sombra dourada -->
<div class="shadow-gold">
```

## Tipografia

### Fontes
- **Sans**: Inter (textos gerais)
- **Serif**: Playfair Display (títulos elegantes)
- **Mono**: JetBrains Mono (código/dados)

### Uso Recomendado
```html
<!-- Títulos principais -->
<h1 class="font-serif font-bold text-barber-cream">

<!-- Textos corpo -->
<p class="font-sans text-primary-200">
```

## Componentes Prontos

### Card de Serviço
```html
<div class="bg-primary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-secondary-500/20 hover:border-secondary-400/40 transition-all duration-300 shadow-barber hover:shadow-xl group">
  <!-- Conteúdo -->
</div>
```

### Botão CTA Principal
```html
<button class="bg-secondary-500 hover:bg-secondary-600 text-dark-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 shadow-gold hover:shadow-xl transform hover:-translate-y-1">
  Texto do Botão
</button>
```

### Header com Backdrop
```html
<header class="bg-dark-950/90 backdrop-blur-sm border-b border-secondary-500/20 shadow-barber">
  <!-- Conteúdo -->
</header>
```