/**
 * Mock API 服务层
 * 模拟异步接口请求，统一返回 { code, message, data } 格式
 */
import {
  applications,
  scenes,
  resourcePools,
  dbTables,
  members,
  devPermissions,
  currentUser,
} from './data.js'

// 模拟网络延迟
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

// 统一响应格式
const success = (data, message = 'success') => ({ code: 200, message, data })
const fail = (message, code = 400) => ({ code, message, data: null })

// ===================== 应用相关 =====================

/**
 * 获取应用列表（支持多维度聚合查询）
 * @param {Object} payload - 查询条件
 * @param {string} payload.keyword - 应用名称关键词
 * @param {string} payload.sceneName - 场景名称（穿透查询）
 * @param {string} payload.ownerName - 负责人姓名（穿透查询）
 * @param {string} payload.status - 状态筛选
 */
export const fetchApplications = async (payload = {}) => {
  await delay()
  let list = [...applications]

  const { keyword, sceneName, ownerName, status } = payload

  // 按应用名称关键词过滤
  if (keyword) {
    list = list.filter(app =>
      app.name.includes(keyword) || app.appNo.includes(keyword)
    )
  }
  // 穿透查询：通过场景名称反向检索应用
  if (sceneName) {
    list = list.filter(app => app.sceneName.includes(sceneName))
  }
  // 穿透查询：通过负责人姓名反向检索应用
  if (ownerName) {
    list = list.filter(app => app.ownerName.includes(ownerName))
  }
  // 状态过滤
  if (status) {
    list = list.filter(app => app.status === status)
  }

  return success({ list, total: list.length })
}

/**
 * 新建应用
 */
export const createApplication = async (formData) => {
  await delay(500)
  const newApp = {
    id: `app${Date.now()}`,
    appNo: `APP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(applications.length + 1).padStart(3, '0')}`,
    ...formData,
    status: 'stopped',
    createdAt: new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString().slice(0, 10),
  }
  applications.push(newApp)
  return success(newApp, '应用创建成功')
}

/**
 * 删除应用
 */
export const deleteApplication = async (appId) => {
  await delay()
  const idx = applications.findIndex(a => a.id === appId)
  if (idx === -1) return fail('应用不存在')
  applications.splice(idx, 1)
  return success(null, '删除成功')
}

/**
 * 检验用户是否具有该应用的开发权限
 * @param {string} appId - 应用ID
 * @returns 鉴权结果
 */
export const checkDevPermission = async (appId) => {
  await delay(200)
  const allowedUsers = devPermissions[appId] || []
  const hasPermission = allowedUsers.includes(currentUser.id)
  return success({ hasPermission, userId: currentUser.id })
}

/**
 * 提交数据视图申请
 */
export const submitDataViewApplication = async (formData) => {
  await delay(600)
  console.log('[Mock] 数据视图申请已提交:', formData)
  return success(null, '申请已提交，请等待审批')
}

// ===================== 场景相关 =====================

/**
 * 获取场景列表
 */
export const fetchScenes = async (keyword = '') => {
  await delay()
  let list = [...scenes]
  if (keyword) {
    list = list.filter(s => s.name.includes(keyword))
  }
  return success({ list, total: list.length })
}

/**
 * 禁用场景（核心：逆向约束拦截）
 * 若该场景已被应用绑定，则拦截并返回错误信息
 */
export const disableScene = async (sceneId) => {
  await delay(300)

  // 查找绑定了该场景的应用
  const boundApps = applications.filter(app => app.sceneId === sceneId)
  if (boundApps.length > 0) {
    const appNames = boundApps.map(a => a.name).join('、')
    return fail(
      `该场景已绑定应用（应用名称：${appNames}），无法禁用，请先解除绑定`,
      403
    )
  }

  // 无绑定，执行禁用
  const scene = scenes.find(s => s.id === sceneId)
  if (scene) scene.status = 'disabled'
  return success(null, '场景已禁用')
}

/**
 * 启用场景
 */
export const enableScene = async (sceneId) => {
  await delay()
  const scene = scenes.find(s => s.id === sceneId)
  if (scene) scene.status = 'enabled'
  return success(null, '场景已启用')
}

// ===================== 资源池相关 =====================

/**
 * 获取资源池列表（支持关键词搜索）
 */
export const fetchResourcePools = async (keyword = '') => {
  await delay()
  let list = [...resourcePools]
  if (keyword) {
    list = list.filter(rp => rp.name.includes(keyword))
  }
  return success({ list })
}

// ===================== 其他辅助 =====================

/**
 * 获取数据库表列表
 */
export const fetchDbTables = async () => {
  await delay()
  return success({ list: dbTables })
}

/**
 * 获取人员列表
 */
export const fetchMembers = async () => {
  await delay()
  return success({ list: members })
}

/**
 * 获取当前登录用户信息
 */
export const fetchCurrentUser = async () => {
  await delay(100)
  return success(currentUser)
}

