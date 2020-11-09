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
          <el-form-item label="权限" prop="permissionIds">
            <el-transfer
              v-model="formData.permissionIds"
              filterable
              :data="options.permissions"
              :props="{ key: 'id', label: 'name' }"
              :titles="['所有权限', '已选权限']"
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
  name: 'RoleEdit',
  props: ['entity'],
  data() {
    const formData = {
      id: '',
      disabled: false,

      name: '',
      permissionIds: [],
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
    }

    return {
      defaultFormData: formData,
      formData: formData,
      rules: rules,

      options: {
        permissions: [],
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
            .post('/security/role/overload', this.formData)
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
        .get('/security/role/options')
        .then((data) => {
          data.permissions.forEach((p) => {
            let menu = this.$router.resolve({ name: p.name }).resolved.meta
              .title
            p.name = menu ? `[${menu}] ${p.name}` : p.name
          })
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
        this.formData.permissionIds = next.permissions
          ? next.permissions.map((permission) => permission.id)
          : [] // 填充 permissionIds
        this.$nextTick(() => this.$refs.form.clearValidate())
      }
    },
  },
}
</script>
