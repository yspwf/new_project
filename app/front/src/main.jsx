import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import { Login } from './login';
// import 'antd/dist/reset.css'; // antd重置样式表
import { Provider } from 'react-redux';
import { store } from './store/reducer';
import { router } from './router'
import { RouterProvider } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
  </Provider>
)
