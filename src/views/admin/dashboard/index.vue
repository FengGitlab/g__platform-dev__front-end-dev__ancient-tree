<template>
  <!-- 简单的文件上传案例 -->
  <div class="stat-panel" v-loading.lock="loading">
    <el-row class="stat-title-row">
      <span class="stat-title">用户</span>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="4">
        <el-card shadow="never">
          <span class="stat-name">普通</span>
          <span class="stat-value">{{ stat.user.normal }}</span>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="never">
          <span class="stat-name">ROOT</span>
          <span class="stat-value">{{ stat.user.root }}</span>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="never">
          <span class="stat-name">禁用</span>
          <span class="stat-value">{{ stat.user.disabled }}</span>
        </el-card>
      </el-col>
    </el-row>
    <el-row class="stat-title-row">
      <span class="stat-title">记录</span>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="4">
        <el-card shadow="never">
          <span class="stat-name">异常</span>
          <span class="stat-value">{{ stat.record.exception }}</span>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import request from '@/utils/requestUtils'

export default {
  data() {
    return {
      stat: {
        user: {},
        record: {}
      },

      loading: false
    }
  },
  mounted() {
    this.fetchStat()
  },
  methods: {
    fetchStat() {
      this.loading = true
      request
        .get('/api/admin/dashborad/stat')
        .then(result => {
          this.stat = result.data
          this.loading = false
        })
        .catch(error => {
          this.loading = false
        })
    },
  }
}
</script>

<style scoped>
.stat-panel {
  margin: 10px;
}

.stat-title-row {
  margin-top: 20px;
}

.stat-title-row:first-of-type {
  margin-top: 0;
}

.stat-title {
  line-height: 40px;
  font-weight: bold;
}

.stat-name {
  display: block;
  line-height: 40px;
  overflow: hidden;
  white-space: nowrap;
}

.stat-value {
  display: block;
  line-height: 40px;
  color: #909399;
  overflow: hidden;
  white-space: nowrap;
}
</style>