<template>
  <li class="todo-item" :class="{ done: todo.done, [`priority-${todo.priority}`]: true }">
    <button class="check-btn" @click="store.toggleTodo(todo.id)" :aria-label="todo.done ? 'Desmarcar' : 'Concluir'">
      <svg v-if="todo.done" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd"/>
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
        <circle cx="12" cy="12" r="9"/>
      </svg>
    </button>

    <div class="todo-body">
      <template v-if="editing">
        <input
          v-model="editText"
          class="edit-input"
          @keyup.enter="saveEdit"
          @keyup.escape="cancelEdit"
          @blur="saveEdit"
          ref="editInputRef"
          maxlength="200"
        />
      </template>
      <template v-else>
        <span class="todo-text" @dblclick="startEdit">{{ todo.text }}</span>
        <span class="priority-badge" :class="todo.priority">
          {{ priorityLabel[todo.priority] }}
        </span>
      </template>
    </div>

    <div class="actions">
      <button v-if="!editing" class="action-btn edit" @click="startEdit" title="Editar">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
          <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z"/>
        </svg>
      </button>
      <button class="action-btn delete" @click="store.removeTodo(todo.id)" title="Remover">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
          <path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clip-rule="evenodd"/>
        </svg>
      </button>
    </div>
  </li>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useTodoStore } from '../stores/todos'

const props = defineProps({
  todo: { type: Object, required: true },
})

const store = useTodoStore()
const editing = ref(false)
const editText = ref('')
const editInputRef = ref(null)

const priorityLabel = { low: '🟢 Baixa', medium: '🟡 Média', high: '🔴 Alta' }

async function startEdit() {
  if (props.todo.done) return
  editing.value = true
  editText.value = props.todo.text
  await nextTick()
  editInputRef.value?.focus()
  editInputRef.value?.select()
}

function saveEdit() {
  if (editText.value.trim()) {
    store.editTodo(props.todo.id, editText.value)
  }
  editing.value = false
}

function cancelEdit() {
  editing.value = false
}
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-left: 4px solid transparent;
  border-radius: 12px;
  transition: border-color 0.2s, box-shadow 0.2s, opacity 0.2s;
  animation: slideIn 0.2s ease;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

.todo-item.priority-high { border-left-color: #f85149; }
.todo-item.priority-medium { border-left-color: #d29922; }
.todo-item.priority-low { border-left-color: #3fb950; }

.todo-item.done {
  opacity: 0.55;
}

.todo-item:hover {
  box-shadow: 0 2px 12px rgba(0,0,0,0.15);
}

.check-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-muted);
  padding: 0;
  display: flex;
  flex-shrink: 0;
  transition: color 0.2s;
}

.check-btn:hover { color: var(--accent); }
.todo-item.done .check-btn { color: #3fb950; }

.todo-body {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.todo-text {
  font-size: 0.95rem;
  color: var(--text);
  word-break: break-word;
  cursor: pointer;
  line-height: 1.5;
  transition: color 0.2s;
}

.todo-item.done .todo-text {
  text-decoration: line-through;
  color: var(--text-muted);
}

.priority-badge {
  font-size: 0.72rem;
  padding: 0.15rem 0.5rem;
  border-radius: 20px;
  white-space: nowrap;
  background: var(--bg-hover);
}

.edit-input {
  flex: 1;
  padding: 0.3rem 0.6rem;
  background: var(--bg);
  border: 1.5px solid var(--accent);
  border-radius: 6px;
  color: var(--text);
  font-size: 0.95rem;
  outline: none;
  min-width: 0;
}

.actions {
  display: flex;
  gap: 0.25rem;
  opacity: 0;
  transition: opacity 0.2s;
}

.todo-item:hover .actions {
  opacity: 1;
}

.action-btn {
  background: none;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0.3rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  color: var(--text-muted);
  transition: background 0.2s, color 0.2s;
}

.action-btn.edit:hover { background: var(--bg-hover); color: var(--accent); }
.action-btn.delete:hover { background: rgba(248,81,73,0.1); color: #f85149; }
</style>
