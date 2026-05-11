<template>
  <header class="navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="brand">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
          <path d="M11.54 22.351 3.11 13.926a6.391 6.391 0 0 1 9.03-9.03l-.601.602a5.141 5.141 0 0 0-7.27 7.27l8.387 8.386 8.389-8.389a5.141 5.141 0 0 0-7.27-7.27l-.601-.6a6.391 6.391 0 0 1 9.03 9.03L12.46 22.35a.652.652 0 0 1-.92 0Z"/>
        </svg>
        <span>TodoVue</span>
      </RouterLink>

      <nav class="nav-links">
        <RouterLink to="/" class="nav-link">Tarefas</RouterLink>
        <RouterLink to="/about" class="nav-link">Sobre</RouterLink>
        <button class="theme-btn" @click="toggleTheme" :title="isDark ? 'Modo claro' : 'Modo escuro'">
          <span v-if="isDark">☀️</span>
          <span v-else>🌙</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useDark } from '@vueuse/core'

const isDark = useDark()

function toggleTheme() {
  isDark.value = !isDark.value
}
</script>

<style scoped>
.navbar {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.navbar-inner {
  max-width: 760px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--accent);
  font-size: 1.2rem;
  font-weight: 800;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-link {
  text-decoration: none;
  color: var(--text-muted);
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  transition: background 0.2s, color 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background: var(--bg-hover);
  color: var(--text);
}

.theme-btn {
  background: var(--bg-hover);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.35rem 0.6rem;
  cursor: pointer;
  font-size: 1rem;
  line-height: 1;
  transition: background 0.2s;
}

.theme-btn:hover {
  background: var(--border);
}
</style>
