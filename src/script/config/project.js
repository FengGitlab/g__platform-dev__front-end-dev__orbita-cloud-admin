/**
 * Project settings
 */

export default {
  title: '欧比特遥感数据服务平台后台管理系统',
  // baseRequestUrl: '/api/',
  // baseRequestUrl: 'https://api.obtdata.com/cloud/admin/',
  baseRequestUrl: getCurrentUrl(),
  resourceRequestUrl: 'https://api.obtdata.com/cloud/resource/',
}

/**
 * 获取当前URL，仅支持#模式
 */
function getCurrentUrl() {
  let origin = location.origin
  let path = location.pathname

  path =
    '/' +
    path
      .split('/')
      .filter((p) => p && p.trim() && p.trim() !== 'index.html')
      .join('/')
  path = path.endsWith('/') ? path : path + '/'

  return origin + path
}
