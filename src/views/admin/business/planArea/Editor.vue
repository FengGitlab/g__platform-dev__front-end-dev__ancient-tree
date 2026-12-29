<template>
  <el-dialog
    width="720px"
    :title="formData.id ? '#' + formData.id : '新建'"
    :visible="editShow"
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form
      ref="form"
      label-width="100px"
      v-loading.lock="loading"
      :model="formData"
      :rules="editShow ? rules : {}"
      :validate-on-rule-change="false"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="名称" prop="name">
            <el-input v-model="formData.name" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="禁用" prop="disabled">
            <el-switch v-model="formData.disabled" active-color="#ff4949" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="边框">
            <el-button @click="handleAddPoint">添加</el-button>
            <el-row
              class="point-row"
              v-for="(point, index) of formData.points"
              :key="index"
              :gutter="20"
            >
              <el-col :span="12">
                <el-input placeholder="x" v-model="formData.points[index].x" />
              </el-col>
              <el-col :span="12">
                <el-input placeholder="y" v-model="formData.points[index].y" />
              </el-col>
            </el-row>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item class="entity-form-btns">
        <el-button type="primary" :loading="loading" @click="fetchSave">保存</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<script>
import request from '@/utils/requestUtils'
import { copyValues, deepCopyPojo } from '@/utils/objectUtils'
import { isNumber } from '@/utils/numberUtils'

export default {
  data() {
    // 表单预置数据
    let defaultFormData = {
      id: '',
      name: '',
      points: [{ x: '', y: '' }],
      sort: 100,
      disabled: false
    }

    // 表单校验规则
    let rules = {
      sort: [
        {
          type: 'number',
          required: true,
          message: '非空字段',
          trigger: 'blur'
        }
      ]
    }

    return {
      formData: defaultFormData,
      defaultFormData: defaultFormData,
      rules: rules,
      editShow: false,
      loading: false,

      // test: ''
    }
  },
  methods: {
    fetchSave() {
      // let array = JSON.parse(this.test)
      // let polygon = []
      // for (let i = 0; i < array.length - 3; i +=2) {
      //   polygon.push({x: array[i], y:array[i + 1]})
      // }
      // this.formData.points = polygon

      
      this.$refs.form.validate(valid => {
        if (valid) {
          this.loading = true
          this.formData.points = this.formData.points.filter(
            point => isNumber(point.x) && isNumber(point.y)
          )
          this.formData.polygon = undefined
          request
            .post('/api/admin/business/plan-area', null, {
              params: this.formData
            })
            .then(result => {
              this.finish()
              this.loading = false
            })
            .catch(error => {
              this.loading = false
            })
        }
      })
    },
    edit(entity) {
      this.formData = copyValues(entity, this.defaultFormData)
      this.formData.points = entity.polygon
        ? deepCopyPojo(entity.polygon.points)
        : deepCopyPojo(this.defaultFormData.points)
      this.editShow = true
    },
    handleAddPoint() {
      this.formData.points.push({ x: '', y: '' })
    },
    finish() {
      this.editShow = false
      this.formData = this.defaultFormData
      this.$emit('finish')
    },
    close() {
      this.editShow = false
      this.formData = this.defaultFormData
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
.point-row {
  margin-top: 10px;
}
</style>