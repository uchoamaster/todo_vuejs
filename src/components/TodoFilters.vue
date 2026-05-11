<template>
  <div class="filters-bar">
    <div class="filter-tabs">
      <button
        v-for="f in filters"
        :key="f.value"
        class="filter-tab"
        :class="{ active: activeFilter === f.value }"
        @click="$emit('update:activeFilter', f.value)"
      >
        {{ f.label }}
        <span class="count">{{ f.count }}</span>
      </button>
    </div>

    <button
      v-if="store.completed > 0"
      class="clear-btn"
      @click="store.clearCompleted()"
    >
      Limpar concluídas
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTodoStore } from '../stores/todos'

const store = useTodoStore()

defineProps({
  activeFilter: { type: String, default: 'all' },
})
defineEmits(['update:activeFilter'])

const filters = computed(() => [
  { value: 'all', label: 'Todas', count: store.total },
  { value: 'active', label: 'Pendentes', count: store.pending },
  { value: 'completed', label: 'Concluídas', count: store.completed },
])
</script>

<style scoped>
.filters-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.filter-tabs {
  display: flex;
  gap: 0.35rem;
  background: var(--bg-hover);
  padding: 0.3rem;
  border-radius: 10px;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.9rem;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.filter-tab.active {
  background: var(--bg-secondary);
  color: var(--text);
  box-shadow: 0 1px 4px rgba(0,0,0,0.15);
}

.filter-tab:not(.active):hover {
  color: var(--text);
}

.count {
  font-size: 0.75rem;
  background: var(--border);
  padding: 0.05rem 0.4rem;
  border-radius: 20px;
  min-width: 20px;
  text-align: center;
}

.filter-tab.active .count {
  background: var(--accent-glow);
  color: var(--accent);
}

.clear-btn {
  background: none;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.4rem 0.85rem;
  color: var(--text-muted);
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.clear-btn:hover {
  background: rgba(248,81,73,0.08);
  border-color: #f85149;
  color: #f85149;
}
</style>
