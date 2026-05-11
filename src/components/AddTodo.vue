<template>
  <form @submit.prevent="submit" class="add-form">
    <div class="input-row">
      <input
        v-model="text"
        type="text"
        placeholder="Adicionar nova tarefa..."
        class="task-input"
        maxlength="200"
        autocomplete="off"
        ref="inputRef"
      />
      <select v-model="priority" class="priority-select">
        <option value="low">🟢 Baixa</option>
        <option value="medium">🟡 Média</option>
        <option value="high">🔴 Alta</option>
      </select>
      <button type="submit" class="add-btn" :disabled="!text.trim()">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"/>
        </svg>
        Adicionar
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todos'
import { useFocus } from '@vueuse/core'

const store = useTodoStore()
const text = ref('')
const priority = ref('medium')
const inputRef = ref(null)
useFocus(inputRef, { initialValue: true })

function submit() {
  if (!text.value.trim()) return
  store.addTodo(text.value, priority.value)
  text.value = ''
  priority.value = 'medium'
}
</script>

<style scoped>
.add-form {
  margin-bottom: 1.5rem;
}

.input-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.task-input {
  flex: 1;
  min-width: 0;
  padding: 0.7rem 1rem;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  background: var(--bg-secondary);
  color: var(--text);
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.task-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}

.task-input::placeholder {
  color: var(--text-muted);
}

.priority-select {
  padding: 0.7rem 0.75rem;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  background: var(--bg-secondary);
  color: var(--text);
  font-size: 0.875rem;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
}

.priority-select:focus {
  border-color: var(--accent);
}

.add-btn {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.7rem 1.25rem;
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s, opacity 0.2s, transform 0.1s;
}

.add-btn:hover:not(:disabled) {
  background: var(--accent-hover);
  transform: translateY(-1px);
}

.add-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
