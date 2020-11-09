<template>
  <el-container id="main-container">
    <el-header id="main-header">
      <div id="header-left">
        <div id="header-title">
          {{ project.title }}
        </div>
      </div>
      <div id="header-right">
        <el-dropdown id="user-display" v-loading.fullscreen="loading">
          <span>
            <i class="el-icon-user el-icon--left"></i>
            {{ user.username }}
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item
              icon="el-icon-switch-button"
              @click.native="handleLogout"
            >
              注销
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </el-header>

    <el-container id="content-container">
      <el-aside id="aside-menu">
        <el-menu
          id="nav-menu"
          :router="true"
          :default-active="$router.currentRoute.name"
        >
          <template v-for="child of menu">
            <sub-menu v-if="child.children" :key="child.name" :menu="child" />
            <el-menu-item
              class="menu-item"
              v-else
              :key="child.name"
              :index="child.name"
              :route="{ name: child.name }"
            >
              <span>
                {{ child.meta.title }}
              </span>
            </el-menu-item>
          </template>
        </el-menu>
      </el-aside>
      <el-main id="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import project from '@/script/config/project'
import menu from '@/script/config/menu'
import SubMenu from '@/vue/layout/SubMenu'
import request from '@/script/util/request'
import { removeToken } from '@/script/util/token'
import { deepCopyPojo } from '@/script/util/object'

export default {
  name: 'BusinessLayout',
  components: {
    SubMenu,
  },
  mounted() {
    this.fetchUser()
  },
  data() {
    return {
      project: project,
      menu: [],

      activeRoutePath: this.$router.currentRoute.path,

      user: '',

      loading: false,
    }
  },
  methods: {
    fetchUser() {
      this.loading = true
      request
        .get('/index/user-info')
        .then((data) => {
          this.user = data
          this.menu = data.root
            ? menu
            : this.getAuthedMenu(deepCopyPojo(menu), this.getPermissions(data))
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    handleLogout() {
      removeToken()
      this.$router.push({ name: 'Login' })
    },
    getPermissions(user) {
      if (!user || !user.roles) {
        return []
      }

      let permissions = []

      user.roles.forEach((role) => {
        if (role.permissions) {
          role.permissions.forEach((perm) => permissions.push(perm.name))
        }
      })

      return permissions
    },
    getAuthedMenu(children, permissions) {
      return children.filter((child) => {
        if (child.meta.auth && permissions.indexOf(child.name) < 0) {
          return false
        }

        if (child.children) {
          child.children = this.getAuthedMenu(child.children, permissions)
          if (child.children.length <= 0) {
            return false
          }
        }

        return true
      })
    },
  },
}
</script>

<style scoped>
#main-container {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
}

#main-header {
  display: flex;
  align-items: center;
  background-color: #26a;
}

#header-left {
  flex: 1;
  text-align: left;
}

#header-right {
  flex: 1;
  text-align: right;
}

#header-title {
  font-size: 20px;
  color: #fff;
  white-space: nowrap;
}

#user-display {
  color: #fff;
  cursor: pointer;
}

#content-container {
  height: calc(100% - 60px);
}

#aside-menu {
  border-right: 1px solid #dcdfe6;
}

#nav-menu {
  border: none;
}

#main-content {
  background-color: #f7f7f7;
  padding: 0;
}
</style>
