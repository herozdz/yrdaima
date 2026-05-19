/**
 * 全局消息提示工具
 * 简单的 Toast 通知，避免引入重型 UI 库
 */
import { createApp, h, ref } from 'vue'

let toastInstance = null

const ToastComponent = {
  setup() {
    const messages = ref([])

    const addMessage = (msg) => {
      const id = Date.now()
      messages.value.push({ id, ...msg })
      setTimeout(() => {
        messages.value = messages.value.filter(m => m.id !== id)
      }, msg.duration || 3000)
    }

    // 暴露方法供外部调用
    window.__toastAdd = addMessage

    return () =>
      h('div', { style: 'position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;' },
        messages.value.map(msg =>
          h('div', {
            key: msg.id,
            style: `
              padding: 12px 20px;
              border-radius: 8px;
              color: #fff;
              font-size: 14px;
              min-width: 200px;
              max-width: 380px;
              box-shadow: 0 4px 12px rgba(0,0,0,0.15);
              animation: slideIn 0.3s ease;
              background: ${msg.type === 'success' ? '#52c41a' : msg.type === 'error' ? '#ff4d4f' : msg.type === 'warning' ? '#faad14' : '#1677ff'};
            `,
          }, [
            h('span', { style: 'margin-right:8px;font-size:16px;' },
              msg.type === 'success' ? '✓' : msg.type === 'error' ? '✕' : msg.type === 'warning' ? '⚠' : 'ℹ'
            ),
            msg.text,
          ])
        )
      )
  },
}

const initToast = () => {
  if (toastInstance) return
  const div = document.createElement('div')
  document.body.appendChild(div)
  toastInstance = createApp(ToastComponent)
  toastInstance.mount(div)

  // 添加动画样式
  const style = document.createElement('style')
  style.textContent = `@keyframes slideIn { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:translateX(0); } }`
  document.head.appendChild(style)
}

export const message = {
  success: (text, duration = 3000) => { initToast(); window.__toastAdd?.({ type: 'success', text, duration }) },
  error: (text, duration = 4000) => { initToast(); window.__toastAdd?.({ type: 'error', text, duration }) },
  warning: (text, duration = 3500) => { initToast(); window.__toastAdd?.({ type: 'warning', text, duration }) },
  info: (text, duration = 3000) => { initToast(); window.__toastAdd?.({ type: 'info', text, duration }) },
}

