<template>
  <!-- AI Chat Floating Button -->
  <button
    @click="ui.toggleAiPanel()"
    class="ai-fab"
    :class="{ 'ai-fab--active': ui.isAiPanelOpen }"
    title="Agente IA"
  >
    <span class="ai-fab__ring" />
    <i class="fas fa-robot text-white text-xl" />
  </button>

  <!-- Sliding Panel -->
  <Transition name="slide-panel">
    <div v-if="ui.isAiPanelOpen" class="ai-panel">

      <!-- Panel Header -->
      <div class="ai-panel__header">
        <div class="flex items-center gap-3">
          <div class="ai-panel__avatar">
            <i class="fas fa-robot text-white text-base" />
          </div>
          <div>
            <p class="text-sm font-semibold text-white">Agente IA</p>
            <span class="flex items-center gap-1 text-[11px] text-green-300">
              <span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
              Online
            </span>
          </div>
        </div>
        <button @click="ui.closeAiPanel()" class="ai-panel__close">
          <i class="fas fa-times" />
        </button>
      </div>

      <!-- Messages -->
      <div ref="messagesEl" class="ai-panel__messages">
        <!-- Welcome bubble -->
        <div v-if="messages.length === 0" class="ai-bubble ai-bubble--bot">
          <i class="fas fa-robot text-[#25D366] mr-2 text-xs" />
          <span>Olá! Sou o Agente IA do EcoLead. Como posso te ajudar hoje?</span>
        </div>

        <template v-for="(msg, i) in messages" :key="i">
          <div :class="msg.from === 'user' ? 'ai-bubble ai-bubble--user' : 'ai-bubble ai-bubble--bot'">
            <i v-if="msg.from === 'bot'" class="fas fa-robot text-[#25D366] mr-2 text-xs" />
            <span>{{ msg.text }}</span>
          </div>
        </template>

        <!-- Typing indicator -->
        <div v-if="isTyping" class="ai-bubble ai-bubble--bot">
          <span class="typing-dot" /><span class="typing-dot" /><span class="typing-dot" />
        </div>
      </div>

      <!-- Input -->
      <div class="ai-panel__input-area">
        <input
          v-model="inputText"
          type="text"
          placeholder="Digite sua mensagem..."
          class="ai-panel__input"
          @keydown.enter="sendMessage"
        />
        <button @click="sendMessage" class="ai-panel__send" :disabled="!inputText.trim()">
          <i class="fas fa-paper-plane" />
        </button>
      </div>

    </div>
  </Transition>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { useUiStore } from '@/stores/uiStore'

const ui = useUiStore()
const inputText = ref('')
const isTyping = ref(false)
const messagesEl = ref(null)
const messages = ref([])

// Fake AI responses for demo
const fakeResponses = [
  'Entendido! Estou analisando os dados dos seus leads...',
  'Com base no funil atual, você tem 28% de taxa de conversão. Quer que eu detalhe por canal?',
  'Identifiquei 14 leads parados há mais de 7 dias. Deseja que eu gere um relatório?',
  'Posso automatizar o follow-up para os leads recentes. Basta confirmar!',
  'Seus melhores horários de conversão são entre 10h e 14h. Vou priorizar contatos nesse período.',
]
let responseIndex = 0

async function sendMessage() {
  const text = inputText.value.trim()
  if (!text) return

  messages.value.push({ from: 'user', text })
  inputText.value = ''
  await scrollToBottom()

  isTyping.value = true
  await new Promise(r => setTimeout(r, 1200))
  isTyping.value = false

  const reply = fakeResponses[responseIndex % fakeResponses.length]
  responseIndex++
  messages.value.push({ from: 'bot', text: reply })
  await scrollToBottom()
}

async function scrollToBottom() {
  await nextTick()
  if (messagesEl.value) {
    messagesEl.value.scrollTop = messagesEl.value.scrollHeight
  }
}

watch(() => ui.isAiPanelOpen, (open) => {
  if (open) scrollToBottom()
})
</script>

<style scoped>
/* ── FAB Button ─────────────────────────────────────── */
.ai-fab {
  position: fixed;
  right: 1.25rem;
  bottom: 1.5rem;
  z-index: 60;
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #014b14, #25D366);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
  transition: transform 0.2s, box-shadow 0.2s;
  border: none;
  outline: none;
}
.ai-fab:hover {
  transform: scale(1.08);
  box-shadow: 0 6px 28px rgba(37, 211, 102, 0.55);
}
.ai-fab--active {
  background: linear-gradient(135deg, #333, #555);
  box-shadow: 0 4px 16px rgba(0,0,0,0.3);
}
.ai-fab__ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid rgba(37, 211, 102, 0.5);
  animation: ping 2s cubic-bezier(0,0,0.2,1) infinite;
}
@keyframes ping {
  0% { transform: scale(1); opacity: 0.6; }
  70%, 100% { transform: scale(1.55); opacity: 0; }
}

/* ── Slide transition ───────────────────────────────── */
.slide-panel-enter-active,
.slide-panel-leave-active {
  transition: transform 0.28s cubic-bezier(0.4,0,0.2,1), opacity 0.22s;
}
.slide-panel-enter-from,
.slide-panel-leave-to {
  transform: translateX(110%);
  opacity: 0;
}

/* ── Panel ──────────────────────────────────────────── */
.ai-panel {
  position: fixed;
  right: 1rem;
  bottom: 5.5rem;
  width: 22rem;
  max-height: 70vh;
  background: white;
  border-radius: 1.25rem;
  box-shadow: 0 20px 60px rgba(0,0,0,0.18);
  z-index: 59;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
html.dark .ai-panel {
  background: #1f2937;
}

.ai-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem 1rem;
  background: linear-gradient(135deg, #011f08, #014b14);
}
.ai-panel__avatar {
  width: 2rem;
  height: 2rem;
  background: rgba(255,255,255,0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ai-panel__close {
  background: rgba(255,255,255,0.12);
  border: none;
  color: white;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.75rem;
  transition: background 0.15s;
}
.ai-panel__close:hover { background: rgba(255,255,255,0.22); }

.ai-panel__messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  min-height: 200px;
  max-height: calc(70vh - 130px);
}

.ai-bubble {
  max-width: 85%;
  padding: 0.55rem 0.85rem;
  border-radius: 1rem;
  font-size: 0.8125rem;
  line-height: 1.45;
}
.ai-bubble--bot {
  align-self: flex-start;
  background: #f0fdf4;
  color: #14532d;
  border-bottom-left-radius: 0.25rem;
}
html.dark .ai-bubble--bot {
  background: #14532d;
  color: #bbf7d0;
}
.ai-bubble--user {
  align-self: flex-end;
  background: linear-gradient(135deg, #014b14, #25D366);
  color: white;
  border-bottom-right-radius: 0.25rem;
}

/* Typing dots */
.typing-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin: 0 2px;
  background: #25D366;
  border-radius: 50%;
  animation: bounce 1.2s infinite;
}
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-6px); }
}

.ai-panel__input-area {
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid #f0f2f4;
}
html.dark .ai-panel__input-area { border-top-color: #374151; }

.ai-panel__input {
  flex: 1;
  border: 1px solid #e5e7eb;
  border-radius: 2rem;
  padding: 0.45rem 0.875rem;
  font-size: 0.8125rem;
  outline: none;
  transition: border-color 0.15s;
  background: transparent;
  color: inherit;
}
html.dark .ai-panel__input { border-color: #374151; }
.ai-panel__input:focus { border-color: #25D366; }

.ai-panel__send {
  width: 2.25rem;
  height: 2.25rem;
  background: linear-gradient(135deg, #014b14, #25D366);
  border: none;
  border-radius: 50%;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.75rem;
  transition: opacity 0.15s;
}
.ai-panel__send:disabled { opacity: 0.45; cursor: default; }
.ai-panel__send:not(:disabled):hover { opacity: 0.88; }
</style>

