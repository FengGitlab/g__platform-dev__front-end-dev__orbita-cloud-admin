import Vue from 'vue'
import App from '@/vue/App'
import router from '@/script/config/router'
import ElementUI from 'element-ui'

import '@/script/config/init'
import '@/script/config/regist'

import 'element-ui/lib/theme-chalk/index.css'
import '@/style/element.css'
import '@/style/common.css'
import '@/style/entity.css'

Vue.config.productionTip = false

Vue.use(ElementUI)

export default new Vue({
  router,
  render: h => h(App)
}).$mount('#app')