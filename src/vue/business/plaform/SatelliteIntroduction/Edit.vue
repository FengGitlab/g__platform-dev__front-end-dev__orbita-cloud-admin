<template>
  <el-dialog
    class="entity-edit"
    width="1200px"
    :title="entity.id ? '# ' + entity.id : '新增'"
    :close-on-click-modal="false"
    :visible="typeof entity === 'object'"
    :before-close="() => $emit('cancel')"
  >
    <div v-loading.fullscreen="loading" />
    <el-form ref="form" label-width="100px" :model="formData" :rules="rules">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="类型" prop="type">
            <el-input v-model="formData.type" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="名称" prop="name">
            <el-input v-model="formData.name" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="图片" prop="imageUuid">
            <image-uploader v-model="formData.imageUuid" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="内容" prop="content">
            <text-editor v-model="formData.content" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="排序号" prop="sort">
            <el-input type="number" v-model="formData.sort" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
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
  name: 'SatelliteIntroductionEdit',
  props: ['entity'],
  data() {
    const formData = {
      id: '',
      sort: 100,
      disabled: false,

      type: '',
      name: '',
      imageUuid: '',
      content: '',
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
      type: [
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
      imageUuid: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      content: [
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
            .post('/platform/satellite-introduction', this.formData)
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
