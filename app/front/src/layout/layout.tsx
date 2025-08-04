// import { SideMenu  } from '../slider';
// export const Layout = () => {
//   return <div>
//     <SideMenu/> this is layout</div>
// }

// import React, { useState } from 'react';
// import {
//   DesktopOutlined,
//   FileOutlined,
//   PieChartOutlined,
//   TeamOutlined,
//   UserOutlined,
// } from '@ant-design/icons';
// import type { MenuProps } from 'antd';
// import { Breadcrumb, Layout, Menu, theme } from 'antd';
 
// const { Header, Content, Footer, Sider } = Layout;
 
// type MenuItem = Required<MenuProps>['items'][number];
 
// function getItem(
//   label: React.ReactNode,
//   key: React.Key,
//   icon?: React.ReactNode,
//   children?: MenuItem[],
// ): MenuItem {
//   return {
//     key,
//     icon,
//     children,
//     label,
//   } as MenuItem;
// }
 
// const items: MenuItem[] = [
//   getItem('Option 1', '1', <PieChartOutlined />),
//   getItem('Option 2', '2', <DesktopOutlined />),
//   getItem('User', 'sub1', <UserOutlined />, [
//     getItem('Tom', '3'),
//     getItem('Bill', '4'),
//     getItem('Alex', '5'),
//   ]),
//   getItem('Team', 'sub2', <TeamOutlined />, [getItem('Team 1', '6'), getItem('Team 2', '8')]),
//   getItem('Files', '9', <FileOutlined />),
// ];
 
// export const MainLayout = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const {
//     token: { colorBgContainer },
//   } = theme.useToken();
 
//   return (
//     <Layout style={{ minHeight: '100vh', minWidth: '100vw' }}>
//       <Sider style={{ paddingTop: '5vh'}} collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
//         {/* <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)' }} /> */}
//         <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items} />
//       </Sider>
//       <Layout className="site-layout">
//         {/* <Header style={{ padding: 0, background: colorBgContainer }} /> */}
//         <Header/>
//         <Content style={{ margin: '0 16px' }}>
//           <Breadcrumb style={{ margin: '16px 0' }}>
//             <Breadcrumb.Item>User</Breadcrumb.Item>
//             <Breadcrumb.Item>Bill</Breadcrumb.Item>
//           </Breadcrumb>
//           <div style={{ padding: 24, minHeight: 360, background: colorBgContainer }}>
//             Bill is a cat.
//           </div>
//         </Content>
//         <Footer style={{ textAlign: 'center' }}>Ant Design ©2023 Created by Ant UED</Footer>
//       </Layout>
//     </Layout>
//   );
// };

import React, { useState, useRef, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import './layout.css';
import { TaskMenu } from './taskMenu';
import { TaskContent } from './taskContent'


// 页面容器组件
export const MainLayout = () => {
  const [activeNav, setActiveNav] = useState('mine'); // 控制左侧选中态
  const [activeView, setActiveView] = useState('list'); // 控制视图切换

  const handleNavClick = (key) => {
    setActiveNav(key);
    // 可扩展：根据导航切换请求不同任务数据
  };

  const handleViewChange = (view) => {
    setActiveView(view);
  };

  return (
    <div className="task-page">
      {/* <TaskSidebar onNavClick={handleNavClick} activeNav={activeNav} /> */}
      <aside className="task-sidebar">
      <TaskMenu/>
      </aside>
     
      <main className="task-main">
        {/* <TaskFilterBar activeView={activeView} onViewChange={handleViewChange} />
        {activeView === 'list' ? <ListView /> : <BoardView />} */}
        <Outlet/>
        {/* <TaskContent/> */}
      </main>
    </div>
  );
};



// // 左侧导航组件
// const TaskSidebar = ({ onNavClick, activeNav }) => {
//   const navItems = [
//     { label: '我負責的', key: 'mine' },
//     { label: '關注', key: 'follow' },
//     { label: '全部任務', key: 'all' },
//     { label: '我建立的', key: 'created' },
//     { label: '我分配的', key: 'assigned' },
//     { label: '已完成', key: 'done' },
//   ];

//   return (
//     <aside className="task-sidebar">
//       <div className="sidebar-header">任務</div>
//       <nav>
//         {navItems.map((item) => (
//           <button
//             key={item.key}
//             className={`nav-item ${activeNav === item.key ? 'active' : ''}`}
//             onClick={() => onNavClick(item.key)}
//           >
//             {item.label}
//           </button>
//         ))}
//       </nav>
//     </aside>
//   );
// };

// // 视图切换Tab组件
// const ViewTabs = ({ activeView, onViewChange }) => {
//   return (
//     <div className="view-tabs">
//       <button 
//         className={`tab-btn ${activeView === 'list' ? 'active' : ''}`}
//         onClick={() => onViewChange('list')}
//       >
//         清單
//       </button>
//       <button 
//         className={`tab-btn ${activeView === 'board' ? 'active' : ''}`}
//         onClick={() => onViewChange('board')}
//       >
//         看板
//       </button>
//     </div>
//   );
// };

// // 筛选/排序栏
// const TaskFilterBar = ({ activeView, onViewChange }) => {
//   return (
//     <div className="task-filter-bar">
//       <ViewTabs activeView={activeView} onViewChange={onViewChange} />
//       <button className="btn-add">+ 新增任務</button>
//       <div className="filter-controls">
//         <select className="filter-select">
//           <option>未完成</option>
//           <option>已完成</option>
//         </select>
//         <select className="filter-select">
//           <option>篩選 1</option>
//         </select>
//         <select className="filter-select">
//           <option>排序：拖曳以自訂</option>
//         </select>
//         <select className="filter-select">
//           <option>分組：自訂分組</option>
//         </select>
//       </div>
//     </div>
//   );
// };

// // 清单视图组件
// const ListView = () => {
//   // 模拟任务数据
//   const tasks = [
//     { id: 'TSK-001', title: '完成项目需求分析', deadline: '2023-10-15', creator: '张三', created: '2023-10-01' },
//     { id: 'TSK-002', title: '设计数据库结构', deadline: '2023-10-20', creator: '李四', created: '2023-10-02' },
//     { id: 'TSK-003', title: '开发用户认证模块', deadline: '2023-10-25', creator: '王五', created: '2023-10-03' },
//   ];

//   return (
//     <div className="task-list">
//       <div className="task-group">
//         <div className="group-header">
//           <span>任務標題</span>
//           <span>截止時間</span>
//           <span>建立者</span>
//           <span>建立時間</span>
//           <span>任務 ID</span>
//         </div>
//         <div className="group-content">
//           {tasks.map(task => (
//             <div key={task.id} className="task-item">
//               <div className="task-title">{task.title}</div>
//               <div className="task-deadline">{task.deadline}</div>
//               <div className="task-creator">{task.creator}</div>
//               <div className="task-created">{task.created}</div>
//               <div className="task-id">{task.id}</div>
//             </div>
//           ))}
//           <button className="btn-create-group">+ 建立新分組</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // 看板视图组件
// const BoardView = () => {
//   // 模拟看板数据
//   const columns = [
//     { id: 'todo', title: '待处理', tasks: ['完成项目需求分析', '设计数据库结构'] },
//     { id: 'inProgress', title: '进行中', tasks: ['开发用户认证模块'] },
//     { id: 'review', title: '审核中', tasks: [] },
//     { id: 'done', title: '已完成', tasks: [] },
//   ];

//   return (
//     <div className="task-board">
//       <div className="board-columns">
//         {columns.map(column => (
//           <div key={column.id} className="board-column">
//             <div className="column-header">
//               <h3>{column.title}</h3>
//               <span className="task-count">{column.tasks.length}</span>
//             </div>
//             <div className="column-tasks">
//               {column.tasks.map((task, index) => (
//                 <div key={index} className="task-card">
//                   {task}
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// // 页面容器组件
// export const MainLayout = () => {
//   const [activeNav, setActiveNav] = useState('mine');
//   const [activeView, setActiveView] = useState('list'); // 控制清单/看板视图切换

//   const handleNavClick = (key) => {
//     setActiveNav(key);
//     // 可根据导航切换加载不同数据
//   };

//   const handleViewChange = (view) => {
//     setActiveView(view);
//   };

//   return (
//     <div className="task-page">
//       <TaskSidebar onNavClick={handleNavClick} activeNav={activeNav} />
//       <main className="task-main">
//         <TaskFilterBar activeView={activeView} onViewChange={handleViewChange} />
//         {activeView === 'list' ? <ListView /> : <BoardView />}
//       </main>
//     </div>
//   );
// };


    

// // 左侧导航组件
// const TaskSidebar = ({ onNavClick, activeNav }) => {
//   const navItems = [
//     { label: '我負責的', key: 'mine' },
//     { label: '關注', key: 'follow' },
//     { label: '全部任務', key: 'all' },
//     { label: '我建立的', key: 'created' },
//     { label: '我分配的', key: 'assigned' },
//     { label: '已完成', key: 'done' },
//   ];

//   return (
//     <aside className="task-sidebar">
//       <div className="sidebar-header">任務</div>
//       <nav>
//         {navItems.map((item) => (
//           <button
//             key={item.key}
//             className={`nav-item ${activeNav === item.key ? 'active' : ''}`}
//             onClick={() => onNavClick(item.key)}
//           >
//             {item.label}
//           </button>
//         ))}
//       </nav>
//     </aside>
//   );
// };

// // 右侧主内容 - 筛选/排序栏
// const TaskFilterBar = () => {
//   return (
//     <div className="task-filter-bar">
//       <div className="view-switch">
//         <button className="active">清單</button>
//         <button>看板</button>
//       </div>
//       <button className="btn-add">+ 新增任務</button>
//       <div className="filter-controls">
//         <select className="filter-select">
//           <option>未完成</option>
//           <option>已完成</option>
//         </select>
//         <select className="filter-select">
//           <option>篩選 1</option>
//         </select>
//         <select className="filter-select">
//           <option>排序：拖曳以自訂</option>
//         </select>
//         <select className="filter-select">
//           <option>分組：自訂分組</option>
//         </select>
//       </div>
//     </div>
//   );
// };

// // 任务项组件
// const TaskItem = ({ task }) => {
//   return (
//     <div className="task-item">
//       <span className="task-title">{task.title}</span>
//       <span className="task-deadline">{task.deadline}</span>
//       <span className="task-creator">{task.creator}</span>
//       <span className="task-created">{task.createdAt}</span>
//       <span className="task-id">{task.id}</span>
//     </div>
//   );
// };

// // 右侧主内容 - 任务列表
// const TaskList = () => {
//   // 模拟任务数据
//   const tasks = [
//     {
//       id: 'TSK-001',
//       title: '完成项目需求分析',
//       deadline: '2023-12-15',
//       creator: '张三',
//       createdAt: '2023-12-01'
//     },
//     {
//       id: 'TSK-002',
//       title: '设计数据库结构',
//       deadline: '2023-12-20',
//       creator: '李四',
//       createdAt: '2023-12-02'
//     },
//     {
//       id: 'TSK-003',
//       title: '开发用户认证模块',
//       deadline: '2023-12-25',
//       creator: '王五',
//       createdAt: '2023-12-03'
//     }
//   ];

//   return (
//     <div className="task-list">
//       <div className="task-group">
//         <div className="group-header">
//           <span>任務標題</span>
//           <span>截止時間</span>
//           <span>建立者</span>
//           <span>建立時間</span>
//           <span>任務 ID</span>
//         </div>
//         <div className="group-content">
//           {tasks.length > 0 ? (
//             tasks.map(task => <TaskItem key={task.id} task={task} />)
//           ) : (
//             <>
//               <p>未分組 0</p>
//               <button className="btn-create-group">+ 建立新分組</button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // 页面容器组件
// export const MainLayout = () => {
//   const [activeNav, setActiveNav] = useState('mine'); // 控制左侧选中态

//   const handleNavClick = (key) => {
//     setActiveNav(key);
//     // 可扩展：根据导航切换请求不同任务数据
//   };

//   return (
//     <div className="task-page">
//       <TaskSidebar onNavClick={handleNavClick} activeNav={activeNav} />
//       <main className="task-main">
//         <TaskFilterBar />
//         <TaskList />
//       </main>
//     </div>
//   );
// };

