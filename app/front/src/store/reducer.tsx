import { configureStore } from '@reduxjs/toolkit'

import userReducer from './userRedux'

export const store = configureStore({
  reducer: {
    // 注册子模块
    user: userReducer
  }
})
