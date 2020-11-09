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
          <el-form-item label="名称" prop="name">
            <el-input v-model="formData.name" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="LOGO" prop="logoUuid">
            <image-uploader v-model="formData.logoUuid" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="链接" prop="link">
            <el-input v-model="formData.link" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="排序号" prop="sort">
            <el-input type="number" v-model="formData.sort" />
          </el-form-item>
        </el-col>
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
  name: 'CooperationPartnerEdit',
  props: ['entity'],
  data() {
    const formData = {
      id: '',
      sort: 100,
      disabled: false,

      name: '',
      logoUuid: '',
      link: '',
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
      name: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      logoUuid: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      link: [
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
            .post('/platform/cooperation-partner', this.formData)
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
