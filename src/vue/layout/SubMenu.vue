<template>
  <el-submenu class="sub-menu" :index="menu.name">
    <span slot="title">
      {{ menu.meta.title }}
    </span>
    <template v-for="child of menu.children">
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
  </el-submenu>
</template>

<script>
export default {
  name: 'SubMenu',
  props: {
    menu: {
      type: Object,
    },
    permissions: {
      type: Array,
    },
  },
}
</script>
