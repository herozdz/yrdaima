/**
 * 全局 Pinia Store
 * 管理当前用户信息，供跨组件使用
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchCurrentUser } from '../mock/api.js'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)

  const loadUser = async () => {
    const res = await fetchCurrentUser()
    if (res.code === 200) {
      userInfo.value = res.data
    }
  }

  return { userInfo, loadUser }
})

