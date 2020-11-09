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
        <el-col :span="24">
          <el-form-item label="标题" prop="title">
            <el-input v-model="formData.title" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="缩略图" prop="thumbUuid">
            <image-uploader v-model="formData.thumbUuid" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <!-- <el-col :span="12">
          <el-form-item label="作者ID" prop="authorId">
            <el-input v-model="formData.authorId" />
          </el-form-item>
        </el-col> -->
        <el-col :span="24">
          <el-form-item label="作者名称" prop="authorName">
            <el-input v-model="formData.authorName" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="正文" prop="content">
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
      <el-divider>公众号专属设置</el-divider>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="摘要" prop="summary">
            <el-input type="textarea" v-model="formData.summary" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="外链" prop="link">
            <el-input v-model="formData.link" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="公众号ID" prop="mediaId">
            <el-input v-model="formData.mediaId" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="允许评论" prop="allowComment">
            <el-switch v-model="formData.allowComment" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="仅粉丝评论" prop="onlyFansComment">
            <el-switch v-model="formData.onlyFansComment" />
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
  name: 'RsDailyEdit',
  props: ['entity'],
  data() {
    const formData = {
      id: '',
      sort: 100,
      disabled: false,

      title: '',
      thumbUuid: '',
      authorId: '',
      authorName: '',
      summary: '',
      content: '',
      link: '',
      mediaId: '',
      allowComment: true,
      onlyFansComment: false,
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
      title: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      thumbUuid: [
        {
          required: true,
          message: '不可为空',
        },
      ],
      authorName: [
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
            .post('/rsdaily/rs-daily', this.formData)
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
