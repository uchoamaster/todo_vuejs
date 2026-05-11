<template>
  <div class="about">
    <div class="container">
      <h1>Sobre o Projeto</h1>
      <p class="lead">Um Todo List moderno construído com as melhores ferramentas do ecossistema Vue 3.</p>

      <div class="tech-grid">
        <div v-for="tech in techs" :key="tech.name" class="tech-card">
          <span class="tech-icon">{{ tech.icon }}</span>
          <div>
            <strong>{{ tech.name }}</strong>
            <p>{{ tech.desc }}</p>
          </div>
        </div>
      </div>

      <RouterLink to="/" class="back-link">← Ir para as tarefas</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const techs = [
  { icon: '⚡', name: 'Vue 3 + Vite', desc: 'Framework reativo com build ultrarrápido' },
  { icon: '🍍', name: 'Pinia', desc: 'Gerenciamento de estado moderno com Composition API' },
  { icon: '🗺️', name: 'Vue Router 4', desc: 'Navegação SPA com rotas declarativas' },
  { icon: '🔧', name: 'VueUse', desc: 'Composables utilitários: useDark, useLocalStorage, useFocus' },
  { icon: '💾', name: 'localStorage', desc: 'Persistência automática das tarefas via VueUse' },
  { icon: '🎨', name: 'CSS Variables', desc: 'Tema claro/escuro com variáveis CSS customizadas' },
]
</script>

<style scoped>
.about {
  padding-bottom: 4rem;
}

.container {
  max-width: 760px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

h1 {
  font-size: 1.85rem;
  font-weight: 800;
  margin: 0;
}

.lead {
  color: var(--text-muted);
  font-size: 1rem;
  margin: 0;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 0.85rem;
}

.tech-card {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  padding: 1rem 1.25rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.tech-icon {
  font-size: 1.5rem;
  line-height: 1;
  flex-shrink: 0;
  margin-top: 2px;
}

.tech-card strong {
  display: block;
  font-size: 0.95rem;
  margin-bottom: 0.2rem;
  color: var(--text);
}

.tech-card p {
  margin: 0;
  font-size: 0.83rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.back-link {
  color: var(--accent);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
}

.back-link:hover {
  text-decoration: underline;
}
</style>
