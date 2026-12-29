/**
 * 导航菜单配置
 */

import AdminContent from '../views/admin/layout/Content'

export default [
  {
    path: '',
    name: 'Dashboard',
    component: () => import('../views/admin/dashboard'),
    meta: {
      title: '仪表盘'
    }
  },
  {
    path: 'record',
    redirect: 'record/exception',
    name: 'Record',
    component: AdminContent,
    meta: {
      title: '运行记录'
    },
    children: [
      {
        path: 'exception',
        name: 'ExceptionRecord',
        component: () => import('../views/admin/record/exception'),
        meta: {
          title: '异常记录',
          auth: true
        }
      },
    ]
  },
  {
    path: 'auth',
    redirect: 'auth/user',
    name: 'Auth',
    component: AdminContent,
    meta: {
      title: '权限控制'
    },
    children: [
      {
        path: 'user',
        name: 'User',
        component: () => import('../views/admin/auth/user'),
        meta: {
          title: '用户',
          auth: true
        }
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('../views/admin/auth/role'),
        meta: {
          title: '角色',
          auth: true
        }
      },
      {
        path: 'permission',
        name: 'Permission',
        component: () => import('../views/admin/auth/permission'),
        meta: {
          title: '权限',
          auth: true
        }
      },
    ]
  },
  {
    path: 'business',
    redirect: 'business/category',
    name: 'Business',
    component: AdminContent,
    meta: {
      title: '古树名木'
    },
    children: [
      {
        path: 'plan-area',
        name: 'PlanArea',
        component: () => import('../views/admin/business/planArea'),
        meta: {
          title: '规划区域',
          auth: true
        }
      }, {
        path: 'plan-category',
        name: 'PlanCategory',
        component: () => import('../views/admin/business/planCategory'),
        meta: {
          title: '规划分类',
          auth: true
        }
      },
      {
        path: 'tree-info',
        name: 'TreeInfo',
        component: () => import('../views/admin/business/treeInfo'),
        meta: {
          title: '树信息',
          auth: true
        }
      },
    ]
  }
]