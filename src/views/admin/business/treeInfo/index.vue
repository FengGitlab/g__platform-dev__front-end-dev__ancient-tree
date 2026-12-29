<template>
  <el-container class="entity-container">
    <el-header class="entity-header">
      <!-- 搜索 -->
      <entity-search :cols="searchCols" @search="handleSearch" />

      <!-- 按钮组 -->
      <el-button-group>
        <el-button icon="el-icon-refresh" :loading="fetching" @click="fetchPage" />
        <el-button icon="el-icon-plus" @click="handleEdit" />
        <el-button icon="el-icon-delete" :loading="deleting" @click="handleDelete" />
      </el-button-group>

      <el-upload
        class="excel-upload"
        :action="fileUploadUrl"
        :show-file-list="false"
        :headers="headers"
        :before-upload="handleBeforeUpload"
        :on-error="handleUploadError"
        :on-success="handleUploadSuccess"
      >
        <el-button icon="el-icon-upload2" slot="trigger" :loading="uploading">导入</el-button>
      </el-upload>
    </el-header>

    <el-main class="entity-main">
      <!-- 数据表 -->
      <entity-table
        :cols="cols"
        :elements="pageData.content"
        :loading="fetching"
        @edit="handleEdit"
        @sort="handleSort"
        @select="handleSelect"
      />
    </el-main>

    <el-footer class="entity-footer">
      <!-- 分页 -->
      <entity-pagination
        :total="pageData.totalElements"
        :current="requestParams.pageNumber"
        @resize="handlePageSizeChange"
        @change="handlePageNumberChange"
      />
    </el-footer>

    <!-- 编辑 -->
    <editor ref="editor" @finish="handleEditFinish" />
  </el-container>
</template>

<script>
import Editor from './Editor'
import request from '@/utils/requestUtils'
import project from '@/configs/project'
import { getToken } from '@/utils/tokenUtils'

export default {
  components: {
    Editor
  },
  data() {
    let cols = [
      {
        field: 'serialNumber',
        label: '序号',
        sortable: true,
        searchable: true,
        width: 20
      },
      {
        field: 'treeNumber',
        label: '编号',
        sortable: true,
        searchable: true,
        width: 20
      },
      {
        field: 'localName',
        label: '俗名',
        sortable: true,
        searchable: true,
        width: 20
      }
    ]
    let searchCols = cols.filter(col => col.searchable)

    return {
      // 字段
      cols: cols,
      searchCols: searchCols,

      // 查询参数
      requestParams: {
        pageNumber: 0,
        pageSize: 0,
        matchType: '',
        searchField: '',
        searchVal: '',
        sortField: '',
        direction: ''
      },

      // 分页信息
      pageData: {},

      // 多选 id
      selectedIds: [],

      // 加载
      fetching: false,
      deleting: false,

      uploading: false,
      fileUploadUrl:
        project.baseRequestUrl + '/api/admin/business/tree-info/excel',
      headers: {
        Token: getToken()
      }
    }
  },
  methods: {
    fetchPage() {
      this.fetching = true
      request
        .get('/api/admin/business/tree-info/page', {
          params: this.requestParams
        })
        .then(result => {
          this.pageData = result.data
          this.fetching = false
        })
        .catch(error => {
          this.fetching = false
        })
    },
    fetchDelete() {
      this.deleting = true
      request
        .delete('/api/admin/business/tree-info', {
          params: { ids: this.selectedIds }
        })
        .then(result => {
          this.deleting = false
          this.fetchPage()
        })
        .catch(error => {
          this.deleting = false
        })
    },
    handleSearch(field, type, val) {
      this.requestParams.pageNumber = 0
      this.requestParams.searchField = field
      this.requestParams.matchType = type
      this.requestParams.searchVal = val
      this.fetchPage()
    },
    handlePageSizeChange(size) {
      this.requestParams.pageSize = size
      this.fetchPage()
    },
    handlePageNumberChange(number) {
      this.requestParams.pageNumber = number
      this.fetchPage()
    },
    handleEdit(entity) {
      this.$refs.editor.edit(entity)
    },
    handleEditFinish() {
      this.fetchPage()
    },
    handleSort(field, direction) {
      this.requestParams.sortField = field
      this.requestParams.direction = direction
      this.fetchPage()
    },
    handleSelect(rows) {
      this.selectedIds = rows.map(row => row.id)
    },
    handleDelete() {
      if (this.selectedIds.length <= 0) {
        return
      }
      this.$confirm(
        '即将删除 ' + this.selectedIds.length + ' 条数据',
        '请注意',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        this.fetchDelete()
      })
    },
    handleBeforeUpload() {
      this.uploading = true
    },
    handleUploadError() {
      this.uploading = false
    },
    handleUploadSuccess(response) {
      this.$message({
        message: response.data,
        type: 'success'
      })
      this.uploading = false
      this.fetchPage()
    }
  }
}
</script>

<style scoped>
.excel-upload {
  display: inline-block;
}
</style>