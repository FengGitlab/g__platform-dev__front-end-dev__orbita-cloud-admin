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
          <el-form-item label="IP" prop="ip">
            <el-input v-model="formData.ip" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="URL" prop="url">
            <el-input v-model="formData.url" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- <div slot="footer">
      <el-button @click="$emit('cancel')">取消</el-button>
      <el-button type="primary" @click="fetchSave">保存</el-button>
    </div> -->
  </el-dialog>
</template>

<script>
import request from '@/script/util/request'
import { copyValues } from '@/script/util/object'

export default {
  name: 'RequestRecordEdit',
  props: ['entity'],
  data() {
    const formData = {
      id: '',
      sort: 100,
      disabled: false,

      ip: '',
      url: '',
      exception: '',
    }

    const rules = {
      sort: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      disabled: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      ip: [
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
      exception: [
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
    }
  },
  methods: {
    fetchSave() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.loading = true
          request
            .post('/gateway/request-record', this.formData)
            .then((data) => {
              this.loading = false
              this.$emit('cancel')
            })
            .catch((error) => {
              this.loading = false
            })
        }
      })
    },
  },
  watch: {
    entity(next) {
      if (next instanceof Object) {
        this.formData = copyValues(next, this.defaultFormData)
        this.$nextTick(() => this.$refs.form.clearValidate())
      }
    },
  },
}
</script>
