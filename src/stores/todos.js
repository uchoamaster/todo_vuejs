import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import { computed } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  // Estado persistido automaticamente no localStorage via VueUse
  const todos = useLocalStorage('vue-todos', [])

  // Getters computados
  const total = computed(() => todos.value.length)
  const completed = computed(() => todos.value.filter(t => t.done).length)
  const pending = computed(() => todos.value.filter(t => !t.done).length)

  const filtered = (filter) => computed(() => {
    if (filter === 'active') return todos.value.filter(t => !t.done)
    if (filter === 'completed') return todos.value.filter(t => t.done)
    return todos.value
  })

  // Actions
  function addTodo(text, priority = 'medium') {
    todos.value.push({
      id: crypto.randomUUID(),
      text: text.trim(),
      done: false,
      priority,
      createdAt: new Date().toISOString(),
    })
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) todo.done = !todo.done
  }

  function removeTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  function editTodo(id, newText) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) todo.text = newText.trim()
  }

  function clearCompleted() {
    todos.value = todos.value.filter(t => !t.done)
  }

  function reorderTodos(newOrder) {
    todos.value = newOrder
  }

  return {
    todos,
    total,
    completed,
    pending,
    filtered,
    addTodo,
    toggleTodo,
    removeTodo,
    editTodo,
    clearCompleted,
    reorderTodos,
  }
})
