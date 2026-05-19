<template>
  <div class="app-layout">
    <!-- 顶部导航栏 -->
    <header class="app-header">
      <div class="header-logo">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="6" fill="#1677ff"/>
          <path d="M7 14h14M14 7v14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="14" cy="14" r="3" fill="#fff"/>
        </svg>
        <span class="logo-text">百旺数据平台</span>
      </div>
      <nav class="header-nav">
        <router-link to="/apps" class="nav-item">
          <span class="nav-icon">📦</span> 应用管理
        </router-link>
        <router-link to="/scenes" class="nav-item">
          <span class="nav-icon">🎯</span> 场景管理
        </router-link>
      </nav>
      <div class="header-user">
        <div class="user-avatar">张</div>
        <span class="user-name">张三</span>
      </div>
    </header>
    <!-- 主内容区 -->
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserStore } from './stores/user.js'
const userStore = useUserStore()
onMounted(() => { userStore.loadUser() })
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #f0f5ff;
  color: #1a1a2e;
  min-height: 100vh;
}
.app-layout { min-height: 100vh; display: flex; flex-direction: column; }

/* 顶部导航 */
.app-header {
  height: 60px;
  background: linear-gradient(135deg, #1677ff 0%, #0958d9 100%);
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 40px;
  box-shadow: 0 2px 8px rgba(22, 119, 255, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-logo { display: flex; align-items: center; gap: 10px; }
.logo-text { color: #fff; font-size: 18px; font-weight: 700; letter-spacing: 0.5px; }
.header-nav { display: flex; gap: 4px; flex: 1; }
.nav-item {
  color: rgba(255,255,255,0.85);
  text-decoration: none;
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}
.nav-item:hover, .nav-item.router-link-active {
  background: rgba(255,255,255,0.2);
  color: #fff;
}
.header-user { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.user-avatar {
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(255,255,255,0.25); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 600;
}
.user-name { color: rgba(255,255,255,0.9); font-size: 14px; }

/* 主内容区 */
.app-main { flex: 1; padding: 24px; max-width: 1400px; width: 100%; margin: 0 auto; }

/* 通用卡片 */
.card { background: #fff; border-radius: 12px; box-shadow: 0 2px 12px rgba(22, 119, 255, 0.08); border: 1px solid #e6f0ff; }

/* 按钮 */
.btn {
  padding: 8px 16px; border-radius: 6px; border: none; cursor: pointer;
  font-size: 13px; font-weight: 500; transition: all 0.2s;
  display: inline-flex; align-items: center; gap: 5px;
}
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary { background: #1677ff; color: #fff; }
.btn-primary:hover:not(:disabled) { background: #0958d9; box-shadow: 0 2px 8px rgba(22,119,255,0.4); }
.btn-success { background: #52c41a; color: #fff; }
.btn-success:hover:not(:disabled) { background: #389e0d; }
.btn-warning { background: #fa8c16; color: #fff; }
.btn-warning:hover:not(:disabled) { background: #d46b08; }
.btn-danger  { background: #ff4d4f; color: #fff; }
.btn-danger:hover:not(:disabled)  { background: #cf1322; }
.btn-default { background: #fff; color: #595959; border: 1px solid #d9d9d9; }
.btn-default:hover:not(:disabled) { border-color: #1677ff; color: #1677ff; }
.btn-sm { padding: 5px 10px; font-size: 12px; }
.btn-lg { padding: 10px 20px; font-size: 15px; }

/* 标签 */
.tag { display: inline-flex; align-items: center; padding: 2px 10px; border-radius: 100px; font-size: 12px; font-weight: 500; gap: 4px; }
.tag-success { background: #f6ffed; color: #52c41a; border: 1px solid #b7eb8f; }
.tag-danger  { background: #fff2f0; color: #ff4d4f; border: 1px solid #ffccc7; }
.tag-default { background: #f5f5f5; color: #8c8c8c; border: 1px solid #d9d9d9; }
.tag-blue    { background: #e6f4ff; color: #1677ff; border: 1px solid #91caff; }
.tag-orange  { background: #fff7e6; color: #fa8c16; border: 1px solid #ffd591; }

/* 表单 */
.form-item { margin-bottom: 18px; }
.form-label { display: block; font-size: 13px; color: #595959; margin-bottom: 6px; font-weight: 500; }
.form-label.required::before { content: '* '; color: #ff4d4f; }
.form-input, .form-select, .form-textarea {
  width: 100%; padding: 8px 12px; border: 1px solid #d9d9d9;
  border-radius: 6px; font-size: 14px; outline: none;
  transition: border-color 0.2s, box-shadow 0.2s; color: #1a1a2e; background: #fff;
}
.form-input:focus, .form-select:focus, .form-textarea:focus {
  border-color: #1677ff; box-shadow: 0 0 0 3px rgba(22,119,255,0.1);
}
.form-textarea { resize: vertical; min-height: 80px; }

/* 弹窗 */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.45);
  z-index: 1000; display: flex; align-items: center; justify-content: center;
  animation: fadeIn 0.2s ease;
}
.modal-box {
  background: #fff; border-radius: 12px; box-shadow: 0 8px 40px rgba(0,0,0,0.15);
  width: 560px; max-width: 95vw; max-height: 90vh;
  display: flex; flex-direction: column; animation: zoomIn 0.25s ease;
}
.modal-header { padding: 20px 24px 16px; border-bottom: 1px solid #f0f0f0; display: flex; align-items: center; justify-content: space-between; }
.modal-title  { font-size: 16px; font-weight: 600; color: #1a1a2e; }
.modal-close  {
  width: 28px; height: 28px; border: none; background: #f5f5f5;
  border-radius: 50%; cursor: pointer; font-size: 14px;
  display: flex; align-items: center; justify-content: center;
  color: #8c8c8c; transition: all 0.2s;
}
.modal-close:hover { background: #ffe0e0; color: #ff4d4f; }
.modal-body   { padding: 24px; overflow-y: auto; flex: 1; }
.modal-footer { padding: 16px 24px; border-top: 1px solid #f0f0f0; display: flex; justify-content: flex-end; gap: 10px; }

/* 抽屉 */
.drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 1000; animation: fadeIn 0.2s ease; }
.drawer-box {
  position: fixed; top: 0; right: 0; height: 100vh; width: 520px;
  max-width: 95vw; background: #fff;
  box-shadow: -4px 0 20px rgba(0,0,0,0.12);
  display: flex; flex-direction: column; animation: slideInRight 0.3s ease;
}
.drawer-header { padding: 20px 24px 16px; border-bottom: 1px solid #f0f0f0; display: flex; align-items: center; justify-content: space-between; }
.drawer-title  { font-size: 16px; font-weight: 600; color: #1a1a2e; }
.drawer-body   { padding: 24px; overflow-y: auto; flex: 1; }
.drawer-footer { padding: 16px 24px; border-top: 1px solid #f0f0f0; display: flex; justify-content: flex-end; gap: 10px; }

/* 信息行 */
.info-row { display: flex; align-items: flex-start; margin-bottom: 12px; font-size: 14px; }
.info-label { color: #8c8c8c; width: 110px; flex-shrink: 0; }
.info-value { color: #1a1a2e; font-weight: 500; }

/* 空状态 */
.empty-state { padding: 60px 0; text-align: center; color: #bfbfbf; }
.empty-icon  { font-size: 48px; margin-bottom: 12px; }
.empty-text  { font-size: 14px; }

/* 搜索区 */
.search-bar  { display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-end; }
.search-item { display: flex; flex-direction: column; gap: 5px; }
.search-label { font-size: 12px; color: #8c8c8c; }
.search-input {
  padding: 8px 12px; border: 1px solid #d9d9d9;
  border-radius: 6px; font-size: 13px; outline: none;
  width: 160px; transition: border-color 0.2s;
}
.search-input:focus { border-color: #1677ff; }

/* 表格 */
.table-wrapper { overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.data-table th {
  background: #f0f5ff; color: #595959; font-weight: 600;
  padding: 12px 16px; text-align: left;
  border-bottom: 1px solid #e6f0ff; white-space: nowrap;
}
.data-table td { padding: 14px 16px; border-bottom: 1px solid #f5f8ff; vertical-align: middle; }
.data-table tr:last-child td { border-bottom: none; }
.data-table tr:hover td { background: #f8fbff; }

/* 页面头 */
.page-header { margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 20px; font-weight: 700; color: #1a1a2e; }
.page-subtitle { font-size: 13px; color: #8c8c8c; margin-top: 3px; }

/* 弹窗内搜索 */
.inline-search { display: flex; gap: 8px; margin-bottom: 12px; }
.inline-search .search-input { flex: 1; width: auto; }

/* 选择列表 */
.select-list { border: 1px solid #e6f0ff; border-radius: 8px; max-height: 220px; overflow-y: auto; }
.select-list-item {
  padding: 10px 14px; cursor: pointer; transition: background 0.15s;
  border-bottom: 1px solid #f0f5ff;
  display: flex; align-items: center; gap: 10px;
}
.select-list-item:last-child { border-bottom: none; }
.select-list-item:hover { background: #f0f5ff; }
.select-list-item.selected { background: #e6f4ff; }
.select-item-name { font-size: 13px; font-weight: 500; color: #1a1a2e; }
.select-item-sub  { font-size: 12px; color: #8c8c8c; margin-top: 2px; }
.select-radio {
  width: 16px; height: 16px; border: 2px solid #d9d9d9;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: border-color 0.2s;
}
.select-list-item.selected .select-radio { border-color: #1677ff; }
.select-list-item.selected .select-radio::after {
  content: ''; width: 8px; height: 8px; border-radius: 50%; background: #1677ff;
}
.selected-display {
  margin-top: 8px; padding: 8px 12px; background: #f0f5ff;
  border-radius: 6px; font-size: 13px; color: #1677ff;
  display: flex; align-items: center; gap: 6px;
}

/* 告警 */
.alert { padding: 12px 16px; border-radius: 8px; margin-bottom: 16px; font-size: 13px; display: flex; align-items: flex-start; gap: 8px; }
.alert-warning { background: #fffbe6; border: 1px solid #ffe58f; color: #ad6800; }
.alert-info    { background: #e6f4ff; border: 1px solid #91caff; color: #0958d9; }
.alert-error   { background: #fff2f0; border: 1px solid #ffccc7; color: #cf1322; }

.divider { border: none; border-top: 1px solid #f0f0f0; margin: 16px 0; }

/* 复选框 */
.checkbox-group { display: flex; flex-wrap: wrap; gap: 10px; }
.checkbox-item  { display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px; color: #595959; }
.checkbox-item input[type=checkbox] { cursor: pointer; accent-color: #1677ff; }

/* 加载 */
.loading {
  display: inline-block; width: 16px; height: 16px;
  border: 2px solid rgba(22,119,255,0.2); border-top-color: #1677ff;
  border-radius: 50%; animation: spin 0.6s linear infinite;
}

/* 统计卡片 */
.stat-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 20px; }
.stat-card { padding: 20px 24px; border-radius: 12px; border: 1px solid; }
.stat-card-val  { font-size: 28px; font-weight: 700; }
.stat-card-label{ font-size: 13px; color: #8c8c8c; margin-top: 4px; }
.stat-blue   { background: #e6f4ff; border-color: #91caff; }
.stat-blue .stat-card-val { color: #1677ff; }
.stat-green  { background: #f6ffed; border-color: #b7eb8f; }
.stat-green .stat-card-val { color: #52c41a; }
.stat-orange { background: #fff7e6; border-color: #ffd591; }
.stat-orange .stat-card-val { color: #fa8c16; }
.stat-red    { background: #fff2f0; border-color: #ffccc7; }
.stat-red .stat-card-val { color: #ff4d4f; }

@keyframes fadeIn     { from { opacity: 0; } to { opacity: 1; } }
@keyframes zoomIn     { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
@keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
@keyframes spin       { to { transform: rotate(360deg); } }
</style>
