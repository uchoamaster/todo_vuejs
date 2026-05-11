# TodoVue
<img width="1897" height="969" alt="image" src="https://github.com/user-attachments/assets/c06d4597-5cde-4c80-ba90-2b3d4b580ec4" />
<img width="1704" height="920" alt="image" src="https://github.com/user-attachments/assets/8af4fff8-41f8-45e6-b17b-9f38fdc3e7d1" />


Aplicacao de lista de tarefas moderna, construida com **Vue 3**, **Pinia**, **Vue Router** e **VueUse**, com suporte a tema claro/escuro e persistencia automatica no `localStorage`.

---

## Como rodar o projeto

```bash
# 1. Instalar as dependencias
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev

# 3. Acessar no navegador
http://localhost:5173
```

---

## Funcionalidades

- Adicionar tarefas com prioridade (Alta / Media / Baixa)
- Marcar/desmarcar tarefas como concluidas
- Editar tarefas com duplo clique ou botao de edicao
- Remover tarefas individualmente
- Limpar todas as tarefas concluidas de uma vez
- Filtrar por: Todas / Pendentes / Concluidas
- Barra de progresso e contador de tarefas em tempo real
- Persistencia automatica no localStorage (dados nao somem ao recarregar)
- Alternancia de tema claro/escuro com um clique
- Animacoes suaves nas entradas e saidas de tarefas

---

## Tecnologias utilizadas

| Tecnologia | Versao | Funcao |
|---|---|---|
| [Vue 3](https://vuejs.org/) | ^3.x | Framework reativo com Composition API |
| [Vite](https://vitejs.dev/) | ^8.x | Bundler ultrarrapido com HMR |
| [Pinia](https://pinia.vuejs.org/) | ^3.x | Gerenciamento de estado global e moderno |
| [Vue Router 4](https://router.vuejs.org/) | ^4.x | Navegacao SPA entre paginas |
| [@vueuse/core](https://vueuse.org/) | ^13.x | Composables: `useDark`, `useLocalStorage`, `useFocus` |

---

## Estrutura do projeto

```
src/
|-- main.js                 # Registra Vue, Pinia e Router
|-- App.vue                 # Componente raiz (Navbar + RouterView)
|-- style.css               # CSS global com variaveis de tema claro/escuro
|
|-- router/
|   |-- index.js            # Rotas: / (Home) e /about (Sobre)
|
|-- stores/
|   |-- todos.js            # Store Pinia com todo o estado e actions
|
|-- components/
|   |-- Navbar.vue          # Barra de navegacao com toggle de tema
|   |-- AddTodo.vue         # Formulario para adicionar tarefas
|   |-- TodoItem.vue        # Item individual com edicao inline
|   |-- TodoFilters.vue     # Abas de filtro + botao limpar concluidas
|   |-- StatsBar.vue        # Contadores e barra de progresso
|
|-- views/
    |-- Home.vue            # Pagina principal com lista de tarefas
    |-- About.vue           # Pagina sobre o projeto e tecnologias
```

---

## Passo a passo do desenvolvimento

### 1. Criacao do projeto com Vite

```bash
npm create vite@latest todo-list -- --template vue
```

O Vite fornece Hot Module Replacement (HMR): qualquer alteracao no codigo reflete
instantaneamente no navegador sem recarregar a pagina. O build de producao gera
arquivos otimizados com code splitting automatico.

---

### 2. Instalacao das dependencias

```bash
npm install pinia vue-router @vueuse/core
```

- **Pinia** -> substitui o Vuex, e o gerenciador oficial do Vue 3. Mais simples, sem mutacoes.
- **Vue Router 4** -> navegacao client-side (SPA) sem refresh de pagina
- **@vueuse/core** -> colecao de +200 composables utilitarios para Vue 3

---

### 3. Configuracao do main.js

O ponto de entrada da aplicacao registra os plugins na instancia do Vue antes de montar:

```js
const app = createApp(App)
app.use(createPinia())   // habilita o estado global
app.use(router)          // habilita a navegacao
app.mount('#app')        // injeta a app no <div id="app"> do index.html
```

---

### 4. Store Pinia com Setup Store (src/stores/todos.js)

A store usa a **sintaxe de Setup Store** (funcao como no script setup), a abordagem
mais moderna e flexivel do Pinia:

```js
export const useTodoStore = defineStore('todos', () => {
  // state: reativo e persistido automaticamente
  const todos = useLocalStorage('vue-todos', [])

  // getters: computed reativos
  const total = computed(() => todos.value.length)
  const pending = computed(() => todos.value.filter(t => !t.done).length)

  // actions: funcoes JavaScript normais
  function addTodo(text, priority) {
    todos.value.push({
      id: crypto.randomUUID(),  // ID unico nativo do browser
      text: text.trim(),
      done: false,
      priority,
      createdAt: new Date().toISOString(),
    })
  }

  return { todos, total, pending, addTodo }
})
```

**Pontos importantes:**
- `useLocalStorage` do VueUse sincroniza o state com o localStorage automaticamente
- `crypto.randomUUID()` gera IDs unicos sem instalar nenhuma biblioteca
- Getters sao `computed()` comuns — sem sintaxe especial como no Vuex
- Actions sao funcoes JavaScript normais — sem `commit` ou `dispatch`

---

### 5. VueUse: Composables modernos

| Composable | Onde | O que faz |
|---|---|---|
| `useLocalStorage` | stores/todos.js | Sincroniza state com localStorage automaticamente |
| `useDark` | Navbar.vue | Detecta/controla tema escuro (classe .dark no html) |
| `useToggle` | Navbar.vue | Cria funcao toggle para alternar valor booleano |
| `useFocus` | AddTodo.vue | Coloca o foco no input automaticamente ao montar |

---

### 6. Componentes

**AddTodo.vue**
- `v-model` + `ref` para controlar o valor do input localmente
- `@submit.prevent` impede o comportamento padrao do formulario (reload)
- `useFocus(inputRef, { initialValue: true })` para foco automatico

**TodoItem.vue**
- `defineProps` recebe o objeto `todo` do componente pai
- Modo de edicao com `v-if`/`v-else` alternando entre `<span>` e `<input>`
- `nextTick` garante que o DOM seja atualizado antes de chamar `.focus()`
- `@dblclick` no texto ativa o modo de edicao com duplo clique

**TodoFilters.vue**
- `v-model` customizado: pai passa `activeFilter`, filho emite `update:activeFilter`
- Lista de filtros com `computed` que inclui contadores reativos

**StatsBar.vue**
- Percentual calculado com `computed`: `(completed / total) * 100`
- Barra de progresso animada com CSS `transition: width 0.4s ease`

---

### 7. Tema Claro/Escuro com CSS Variables

O `useDark` do VueUse adiciona a classe `.dark` no elemento `<html>` automaticamente.
Todo o design usa variaveis CSS que mudam conforme a classe ativa:

```css
:root {
  --bg: #f6f8fa;
  --text: #1f2328;
  --accent: #0969da;
}

.dark {
  --bg: #0d1117;
  --text: #e6edf3;
  --accent: #58a6ff;
}
```

Resultado: trocar o tema nao exige alterar nenhum componente, apenas as variaveis CSS.
O VueUse tambem persiste a preferencia do usuario no localStorage automaticamente.

---

### 8. Animacoes com TransitionGroup

O Vue tem suporte nativo a animacoes de listas com o componente `TransitionGroup`:

```html
<TransitionGroup name="list" tag="ul">
  <TodoItem v-for="todo in visibleTodos" :key="todo.id" :todo="todo" />
</TransitionGroup>
```

```css
.list-enter-from { opacity: 0; transform: translateY(-8px); }
.list-leave-to   { opacity: 0; transform: translateX(20px); }
.list-move       { transition: transform 0.25s ease; }
```

O Vue gerencia entrada, saida e reordenacao automaticamente.

---

## Conceitos aprendidos

| Conceito | Descricao |
|---|---|
| **Composition API** | `setup`, `ref`, `computed`, `onMounted` — forma moderna do Vue 3 |
| **script setup** | Acucar sintatico: sem `return`, sem `export default`, mais limpo |
| **Pinia Setup Store** | Store como composable com `ref`, `computed` e funcoes normais |
| **useLocalStorage** | Persistencia reativa automatica sem watch ou setItem manual |
| **useDark + useToggle** | Tema escuro gerenciado por composable sem boilerplate |
| **useFocus** | Foco automatico em inputs sem `ref` + `onMounted` manual |
| **defineProps + defineEmits** | API de comunicacao entre componentes pai e filho |
| **v-model customizado** | Componente filho recebe prop e emite `update:propName` |
| **TransitionGroup** | Animacoes de lista com entrada, saida e movimento pelo Vue |
| **nextTick** | Aguarda o DOM ser atualizado antes de executar uma acao |
| **CSS Variables + Dark Mode** | Tema trocado por classe CSS sem alterar nenhum componente |
| **crypto.randomUUID()** | IDs unicos nativos do browser sem biblioteca |
