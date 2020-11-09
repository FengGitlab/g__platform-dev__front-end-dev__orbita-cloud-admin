<template>
  <el-card id="login-card">
    <div slot="header" id="login-title">
      <span>
        {{ project.title }}
      </span>
    </div>
    <el-form hide-required-asterisk ref="form" :model="formData" :rules="rules">
      <el-form-item label="账户" prop="username">
        <el-input
          v-model="formData.username"
          @keyup.enter.native="fetchLogin"
        />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input
          type="password"
          show-password
          v-model="formData.password"
          @keyup.enter.native="fetchLogin"
        />
      </el-form-item>
      <el-form-item>
        <el-button
          id="login-button"
          type="primary"
          :loading="loading"
          @click="fetchLogin"
          >登录</el-button
        >
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script>
import project from '@/script/config/project'
import request from '@/script/util/request'
import { setToken } from '@/script/util/token'

export default {
  name: 'Login',
  data() {
    return {
      project: project,

      formData: {
        username: '',
        password: '',
      },
      rules: {
        username: [
          {
            required: true,
            message: '账户不可为空',
          },
        ],
        password: [
          {
            required: true,
            message: '密码不可为空',
          },
        ],
      },

      loading: false,
    }
  },
  methods: {
    fetchLogin() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.loading = true
          request
            .post('/index/login', this.formData)
            .then((data) => {
              setToken(data)
              this.loading = false
              this.$router.push({ name: 'BusinessLayout' })
            })
            .catch(() => {
              this.loading = false
            })
        }
      })
    },
  },
}
</script>

<style scoped>
#login-card {
  position: absolute;
  left: 0;
  right: 0;
  top: 20%;
  margin: auto;
  width: 400px;
}

#login-title {
  text-align: center;
}

.el-form-item:last-of-type {
  margin-top: 44px;
  margin-bottom: 0;
}

#login-button {
  width: 100%;
}
</style>
