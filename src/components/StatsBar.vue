<template>
  <div class="stats-bar">
    <div class="stat">
      <span class="stat-number">{{ store.total }}</span>
      <span class="stat-label">Total</span>
    </div>
    <div class="divider"></div>
    <div class="stat">
      <span class="stat-number pending">{{ store.pending }}</span>
      <span class="stat-label">Pendentes</span>
    </div>
    <div class="divider"></div>
    <div class="stat">
      <span class="stat-number done">{{ store.completed }}</span>
      <span class="stat-label">Concluídas</span>
    </div>
    <div class="progress-wrap">
      <div class="progress-bar">
        <div
          class="progress-fill"
          :style="{ width: progressPercent + '%' }"
        ></div>
      </div>
      <span class="progress-label">{{ progressPercent }}%</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTodoStore } from '../stores/todos'

const store = useTodoStore()

const progressPercent = computed(() => {
  if (store.total === 0) return 0
  return Math.round((store.completed / store.total) * 100)
})
</script>

<style scoped>
.stats-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  min-width: 48px;
}

.stat-number {
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1;
  color: var(--text);
}

.stat-number.pending { color: #d29922; }
.stat-number.done { color: #3fb950; }

.stat-label {
  font-size: 0.72rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.divider {
  width: 1px;
  height: 32px;
  background: var(--border);
}

.progress-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 120px;
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: var(--border);
  border-radius: 99px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #3fb950);
  border-radius: 99px;
  transition: width 0.4s ease;
}

.progress-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  min-width: 32px;
  text-align: right;
}
</style>
