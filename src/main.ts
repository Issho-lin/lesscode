/*
 * @Author: linqibin
 * @Date: 2022-11-07 14:48:20
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-30 09:08:02
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import store from './store'
import 'element-plus/theme-chalk/el-message.css'
// import './styles/element/index.scss'

createApp(App).use(router).use(store).mount('#app')
