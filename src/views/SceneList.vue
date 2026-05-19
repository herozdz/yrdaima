<template>
  <div>
    <!-- 页面头 -->
    <div class="page-header">
      <div>
        <div class="page-title">🎯 场景管理</div>
        <div class="page-subtitle">管理数据场景，场景被应用绑定后无法直接禁用</div>
      </div>
    </div>

    <!-- 重要提示 -->
    <div class="alert alert-info" style="margin-bottom: 20px;">
      <span>ℹ️</span>
      <span>
        <strong>逆向约束说明：</strong>当某场景已被应用绑定时，直接禁用操作将被系统拦截。如需禁用，请先在【应用管理】中解除对应绑定关系。
      </span>
    </div>

    <!-- 主内容卡片 -->
    <div class="card">
      <!-- 搜索区 -->
      <div style="padding: 20px 24px; border-bottom: 1px solid #f0f0f0;">
        <div class="search-bar">
          <div class="search-item">
            <span class="search-label">场景名称</span>
            <input v-model="keyword" class="search-input" placeholder="搜索场景名称" @input="loadScenes" />
          </div>
          <div style="display:flex;gap:8px;align-items:flex-end;">
            <button class="btn btn-primary" @click="loadScenes">🔍 查询</button>
            <button class="btn btn-default" @click="keyword='';loadScenes()">↺ 重置</button>
          </div>
        </div>
      </div>

      <!-- 操作栏 -->
      <div style="padding: 16px 24px; display:flex; align-items:center; justify-content:space-between;">
        <div style="font-size:13px; color:#8c8c8c;">
          共 <strong style="color:#1677ff;">{{ sceneList.length }}</strong> 个场景
        </div>
      </div>

      <!-- 表格 -->
      <div class="table-wrapper" style="padding: 0 24px 24px;">
        <div v-if="loading" style="text-align:center;padding:40px 0;color:#8c8c8c;">
          <span class="loading" style="width:24px;height:24px;margin-right:8px;"></span> 加载中...
        </div>
        <table class="data-table" v-else-if="sceneList.length > 0">
          <thead>
            <tr>
              <th>场景ID</th>
              <th>场景名称</th>
              <th>描述</th>
              <th>当前状态</th>
              <th>绑定应用数</th>
              <th>创建时间</th>
              <th style="min-width:160px;">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="scene in sceneList" :key="scene.id">
              <td style="font-family:monospace;color:#8c8c8c;font-size:12px;">{{ scene.id }}</td>
              <td style="font-weight:600;">{{ scene.name }}</td>
              <td style="color:#8c8c8c;font-size:13px;">{{ scene.description }}</td>
              <td>
                <span :class="['tag', scene.status === 'enabled' ? 'tag-success' : 'tag-danger']">
                  {{ scene.status === 'enabled' ? '● 已启用' : '○ 已禁用' }}
                </span>
              </td>
              <td>
                <span
                  :class="['tag', getBoundCount(scene.id) > 0 ? 'tag-orange' : 'tag-default']"
                  style="cursor:pointer;"
                  @click="showBoundApps(scene)"
                >
                  {{ getBoundCount(scene.id) > 0 ? `🔗 ${getBoundCount(scene.id)} 个应用` : '— 未绑定' }}
                </span>
              </td>
              <td style="color:#8c8c8c;font-size:12px;">{{ scene.createdAt }}</td>
              <td>
                <div style="display:flex;gap:6px;">
                  <!-- 启用/禁用切换 -->
                  <button
                    v-if="scene.status === 'enabled'"
                    class="btn btn-warning btn-sm"
                    @click="handleDisable(scene)"
                    :disabled="opLoading === scene.id"
                  >
                    <span v-if="opLoading === scene.id" class="loading"></span>
                    <span v-else>⊘</span>
                    禁用
                  </button>
                  <button
                    v-else
                    class="btn btn-success btn-sm"
                    @click="handleEnable(scene)"
                    :disabled="opLoading === scene.id"
                  >
                    <span v-if="opLoading === scene.id" class="loading"></span>
                    <span v-else>✓</span>
                    启用
                  </button>
                  <button class="btn btn-default btn-sm" @click="showBoundApps(scene)">查看绑定</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-else class="empty-state">
          <div class="empty-icon">🎯</div>
          <div class="empty-text">暂无场景数据</div>
        </div>
      </div>
    </div>

    <!-- ======== 拦截错误弹窗（逆向约束） ======== -->
    <div class="modal-overlay" v-if="showBlockModal" @click.self="showBlockModal = false">
      <div class="modal-box" style="width:460px;">
        <div class="modal-header">
          <span class="modal-title" style="color:#ff4d4f;">🚫 操作被拦截</span>
          <button class="modal-close" @click="showBlockModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="alert alert-error">
            <span style="font-size:24px;">⛔</span>
            <div>
              <div style="font-weight:600;font-size:15px;margin-bottom:8px;">无法禁用该场景</div>
              <div style="line-height:1.7;">{{ blockMessage }}</div>
            </div>
          </div>
          <div style="background:#f8fbff;border-radius:8px;padding:16px;border:1px solid #e6f0ff;">
            <div style="font-size:13px;font-weight:600;color:#1677ff;margin-bottom:10px;">🔗 已绑定的应用列表：</div>
            <div v-for="app in blockApps" :key="app.id" style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:13px;">
              <span class="tag tag-blue">{{ app.name }}</span>
              <span style="color:#8c8c8c;font-size:12px;">{{ app.appNo }}</span>
              <span :class="['tag', app.status === 'running' ? 'tag-success' : 'tag-default']" style="font-size:11px;">
                {{ app.status === 'running' ? '运行中' : '已停止' }}
              </span>
            </div>
          </div>
          <div class="alert alert-warning" style="margin-top:12px;margin-bottom:0;">
            <span>💡</span>
            <span>请先前往【应用管理】，修改上述应用的关联场景或删除应用，再尝试禁用该场景。</span>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-default" @click="showBlockModal = false">我知道了</button>
          <router-link to="/apps" class="btn btn-primary" @click="showBlockModal = false">前往应用管理</router-link>
        </div>
      </div>
    </div>

    <!-- ======== 查看绑定应用弹窗 ======== -->
    <div class="modal-overlay" v-if="showBoundModal" @click.self="showBoundModal = false">
      <div class="modal-box">
        <div class="modal-header">
          <span class="modal-title">🔗 绑定应用详情 · {{ boundScene?.name }}</span>
          <button class="modal-close" @click="showBoundModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div v-if="boundAppList.length === 0" class="empty-state" style="padding:30px 0;">
            <div class="empty-icon">📭</div>
            <div class="empty-text">该场景暂无应用绑定</div>
          </div>
          <div v-else>
            <div class="alert alert-info" style="margin-bottom:16px;">
              <span>ℹ️</span>
              <span>该场景已被 <strong>{{ boundAppList.length }}</strong> 个应用绑定，禁用前请解除所有绑定关系。</span>
            </div>
            <table class="data-table">
              <thead>
                <tr>
                  <th>应用编号</th>
                  <th>应用名称</th>
                  <th>负责人</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="app in boundAppList" :key="app.id">
                  <td style="font-family:monospace;font-size:12px;color:#1677ff;">{{ app.appNo }}</td>
                  <td style="font-weight:600;">{{ app.name }}</td>
                  <td>{{ app.ownerName }}</td>
                  <td>
                    <span :class="['tag', app.status === 'running' ? 'tag-success' : 'tag-default']">
                      {{ app.status === 'running' ? '运行中' : '已停止' }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-default" @click="showBoundModal = false">关闭</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { fetchScenes, disableScene, enableScene } from '../mock/api.js'
import { applications } from '../mock/data.js'
import { message } from '../utils/message.js'

// ======================== 状态 ========================
const loading   = ref(false)
const keyword   = ref('')
const sceneList = ref([])
const opLoading = ref(null)

// ======================== 加载场景 ========================
const loadScenes = async () => {
  loading.value = true
  const res = await fetchScenes(keyword.value)
  if (res.code === 200) sceneList.value = res.data.list
  loading.value = false
}

// 获取某场景绑定的应用数量（直接读本地 mock 数据）
const getBoundCount = (sceneId) => {
  return applications.filter(a => a.sceneId === sceneId).length
}

// ======================== 禁用场景（逆向约束） ========================
const showBlockModal = ref(false)
const blockMessage   = ref('')
const blockApps      = ref([])

const handleDisable = async (scene) => {
  opLoading.value = scene.id
  const res = await disableScene(scene.id)
  opLoading.value = null

  if (res.code === 200) {
    message.success(`场景「${scene.name}」已禁用`)
    loadScenes()
  } else if (res.code === 403) {
    // 逆向约束：被拦截，展示详情
    blockMessage.value = res.message
    blockApps.value    = applications.filter(a => a.sceneId === scene.id)
    showBlockModal.value = true
    message.error('操作被拦截：场景已被应用绑定，无法禁用')
  } else {
    message.error(res.message)
  }
}

// ======================== 启用场景 ========================
const handleEnable = async (scene) => {
  opLoading.value = scene.id
  const res = await enableScene(scene.id)
  opLoading.value = null
  if (res.code === 200) {
    message.success(`场景「${scene.name}」已启用`)
    loadScenes()
  } else {
    message.error(res.message)
  }
}

// ======================== 查看绑定应用 ========================
const showBoundModal = ref(false)
const boundScene     = ref(null)
const boundAppList   = ref([])

const showBoundApps = (scene) => {
  boundScene.value   = scene
  boundAppList.value = applications.filter(a => a.sceneId === scene.id)
  showBoundModal.value = true
}

// ======================== 初始化 ========================
onMounted(() => { loadScenes() })
</script>

