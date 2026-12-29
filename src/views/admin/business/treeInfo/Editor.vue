<template>
  <el-dialog
    width="80%"
    :title="formData.id ? '#' + formData.id : '新建'"
    :visible="editShow"
    :close-on-click-modal="false"
    v-loading.lock="loading"
    @close="close"
  >
    <el-row :gutter="40" class="tree-row" v-for="key of Object.keys(list)" :key="key">
      <el-col class="tree-key" :span="4">{{ key }}</el-col>
      <el-col class="tree-val" :span="20">{{ list[key] }}</el-col>
    </el-row>
  </el-dialog>
</template>

<script>
import request from '@/utils/requestUtils'
import { deepCopyPojo } from '@/utils/objectUtils'

export default {
  data() {
    return {
      formData: {},
      options: {},
      editShow: false,
      loading: false
    }
  },
  methods: {
    fetchOptions() {
      this.loading = true
      request
        .get('/api/admin/business/tree-info/options')
        .then(result => {
          this.options = result.data
          this.loading = false
        })
        .catch(error => {
          this.loading = false
        })
    },
    edit(entity) {
      this.fetchOptions()
      this.formData = deepCopyPojo(entity)
      this.editShow = true
    },
    mapKey(key) {
      if (!this.options.keyMap) {
        return ''
      }
      return this.options.keyMap[key]
    },
    close() {
      this.editShow = false
      this.$emit('close')
    }
  },
  computed: {
    list() {
      let list = {}
      for (let key of Object.keys(this.formData)) {
        let mappedKey = this.mapKey(key)
        if (mappedKey) {
          list[mappedKey] = this.formData[key]
        }
      }
      return list
    }
  }
}
</script>

<style scoped>
.tree-row {
  padding: 5px 0;
  border-bottom: 1px solid #dcdfe6;
}

.tree-row:last-of-type {
  border-bottom: none;
}

.tree-key {
  font-weight: bold;
  text-align: right;
}

.tree-val {
}
</style>