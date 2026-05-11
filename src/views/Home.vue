<template>
  <div class="home">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">Minhas Tarefas</h1>
        <p class="page-sub">Dê dois cliques em uma tarefa para editar</p>
      </div>

      <StatsBar />
      <AddTodo />
      <TodoFilters v-model:activeFilter="activeFilter" />

      <TransitionGroup name="list" tag="ul" class="todo-list">
        <TodoItem
          v-for="todo in visibleTodos"
          :key="todo.id"
          :todo="todo"
        />
      </TransitionGroup>

      <div v-if="visibleTodos.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="56" height="56">
          <path fill-rule="evenodd" d="M7.502 6h7.128A3.375 3.375 0 0 1 18 9.375v9.375a3 3 0 0 0 3-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 0 0-.673-.05A3 3 0 0 0 15 1.5h-1.5a3 3 0 0 0-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6ZM13.5 3A1.5 1.5 0 0 0 12 4.5h4.5A1.5 1.5 0 0 0 15 3h-1.5Z" clip-rule="evenodd"/>
          <path fill-rule="evenodd" d="M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V9.375Zm9.586 4.594a.75.75 0 0 0-1.172-.938l-2.477 3.096-.908-.907a.75.75 0 0 0-1.06 1.06l1.5 1.5a.75.75 0 0 0 1.116-.062l3-3.75Z" clip-rule="evenodd"/>
        </svg>
        <p v-if="activeFilter === 'all'">Nenhuma tarefa ainda. Adicione a primeira acima!</p>
        <p v-else-if="activeFilter === 'active'">Sem tarefas pendentes. 🎉</p>
        <p v-else>Nenhuma tarefa concluída ainda.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '../stores/todos'
import AddTodo from '../components/AddTodo.vue'
import TodoItem from '../components/TodoItem.vue'
import TodoFilters from '../components/TodoFilters.vue'
import StatsBar from '../components/StatsBar.vue'

const store = useTodoStore()
const activeFilter = ref('all')

const visibleTodos = computed(() => store.filtered(activeFilter.value).value)
</script>

<style scoped>
.home {
  padding-bottom: 4rem;
}

.container {
  max-width: 760px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.page-header {
  margin-bottom: 1.5rem;
}

.page-title {
  font-size: 1.85rem;
  font-weight: 800;
  margin: 0 0 0.2rem;
  background: linear-gradient(135deg, var(--text) 0%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-sub {
  color: var(--text-muted);
  font-size: 0.875rem;
  margin: 0;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

/* TransitionGroup animations */
.list-enter-active,
.list-leave-active {
  transition: all 0.25s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.list-move {
  transition: transform 0.25s ease;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3.5rem 2rem;
  color: var(--text-muted);
  text-align: center;
}

.empty-state svg {
  color: var(--border);
}
</style>
