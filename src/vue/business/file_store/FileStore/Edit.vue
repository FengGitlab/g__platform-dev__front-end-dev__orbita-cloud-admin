<template>
  <el-dialog
    class="entity-edit"
    width="740px"
    :title="entity.id ? '# ' + entity.id : '新增'"
    :close-on-click-modal="false"
    :visible="typeof entity === 'object'"
    :before-close="() => $emit('cancel')"
  >
    <div v-loading.fullscreen="loading" />
    <el-form ref="form" label-width="100px" :model="formData" :rules="rules">
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="UUID" prop="uuid">
            <el-input v-model="formData.uuid" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="文件标识" prop="path">
            <el-input v-model="formData.path" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="文件名" prop="name">
            <el-input v-model="formData.name" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="文件类型" prop="fileType">
            <el-select v-model="formData.fileType" placeholder="请选择">
              <el-option
                v-for="item in options.fileTypes"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="禁用" prop="disabled">
            <el-switch v-model="formData.disabled" active-color="#ff4949" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer">
      <el-button @click="$emit('cancel')">取消</el-button>
      <el-button type="primary" @click="fetchSave">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
import request from '@/script/util/request'
import { copyValues } from '@/script/util/object'

export default {
  name: 'FileStoreEdit',
  props: ['entity'],
  data() {
    const formData = {
      id: '',
      disabled: false,

      uuid: '',
      name: '',
      path: '',
      fileType: '',
    }

    const rules = {
      uuid: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      name: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      path: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      fileType: [
        {
          required: true,
          message: '不可为空',
        },
      ],
    }

    return {
      defaultFormData: formData,
      formData: formData,
      rules: rules,

      loading: false,

      options: {
        fileTypes: [],
      },
    }
  },
  methods: {
    fetchSave() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.loading = true
          request
            .post('/file-store/file-store', this.formData)
            .then((data) => {
              this.loading = false
              this.$emit('cancel')
            })
            .catch(() => {
              this.loading = false
            })
        }
      })
    },
    fetchOptions() {
      this.loading = true
      request
        .get('/file-store/file-store/options')
        .then((data) => {
          this.options = data
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
  },
  watch: {
    entity(next) {
      if (next instanceof Object) {
        this.fetchOptions()
        this.formData = copyValues(next, this.defaultFormData)
        this.$nextTick(() => this.$refs.form.clearValidate())
      }
    },
  },
}
</script>
