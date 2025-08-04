import { createBrowserRouter } from 'react-router-dom';

// import Login from './login'
import { Login } from './login';
import { MainLayout } from './layout/layout'
import { AuthRoute } from './auth';
import { AddTaskPage } from './layout/addTask';
import { TaskContent } from './layout/taskContent';
import { ChildContent } from './layout/childContent';
import { AllContent } from './layout/allContent';
import { FollowContent } from './layout/follow';


export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthRoute><MainLayout/></AuthRoute>,
    children: [
      {
        path: '/',
        index: true,
        element: <TaskContent/>
      },
      {
        path: '/all',
        element: <AllContent/>
      },
      {
        path: '/add',
        element: <AddTaskPage/>
      },
      {
        path: '/follow',
        element: <FollowContent/>
      },
      {
        path: '/child/:pid',
        element: <ChildContent/>
      }
    ]
  },
  {
    path: '/login',
    element: <Login />,
  },
]);
