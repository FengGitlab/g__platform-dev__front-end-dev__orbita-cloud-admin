/**
 * 菜单
 */

export default [
  {
    path: 'dashboard',
    name: 'Dashboard',
    component: () => import('@/vue/business/Dashboard'),
    meta: {
      title: '仪表盘',
    },
  },
  {
    path: 'gateway',
    redirect: 'gateway/route',
    name: 'Gateway',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '网关',
    },
    children: [
      {
        path: 'route',
        name: 'Route',
        component: () => import('@/vue/business/gateway/Route'),
        meta: {
          title: '路由',
          auth: true,
        },
      },
      {
        path: 'request-record',
        name: 'RequestRecord',
        component: () => import('@/vue/business/gateway/RequestRecord'),
        meta: {
          title: '访问记录',
          auth: true,
        },
      },
    ],
  },
  {
    path: 'file-store',
    redirect: 'file-store/file-store',
    name: 'FileStoreParent',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '文件',
    },
    children: [
      {
        path: 'file-store',
        name: 'FileStore',
        component: () => import('@/vue/business/file_store/FileStore'),
        meta: {
          title: '文件存储',
          auth: true,
        },
      },
    ],
  },
  {
    path: 'security',
    redirect: 'security/user',
    name: 'Security',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '权限控制',
    },
    children: [
      {
        path: 'user',
        name: 'User',
        component: () => import('@/vue/business/security/User'),
        meta: {
          title: '用户',
          auth: true,
        },
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/vue/business/security/Role'),
        meta: {
          title: '角色',
          auth: true,
        },
      },
      {
        path: 'permission',
        name: 'Permission',
        component: () => import('@/vue/business/security/Permission'),
        meta: {
          title: '权限',
          auth: true,
        },
      },
    ],
  },
  {
    path: 'open-api',
    redirect: 'open-api/sms-code',
    name: 'OpenApi',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '第三方接口',
    },
    children: [
      {
        path: 'juhe/sms-code',
        name: 'JuheSmsCode',
        component: () => import('@/vue/business/juhe/SmsCode'),
        meta: {
          title: '聚合短信验证码',
          auth: true,
        },
      },
    ],
  },
  {
    path: 'plaform',
    redirect: 'platform/home',
    name: 'Platform',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '平台展示',
    },
    children: [
      {
        path: 'home',
        redirect: 'home/banner',
        name: 'PlatformHome',
        component: {
          render: (comp) => comp('router-view'), // 忽略中间层
        },
        meta: {
          title: '首页',
        },
        children: [
          {
            path: 'banner',
            name: 'HomeBanner',
            component: () => import('@/vue/business/plaform/HomeBanner'),
            meta: {
              title: '轮播图',
              auth: true,
            },
          },
        ],
      },
      {
        path: 'constellation',
        redirect: 'constellation/constellation-introduction',
        name: 'Constellation',
        component: {
          render: (comp) => comp('router-view'), // 忽略中间层
        },
        meta: {
          title: '卫星星座',
        },
        children: [
          {
            path: 'constellation-introduction',
            name: 'ConstellationIntroduction',
            component: () => import('@/vue/business/plaform/ConstellationIntroduction'),
            meta: {
              title: '星座介绍',
              auth: true,
            },
          },
          {
            path: 'satellite-introduction',
            name: 'SatelliteIntroduction',
            component: () => import('@/vue/business/plaform/SatelliteIntroduction'),
            meta: {
              title: '卫星介绍',
              auth: true,
            },
          },
          {
            path: 'constellation-banner',
            name: 'ConstellationBanner',
            component: () => import('@/vue/business/plaform/ConstellationBanner'),
            meta: {
              title: '轮播图',
              auth: true,
            },
          },
        ],
      },
      {
        path: 'product',
        redirect: 'product/image-product',
        name: 'Product',
        component: {
          render: (comp) => comp('router-view'), // 忽略中间层
        },
        meta: {
          title: '产品方案',
        },
        children: [
          {
            path: 'image-product',
            name: 'ImageProduct',
            component: () => import('@/vue/business/plaform/ImageProduct'),
            meta: {
              title: '遥感影像产品',
              auth: true,
            },
          },
          {
            path: 'thematic-product',
            name: 'ThematicProduct',
            component: () => import('@/vue/business/plaform/ThematicProduct'),
            meta: {
              title: '专题信息产品',
              auth: true,
            },
          },
          {
            path: 'application-scheme',
            name: 'ApplicationScheme',
            component: () => import('@/vue/business/plaform/ApplicationScheme'),
            meta: {
              title: '行业应用方案',
              auth: true,
            },
          },
        ],
      },
      {
        path: 'cooperation',
        redirect: 'cooperation/about-us',
        name: 'Cooperation',
        component: {
          render: (comp) => comp('router-view'), // 忽略中间层
        },
        meta: {
          title: '商务合作',
        },
        children: [
          {
            path: 'about-us',
            name: 'AboutUs',
            component: () => import('@/vue/business/plaform/AboutUs'),
            meta: {
              title: '关于我们',
              auth: true,
            },
          },
          {
            path: 'company-news',
            name: 'CompanyNews',
            component: () => import('@/vue/business/plaform/CompanyNews'),
            meta: {
              title: '公司资讯',
              auth: true,
            },
          },
          {
            path: 'cooperation-partner',
            name: 'CooperationPartner',
            component: () =>
              import('@/vue/business/plaform/CooperationPartner'),
            meta: {
              title: '合作伙伴',
              auth: true,
            },
          },
          {
            path: 'business-cooperation',
            name: 'BusinessCooperation',
            component: () =>
              import('@/vue/business/plaform/BusinessCooperation'),
            meta: {
              title: '商务合作',
              auth: true,
            },
          },
          {
            path: 'customer-service',
            name: 'CustomerService',
            component: () => import('@/vue/business/plaform/CustomerService'),
            meta: {
              title: '联系客服',
              auth: true,
            },
          },
        ],
      },
    ],
  },
  {
    path: 'rsdaily',
    redirect: 'rsdaily/city',
    name: 'RsDailyParent',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '遥感日报',
    },
    children: [
      {
        path: 'rs-daily',
        name: 'RsDaily',
        component: () => import('@/vue/business/rsdaily/RsDaily'),
        meta: {
          title: '日报编辑',
          auth: true,
        },
      },
    ],
  },
  {
    path: 'demo-data',
    redirect: 'demo-data/user-manual',
    name: 'DemoData',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '演示数据',
    },
    children: [
      {
        path: 'user-manual',
        name: 'UserManual',
        component: () => import('@/vue/business/demo_data/UserManual'),
        meta: {
          title: '用户手册',
          auth: true,
        },
      },
    ],
  },
]
