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
        <el-col :span="12">
          <el-form-item label="用户名" prop="username">
            <el-input v-model="formData.username" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="密码" prop="password">
            <el-input
              type="password"
              show-password
              v-model="formData.password"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="登录失败次数" prop="loginFailTimes">
            <el-input type="number" v-model="formData.loginFailTimes" />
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
          <el-form-item label="角色" prop="roleIds">
            <el-transfer
              v-model="formData.roleIds"
              filterable
              :data="options.roles"
              :props="{ key: 'id', label: 'name' }"
              :titles="['所有角色', '已选角色']"
            />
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
  name: 'UserEdit',
  props: ['entity'],
  data() {
    const formData = {
      id: '',
      disabled: false,

      username: '',
      password: '',
      loginFailTimes: 0,
      roleIds: [],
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
      username: [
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

      options: {
        roles: [],
      },

      loading: false,
    }
  },
  methods: {
    fetchSave() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.loading = true
          request
            .post('/security/user/overload', this.formData)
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
        .get('/security/user/options')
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
        this.formData.roleIds = next.roles
          ? next.roles.map((role) => role.id)
          : [] // 填充 roleIds
        this.$nextTick(() => this.$refs.form.clearValidate())
      }
    },
  },
}
</script>
