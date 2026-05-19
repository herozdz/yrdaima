<template>
  <div>
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card stat-blue">
        <div class="stat-card-val">{{ stats.total }}</div>
        <div class="stat-card-label">应用总数</div>
      </div>
      <div class="stat-card stat-green">
        <div class="stat-card-val">{{ stats.running }}</div>
        <div class="stat-card-label">运行中</div>
      </div>
      <div class="stat-card stat-orange">
        <div class="stat-card-val">{{ stats.stopped }}</div>
        <div class="stat-card-label">已停止</div>
      </div>
      <div class="stat-card stat-red">
        <div class="stat-card-val">{{ stats.scenes }}</div>
        <div class="stat-card-label">关联场景数</div>
      </div>
    </div>

    <!-- 主内容卡片 -->
    <div class="card">
      <!-- 搜索区 -->
      <div style="padding: 20px 24px; border-bottom: 1px solid #f0f0f0;">
        <div class="search-bar">
          <div class="search-item">
            <span class="search-label">应用名称/编号</span>
            <input v-model="filters.keyword" class="search-input" placeholder="搜索应用名称或编号" @input="onSearch" />
          </div>
          <div class="search-item">
            <span class="search-label">场景名称（穿透查询）</span>
            <input v-model="filters.sceneName" class="search-input" placeholder="按场景名称搜索" @input="onSearch" />
          </div>
          <div class="search-item">
            <span class="search-label">负责人姓名（穿透查询）</span>
            <input v-model="filters.ownerName" class="search-input" placeholder="按负责人搜索" @input="onSearch" />
          </div>
          <div class="search-item">
            <span class="search-label">状态</span>
            <select v-model="filters.status" class="search-input" @change="onSearch">
              <option value="">全部状态</option>
              <option value="running">运行中</option>
              <option value="stopped">已停止</option>
            </select>
          </div>
          <div style="display:flex;gap:8px;align-items:flex-end;">
            <button class="btn btn-primary" @click="onSearch">🔍 查询</button>
            <button class="btn btn-default" @click="onReset">↺ 重置</button>
          </div>
        </div>

        <!-- 查询 Payload 展示 -->
        <div v-if="showPayload" class="alert alert-info" style="margin-top:12px;margin-bottom:0;">
          <span>📋</span>
          <div>
            <div style="font-weight:600;margin-bottom:4px;">查询 Payload（发送至后端）：</div>
            <code style="font-size:12px;white-space:pre-wrap;">{{ JSON.stringify(queryPayload, null, 2) }}</code>
          </div>
        </div>
      </div>

      <!-- 操作栏 -->
      <div style="padding: 16px 24px; display:flex; align-items:center; justify-content:space-between;">
        <div style="font-size:13px; color:#8c8c8c;">
          共 <strong style="color:#1677ff;">{{ appList.length }}</strong> 条记录
        </div>
        <button class="btn btn-primary" @click="openCreateModal">
          ＋ 新建应用
        </button>
      </div>

      <!-- 表格 -->
      <div class="table-wrapper" style="padding: 0 24px 24px;">
        <div v-if="loading" style="text-align:center;padding:40px 0;color:#8c8c8c;">
          <span class="loading" style="width:24px;height:24px;margin-right:8px;"></span> 加载中...
        </div>
        <template v-else>
          <table class="data-table" v-if="appList.length > 0">
            <thead>
              <tr>
                <th>应用编号</th>
                <th>应用名称</th>
                <th>关联场景</th>
                <th>资源池</th>
                <th>负责人</th>
                <th>状态</th>
                <th>创建时间</th>
                <th style="min-width:200px;">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="app in appList" :key="app.id">
                <td>
                  <span style="font-family:monospace;color:#1677ff;font-size:12px;">{{ app.appNo }}</span>
                </td>
                <td>
                  <div style="font-weight:600;color:#1a1a2e;">{{ app.name }}</div>
                  <div style="font-size:12px;color:#8c8c8c;margin-top:2px;">{{ app.description }}</div>
                </td>
                <td>
                  <span class="tag tag-blue">🎯 {{ app.sceneName }}</span>
                </td>
                <td>
                  <span class="tag tag-default">🖥 {{ app.resourcePoolName }}</span>
                </td>
                <td>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <div style="width:24px;height:24px;border-radius:50%;background:#e6f4ff;color:#1677ff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;">
                      {{ app.ownerName[0] }}
                    </div>
                    {{ app.ownerName }}
                  </div>
                </td>
                <td>
                  <span :class="['tag', app.status === 'running' ? 'tag-success' : 'tag-default']">
                    {{ app.status === 'running' ? '● 运行中' : '○ 已停止' }}
                  </span>
                </td>
                <td style="color:#8c8c8c;font-size:12px;">{{ app.createdAt }}</td>
                <td>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="btn btn-primary btn-sm" @click="handleGoDev(app)" :disabled="devLoading === app.id">
                      <span v-if="devLoading === app.id" class="loading"></span>
                      <span v-else>🚀</span>
                      去开发
                    </button>
                    <button class="btn btn-default btn-sm" @click="viewDetail(app)">详情</button>
                    <button class="btn btn-danger btn-sm" @click="handleDelete(app)">删除</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-else class="empty-state">
            <div class="empty-icon">📭</div>
            <div class="empty-text">暂无应用数据，点击"新建应用"创建第一个应用</div>
          </div>
        </template>
      </div>
    </div>

    <!-- ======== 新建应用弹窗 ======== -->
    <div class="modal-overlay" v-if="showCreateModal" @click.self="showCreateModal = false">
      <div class="modal-box" style="width:600px;">
        <div class="modal-header">
          <span class="modal-title">➕ 新建应用</span>
          <button class="modal-close" @click="showCreateModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-item">
            <label class="form-label required">应用名称</label>
            <input v-model="createForm.name" class="form-input" placeholder="请输入应用名称" />
          </div>
          <div class="form-item">
            <label class="form-label">应用描述</label>
            <textarea v-model="createForm.description" class="form-textarea" placeholder="请输入应用描述"></textarea>
          </div>

          <!-- 关联场景选择 -->
          <div class="form-item">
            <label class="form-label required">关联场景</label>
            <div class="inline-search">
              <input v-model="sceneKeyword" class="search-input" placeholder="输入场景名称搜索..." @input="searchScenes" />
              <button class="btn btn-default btn-sm" @click="searchScenes">搜索</button>
            </div>
            <div class="select-list" v-if="filteredScenes.length > 0">
              <div
                v-for="s in filteredScenes"
                :key="s.id"
                :class="['select-list-item', createForm.sceneId === s.id ? 'selected' : '']"
                @click="selectScene(s)"
              >
                <div class="select-radio"></div>
                <div>
                  <div class="select-item-name">{{ s.name }}</div>
                  <div class="select-item-sub">{{ s.description }} · 状态：{{ s.status === 'enabled' ? '✓ 启用' : '✕ 禁用' }}</div>
                </div>
              </div>
            </div>
            <div v-else style="text-align:center;padding:20px;color:#bfbfbf;font-size:13px;">
              无匹配场景
            </div>
            <div class="selected-display" v-if="createForm.sceneName">
              ✓ 已选择场景：<strong>{{ createForm.sceneName }}</strong>
            </div>
          </div>

          <!-- 关联资源池选择 -->
          <div class="form-item">
            <label class="form-label required">关联资源池</label>
            <div class="inline-search">
              <input v-model="poolKeyword" class="search-input" placeholder="输入资源池名称搜索..." @input="searchPools" />
              <button class="btn btn-default btn-sm" @click="searchPools">搜索</button>
            </div>
            <div class="select-list" v-if="filteredPools.length > 0">
              <div
                v-for="p in filteredPools"
                :key="p.id"
                :class="['select-list-item', createForm.resourcePoolId === p.id ? 'selected' : '']"
                @click="selectPool(p)"
              >
                <div class="select-radio"></div>
                <div>
                  <div class="select-item-name">{{ p.name }}</div>
                  <div class="select-item-sub">类型：{{ p.type }} · 容量：{{ p.capacity }}</div>
                </div>
              </div>
            </div>
            <div class="selected-display" v-if="createForm.resourcePoolName">
              ✓ 已选择资源池：<strong>{{ createForm.resourcePoolName }}</strong>
            </div>
          </div>

          <!-- 负责人 -->
          <div class="form-item">
            <label class="form-label required">负责人</label>
            <select v-model="createForm.ownerId" class="form-select" @change="onOwnerChange">
              <option value="">请选择负责人</option>
              <option v-for="m in memberList" :key="m.id" :value="m.id">{{ m.name }} - {{ m.department }}</option>
            </select>
          </div>

          <!-- 关联数据库表 -->
          <div class="form-item">
            <label class="form-label">关联数据库表</label>
            <div class="checkbox-group">
              <label class="checkbox-item" v-for="t in dbTableList" :key="t.id">
                <input type="checkbox" :value="t.name" v-model="createForm.dbTables" />
                {{ t.name }}
                <span style="color:#8c8c8c;font-size:11px;">({{ t.description }})</span>
              </label>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-default" @click="showCreateModal = false">取消</button>
          <button class="btn btn-primary" @click="handleCreate" :disabled="createLoading">
            <span v-if="createLoading" class="loading"></span>
            确认创建
          </button>
        </div>
      </div>
    </div>

    <!-- ======== 详情弹窗 ======== -->
    <div class="modal-overlay" v-if="showDetailModal" @click.self="showDetailModal = false">
      <div class="modal-box">
        <div class="modal-header">
          <span class="modal-title">📋 应用详情</span>
          <button class="modal-close" @click="showDetailModal = false">✕</button>
        </div>
        <div class="modal-body" v-if="currentApp">
          <div class="info-row"><span class="info-label">应用编号</span><span class="info-value" style="color:#1677ff;font-family:monospace;">{{ currentApp.appNo }}</span></div>
          <div class="info-row"><span class="info-label">应用名称</span><span class="info-value">{{ currentApp.name }}</span></div>
          <div class="info-row"><span class="info-label">应用描述</span><span class="info-value">{{ currentApp.description }}</span></div>
          <div class="info-row"><span class="info-label">关联场景</span><span class="info-value"><span class="tag tag-blue">{{ currentApp.sceneName }}</span></span></div>
          <div class="info-row"><span class="info-label">资源池</span><span class="info-value">{{ currentApp.resourcePoolName }}</span></div>
          <div class="info-row"><span class="info-label">负责人</span><span class="info-value">{{ currentApp.ownerName }}</span></div>
          <div class="info-row">
            <span class="info-label">状态</span>
            <span class="info-value">
              <span :class="['tag', currentApp.status === 'running' ? 'tag-success' : 'tag-default']">
                {{ currentApp.status === 'running' ? '运行中' : '已停止' }}
              </span>
            </span>
          </div>
          <div class="info-row">
            <span class="info-label">关联数据表</span>
            <span class="info-value">
              <span v-for="t in currentApp.dbTables" :key="t" class="tag tag-blue" style="margin-right:4px;">{{ t }}</span>
            </span>
          </div>
          <div class="info-row"><span class="info-label">创建时间</span><span class="info-value">{{ currentApp.createdAt }}</span></div>
          <div class="info-row"><span class="info-label">更新时间</span><span class="info-value">{{ currentApp.updatedAt }}</span></div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-default" @click="showDetailModal = false">关闭</button>
        </div>
      </div>
    </div>

    <!-- ======== 数据视图申请抽屉（无权限时弹出） ======== -->
    <div v-if="showDataViewDrawer">
      <div class="drawer-overlay" @click="showDataViewDrawer = false"></div>
      <div class="drawer-box">
        <div class="drawer-header">
          <span class="drawer-title">📝 数据视图申请</span>
          <button class="modal-close" @click="showDataViewDrawer = false">✕</button>
        </div>
        <div class="drawer-body">
          <!-- 无权限说明 -->
          <div class="alert alert-warning">
            <span>⚠️</span>
            <span>您当前没有该应用的<strong>开发权限</strong>，请填写数据视图申请，提交审批后将获得访问权限。</span>
          </div>

          <!-- 自动回显应用信息 -->
          <div style="background:#f8fbff;border-radius:8px;padding:16px;margin-bottom:20px;border:1px solid #e6f0ff;">
            <div style="font-size:13px;font-weight:600;color:#1677ff;margin-bottom:12px;">📋 申请应用信息（自动回显）</div>
            <div class="info-row"><span class="info-label">应用编号</span><span class="info-value" style="color:#1677ff;font-family:monospace;">{{ dataViewForm.appNo }}</span></div>
            <div class="info-row"><span class="info-label">应用名称</span><span class="info-value">{{ dataViewForm.appName }}</span></div>
            <div class="info-row">
              <span class="info-label">关联数据表</span>
              <span class="info-value">
                <span v-for="t in dataViewForm.dbTables" :key="t" class="tag tag-blue" style="margin-right:4px;margin-bottom:4px;">{{ t }}</span>
              </span>
            </div>
          </div>

          <hr class="divider" />

          <!-- 申请人补充信息 -->
          <div class="form-item">
            <label class="form-label required">申请权限类型</label>
            <select v-model="dataViewForm.permissionType" class="form-select">
              <option value="">请选择权限类型</option>
              <option value="read">只读权限</option>
              <option value="write">读写权限</option>
              <option value="develop">开发权限</option>
            </select>
          </div>

          <div class="form-item">
            <label class="form-label required">使用时限</label>
            <select v-model="dataViewForm.duration" class="form-select">
              <option value="">请选择使用时限</option>
              <option value="7d">7 天</option>
              <option value="30d">30 天</option>
              <option value="90d">90 天</option>
              <option value="permanent">长期</option>
            </select>
          </div>

          <div class="form-item">
            <label class="form-label required">申请原因</label>
            <textarea v-model="dataViewForm.reason" class="form-textarea" placeholder="请详细描述申请该权限的业务原因（不少于20字）" rows="4"></textarea>
          </div>

          <div class="form-item">
            <label class="form-label">数据使用说明</label>
            <textarea v-model="dataViewForm.usage" class="form-textarea" placeholder="请描述数据使用方式及目的" rows="3"></textarea>
          </div>

          <div class="alert alert-info">
            <span>ℹ️</span>
            <span>提交后将进入审批流程，审批人：<strong>应用负责人 → 数据安全团队</strong>，预计 1-3 个工作日完成审批。</span>
          </div>
        </div>
        <div class="drawer-footer">
          <button class="btn btn-default" @click="showDataViewDrawer = false">取消</button>
          <button class="btn btn-primary" @click="handleSubmitDataView" :disabled="dataViewLoading">
            <span v-if="dataViewLoading" class="loading"></span>
            提交申请
          </button>
        </div>
      </div>
    </div>

    <!-- ======== 删除确认弹窗 ======== -->
    <div class="modal-overlay" v-if="showDeleteModal" @click.self="showDeleteModal = false">
      <div class="modal-box" style="width:400px;">
        <div class="modal-header">
          <span class="modal-title">⚠️ 确认删除</span>
          <button class="modal-close" @click="showDeleteModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="alert alert-error">
            <span>🗑️</span>
            <span>您确定要删除应用 <strong>「{{ deleteTarget?.name }}」</strong> 吗？此操作不可恢复。</span>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-default" @click="showDeleteModal = false">取消</button>
          <button class="btn btn-danger" @click="confirmDelete" :disabled="deleteLoading">
            <span v-if="deleteLoading" class="loading"></span>
            确认删除
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import {
  fetchApplications,
  createApplication,
  deleteApplication,
  checkDevPermission,
  submitDataViewApplication,
  fetchScenes,
  fetchResourcePools,
  fetchDbTables,
  fetchMembers,
} from '../mock/api.js'
import { message } from '../utils/message.js'

// ======================== 状态 ========================
const loading = ref(false)
const appList = ref([])

// 筛选条件
const filters = reactive({ keyword: '', sceneName: '', ownerName: '', status: '' })
const showPayload = ref(false)
const queryPayload = ref({})

// 统计数据
const stats = computed(() => ({
  total:   appList.value.length,
  running: appList.value.filter(a => a.status === 'running').length,
  stopped: appList.value.filter(a => a.status === 'stopped').length,
  scenes:  new Set(appList.value.map(a => a.sceneId)).size,
}))

// ======================== 查询 ========================

/**
 * 构建聚合查询 Payload（模拟向后端发送多实体关联查询）
 * 设计思路：前端将筛选条件结构化，后端可据此进行连表查询
 */
const buildPayload = () => {
  const payload = {
    pagination: { page: 1, pageSize: 20 },
    filters: {
      // 主实体（应用）字段过滤
      application: {},
      // 穿透查询（跨实体）
      relations: {},
    },
  }
  if (filters.keyword)   payload.filters.application.keyword = filters.keyword
  if (filters.status)    payload.filters.application.status  = filters.status
  // 穿透查询：通过关联实体的字段反向找应用
  if (filters.sceneName) payload.filters.relations.sceneName = filters.sceneName
  if (filters.ownerName) payload.filters.relations.ownerName = filters.ownerName
  return payload
}

const onSearch = async () => {
  loading.value = true
  const payload = buildPayload()
  // 仅当有任意筛选条件时展示 Payload
  const hasFilter = Object.values(filters).some(v => v !== '')
  showPayload.value = hasFilter
  queryPayload.value = hasFilter ? payload : {}

  const res = await fetchApplications({
    keyword:   filters.keyword,
    sceneName: filters.sceneName,
    ownerName: filters.ownerName,
    status:    filters.status,
  })
  if (res.code === 200) {
    appList.value = res.data.list
  }
  loading.value = false
}

const onReset = () => {
  Object.assign(filters, { keyword: '', sceneName: '', ownerName: '', status: '' })
  showPayload.value = false
  onSearch()
}

// ======================== 新建应用 ========================
const showCreateModal = ref(false)
const createLoading   = ref(false)
const createForm = reactive({
  name: '', description: '',
  sceneId: '', sceneName: '',
  resourcePoolId: '', resourcePoolName: '',
  ownerId: '', ownerName: '',
  dbTables: [],
})

// 场景搜索
const sceneKeyword  = ref('')
const sceneList     = ref([])
const filteredScenes = ref([])

const searchScenes = async () => {
  const res = await fetchScenes(sceneKeyword.value)
  if (res.code === 200) filteredScenes.value = res.data.list
}

const selectScene = (s) => {
  createForm.sceneId   = s.id
  createForm.sceneName = s.name
}

// 资源池搜索
const poolKeyword   = ref('')
const filteredPools = ref([])

const searchPools = async () => {
  const res = await fetchResourcePools(poolKeyword.value)
  if (res.code === 200) filteredPools.value = res.data.list
}

const selectPool = (p) => {
  createForm.resourcePoolId   = p.id
  createForm.resourcePoolName = p.name
}

// 成员 & 数据表
const memberList  = ref([])
const dbTableList = ref([])

const onOwnerChange = () => {
  const m = memberList.value.find(m => m.id === createForm.ownerId)
  createForm.ownerName = m ? m.name : ''
}

const openCreateModal = async () => {
  // 重置表单
  Object.assign(createForm, {
    name: '', description: '',
    sceneId: '', sceneName: '',
    resourcePoolId: '', resourcePoolName: '',
    ownerId: '', ownerName: '',
    dbTables: [],
  })
  sceneKeyword.value = ''
  poolKeyword.value  = ''
  showCreateModal.value = true
  // 预加载数据
  const [s, p, m, t] = await Promise.all([
    fetchScenes(), fetchResourcePools(), fetchMembers(), fetchDbTables(),
  ])
  filteredScenes.value = s.data.list
  filteredPools.value  = p.data.list
  memberList.value     = m.data.list
  dbTableList.value    = t.data.list
}

const handleCreate = async () => {
  if (!createForm.name)           return message.warning('请输入应用名称')
  if (!createForm.sceneId)        return message.warning('请选择关联场景')
  if (!createForm.resourcePoolId) return message.warning('请选择关联资源池')
  if (!createForm.ownerId)        return message.warning('请选择负责人')

  createLoading.value = true
  const res = await createApplication({ ...createForm })
  createLoading.value = false

  if (res.code === 200) {
    message.success('应用创建成功！')
    showCreateModal.value = false
    onSearch()
  } else {
    message.error(res.message)
  }
}

// ======================== 去开发（权限路由）========================
const devLoading = ref(null)
const showDataViewDrawer = ref(false)
const dataViewLoading    = ref(false)
const dataViewForm = reactive({
  appNo: '', appName: '', dbTables: [],
  permissionType: '', duration: '', reason: '', usage: '',
})

const handleGoDev = async (app) => {
  devLoading.value = app.id
  const res = await checkDevPermission(app.id)
  devLoading.value = null

  if (res.code === 200) {
    if (res.data.hasPermission) {
      // 分支 A：有权限，模拟跳转至 SQL 开发平台
      message.success(`权限验证通过！正在跳转至 SQL 开发平台...`)
      setTimeout(() => {
        window.open(`https://sql-dev-platform.example.com/app/${app.id}`, '_blank')
        // 实际场景中使用 window.open 或 router.push
      }, 800)
    } else {
      // 分支 B：无权限，唤起数据视图申请抽屉，并自动回显应用信息
      Object.assign(dataViewForm, {
        appNo:    app.appNo,
        appName:  app.name,
        dbTables: [...app.dbTables],
        permissionType: '', duration: '', reason: '', usage: '',
      })
      showDataViewDrawer.value = true
      message.warning('您暂无该应用的开发权限，请提交数据视图申请')
    }
  }
}

const handleSubmitDataView = async () => {
  if (!dataViewForm.permissionType) return message.warning('请选择申请权限类型')
  if (!dataViewForm.duration)       return message.warning('请选择使用时限')
  if (!dataViewForm.reason || dataViewForm.reason.length < 10) return message.warning('申请原因不少于10个字')

  dataViewLoading.value = true
  const res = await submitDataViewApplication({ ...dataViewForm })
  dataViewLoading.value = false

  if (res.code === 200) {
    message.success('申请已提交，等待审批人处理，审批结果将通知您')
    showDataViewDrawer.value = false
  }
}

// ======================== 详情 ========================
const showDetailModal = ref(false)
const currentApp = ref(null)

const viewDetail = (app) => {
  currentApp.value    = app
  showDetailModal.value = true
}

// ======================== 删除 ========================
const showDeleteModal = ref(false)
const deleteLoading   = ref(false)
const deleteTarget    = ref(null)

const handleDelete = (app) => {
  deleteTarget.value  = app
  showDeleteModal.value = true
}

const confirmDelete = async () => {
  deleteLoading.value = true
  const res = await deleteApplication(deleteTarget.value.id)
  deleteLoading.value = false
  if (res.code === 200) {
    message.success('删除成功')
    showDeleteModal.value = false
    onSearch()
  } else {
    message.error(res.message)
  }
}

// ======================== 初始化 ========================
onMounted(() => { onSearch() })
</script>

