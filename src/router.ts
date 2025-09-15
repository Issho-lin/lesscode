/*
 * @Author: linqibin
 * @Date: 2022-11-23 17:41:26
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-24 14:13:30
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
/*
 * @Author: linqibin
 * @Date: 2022-11-08 08:39:42
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-08 17:23:08
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        component: () => import('@/pages/Home.vue')
    }, {
        path: '/preview',
        component: () => import('@/pages/Preview.vue')
    }
]

const router = createRouter({
    routes,
    history: createWebHistory()
})

export default router