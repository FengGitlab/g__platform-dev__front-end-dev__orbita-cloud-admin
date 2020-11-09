import that from '@/main'
import axios from 'axios'
import project from '@/script/config/project'
import {
  getToken,
  removeToken
} from '@/script/util/token'

const tokenKey = 'Token'

axios.defaults.headers.post['Content-Type'] = 'application/json'

const request = axios.create({
  baseURL: project.baseRequestUrl,
  timeout: 60000
})

const source = axios.CancelToken.source()

/**
 * 预处理请求参数
 */
function formatData(params) {
  if (params instanceof FormData) {
    return params
  }

  let formData = new FormData()

  if (params) {
    Object.keys(params).forEach(key => {
      if (params[key] === undefined) {
        return
      }

      formData.append(key, params[key])
    })
  }

  return formData
}

function formatParams(params) {
  if (params) {
    Object.keys(params).forEach(key => {
      if (params[key] === undefined) {
        return
      }

      if (params[key] instanceof Array) {
        params[key] = params[key].join(',')
      }
    })
  }
  return params
}

request.interceptors.request.use(
  config => {
    config.headers[tokenKey] = getToken()
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

request.interceptors.response.use(
  response => {
    if (response.headers['content-type'] !== 'application/json') {
      return response
    }

    let result = response.data

    if (result.code === 200) {
      return result.data
    }

    source.cancel()

    // 未登录
    if (result.code === 301) {
      if (getToken()) {
        removeToken()
        that.$message.error('登录信息已过期')
      }
      that.$router.push({
        name: 'Login'
      })
      return Promise.reject(new Error(result.message || 'Error'))
    }

    if (result.code !== 200) {
      that.$message.error(result.data || 'Error')
      return Promise.reject(new Error(result.message || 'Error'))
    }

  },
  error => {
    source.cancel()
    console.error(error)
    that.$message.error('后台程序异常')
    return Promise.reject(error)
  }
)

export default {
  get(url, params) {
    return request.get(url, {
      params: formatParams(params)
    })
  },
  post(url, params) {
    return request.post(url, formatData(params))
  },
  delete(url, params) {
    return request.delete(url, {
      params: formatParams(params)
    })
  },
}