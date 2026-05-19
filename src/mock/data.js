/**
 * Mock 数据模块
 * 模拟后端接口返回的数据
 */

// 当前登录用户
export const currentUser = {
  id: 'u001',
  name: '张三',
  role: 'developer',
}

// 场景列表
export const scenes = [
  { id: 's001', name: '智能客服场景', status: 'enabled', description: '用于客服领域的智能对话场景', createdAt: '2025-01-10' },
  { id: 's002', name: '数据分析场景', status: 'enabled', description: '用于数据报表分析的场景', createdAt: '2025-02-15' },
  { id: 's003', name: '风控决策场景', status: 'enabled', description: '用于金融风险控制的决策场景', createdAt: '2025-03-20' },
  { id: 's004', name: '营销推荐场景', status: 'enabled', description: '用于个性化营销推荐的场景', createdAt: '2025-04-05' },
  { id: 's005', name: '供应链优化场景', status: 'disabled', description: '用于供应链管理的优化场景', createdAt: '2025-05-01' },
]

// 资源池列表
export const resourcePools = [
  { id: 'rp001', name: '生产资源池A', type: 'GPU', capacity: '100核/500G' },
  { id: 'rp002', name: '生产资源池B', type: 'CPU', capacity: '200核/1T' },
  { id: 'rp003', name: '测试资源池', type: 'CPU', capacity: '50核/200G' },
  { id: 'rp004', name: '高性能计算池', type: 'GPU', capacity: '80核/400G' },
]

// 数据库表列表（用于"数据视图申请"）
export const dbTables = [
  { id: 't001', name: 'user_behavior', description: '用户行为日志表' },
  { id: 't002', name: 'order_records', description: '订单记录表' },
  { id: 't003', name: 'product_info', description: '产品信息表' },
  { id: 't004', name: 'customer_profile', description: '客户画像表' },
  { id: 't005', name: 'risk_events', description: '风险事件表' },
]

// 人员列表
export const members = [
  { id: 'u001', name: '张三', department: '技术部', role: '开发工程师' },
  { id: 'u002', name: '李四', department: '产品部', role: '产品经理' },
  { id: 'u003', name: '王五', department: '技术部', role: '架构师' },
  { id: 'u004', name: '赵六', department: '运营部', role: '运营专员' },
  { id: 'u005', name: '陈七', department: '技术部', role: '数据工程师' },
]

// 应用列表（含完整关联信息）
export let applications = [
  {
    id: 'app001',
    appNo: 'APP-20250101-001',
    name: '客服智能助手',
    description: '基于AI的智能客服应用，支持多轮对话',
    sceneId: 's001',
    sceneName: '智能客服场景',
    resourcePoolId: 'rp001',
    resourcePoolName: '生产资源池A',
    status: 'running',
    ownerId: 'u001',
    ownerName: '张三',
    dbTables: ['user_behavior', 'customer_profile'],
    createdAt: '2025-01-15',
    updatedAt: '2025-05-01',
  },
  {
    id: 'app002',
    appNo: 'APP-20250201-002',
    name: '销售数据看板',
    description: '实时展示销售数据的分析看板应用',
    sceneId: 's002',
    sceneName: '数据分析场景',
    resourcePoolId: 'rp002',
    resourcePoolName: '生产资源池B',
    status: 'stopped',
    ownerId: 'u002',
    ownerName: '李四',
    dbTables: ['order_records', 'product_info'],
    createdAt: '2025-02-20',
    updatedAt: '2025-04-15',
  },
  {
    id: 'app003',
    appNo: 'APP-20250301-003',
    name: '信贷风控引擎',
    description: '信贷业务风险控制决策引擎',
    sceneId: 's003',
    sceneName: '风控决策场景',
    resourcePoolId: 'rp004',
    resourcePoolName: '高性能计算池',
    status: 'running',
    ownerId: 'u003',
    ownerName: '王五',
    dbTables: ['risk_events', 'customer_profile'],
    createdAt: '2025-03-25',
    updatedAt: '2025-05-10',
  },
  {
    id: 'app004',
    appNo: 'APP-20250401-004',
    name: '个性化推荐系统',
    description: '基于用户行为的个性化内容推荐',
    sceneId: 's004',
    sceneName: '营销推荐场景',
    resourcePoolId: 'rp001',
    resourcePoolName: '生产资源池A',
    status: 'running',
    ownerId: 'u001',
    ownerName: '张三',
    dbTables: ['user_behavior', 'product_info'],
    createdAt: '2025-04-10',
    updatedAt: '2025-05-12',
  },
  {
    id: 'app005',
    appNo: 'APP-20250501-005',
    name: '库存预测模型',
    description: '基于历史数据的库存需求预测应用',
    sceneId: 's002',
    sceneName: '数据分析场景',
    resourcePoolId: 'rp003',
    resourcePoolName: '测试资源池',
    status: 'stopped',
    ownerId: 'u005',
    ownerName: '陈七',
    dbTables: ['order_records'],
    createdAt: '2025-05-05',
    updatedAt: '2025-05-15',
  },
]

// 哪些用户对哪些应用具有"开发权限"
// key: appId, value: 有权限的用户id数组
export const devPermissions = {
  app001: ['u001', 'u003'],
  app002: ['u002', 'u004'],
  app003: ['u003'],
  app004: ['u001'],
  app005: ['u005'],
}

