import React, { useState, useEffect } from 'react';
import './TaskPage.css';
import { useNavigate, useParams } from 'react-router-dom';
import { AddTaskPage } from './addTask';
import { request } from '../http';
import { Pagination } from './pagetation';


// 视图切换Tab组件
const ViewTabs = ({ activeView, onViewChange }) => {
  return (
    <div className="view-tabs">
      <button 
        className={`tab-btn ${activeView === 'list' ? 'active' : ''}`}
        onClick={() => onViewChange('list')}
      >
        清单
      </button>
      <button 
        className={`tab-btn ${activeView === 'board' ? 'active' : ''}`}
        onClick={() => onViewChange('board')}
      >
        看板
      </button>
    </div>
  );
};

// 筛选/排序栏
const TaskFilterBar = ({ openAddTask, activeView, onViewChange }) => {
  const navigate = useNavigate()

  const addTask = () => {
    openAddTask(true);
  }

  return (
    <div className="task-filter-bar">
      <ViewTabs activeView={activeView} onViewChange={onViewChange} />
      <button className="btn-add" onClick={addTask}>+ 新增任務</button>
      {/* <div className="filter-controls">
        <select className="filter-select">
          <option>未完成</option>
          <option>已完成</option>
        </select>
        <select className="filter-select">
          <option>篩選 1</option>
        </select>
        <select className="filter-select">
          <option>排序：拖曳以自訂</option>
        </select>
        <select className="filter-select">
          <option>分組：自訂分組</option>
        </select>
      </div> */}
    </div>
  );
};

// 清单视图组件
const ListView = ({pid}) => {
  const navigate = useNavigate();
  const [tasks, setTasks]= useState([]);
  const [taskOpen, setTaskOpen] = useState(false);
  const [editData, setEditData]= useState([]);
  const [parentId, setParentId]= useState(0);
  const [cpage, setCpage] = useState(1);
  const [total, setTotal] = useState(0);

  const columns = [
    { id: 'todo', title: '待处理', tasks: ['完成项目需求分析', '设计数据库结构'] },
    { id: 'inProgress', title: '进行中', tasks: ['开发用户认证模块'] },
    { id: 'review', title: '审核中', tasks: [] },
    { id: 'done', title: '已完成', tasks: [] },
  ];

  const openAddTask = (status) => {
    setTaskOpen(status);
  }

  const close= () => {
    openAddTask(false);
  }

  const addChildTask = async (id) => {
    setParentId(id);
    setEditData({});
    setTaskOpen(!taskOpen);
  }

  const deleteTask = async (id) => {
    const deleteResult = await request.delete(`/task/${id}`);
    // console.log(deleteResult);
    // window.onload.refresh();
    window.location.reload();
  }

  const editTask = async (id) => {
    const taskResult = await request.get(`/task/${id}`);
    console.log("taskResult", taskResult);
    // task.dueTime = task.deadline;
    const deadline = new Date(taskResult.data.dueTime).toLocaleDateString();
    const parentId = taskResult.data.parentId;
    setParentId(parentId);
    setEditData({deadline, ...taskResult.data});
    setTaskOpen(!taskOpen);
  }

  useEffect(()=> {
    const getTask = async ()=>{
      const tasks = await request.get(`/task/list/${cpage}/${pid}`);
      setTasks(tasks.data);
      setCpage(tasks.page.page);
      setTotal(tasks.page.total);
    }
    getTask();
  }, [cpage, pid])

  const pageChange = (page, pageSize) => {
    console.log("pageInfo", page, pageSize)
    setCpage(page)
  }

  const checkChild = (id) => {
    // navigate()
    navigate(`/child/${id}`);
  }

  return (
    <>
    <div className="task-list">
      <div className="task-group">
        <div className="group-header">
          <span>任务标题</span>
          <span>截止时间</span>
          <span>创建者</span>
          <span>创建时间</span>
          <span>任务状态</span>
          <span>操作</span>
          {/* <span>任務 ID</span> */}
        </div>
        <div className="group-content">
          {
          tasks.length > 0 && tasks.map(task => (
            <div  key={task.id} className="group-header">
            <span>{task.title}</span>
            <span>{task.creatorId}</span>
            <span>{task.createdTime}</span>
            <span>{columns[task.status].title}</span>
            <span>
            {/* <button className={`tab-btn active`} onClick={()=>checkChild(task.id)}>查看子任务</button> */}
            {/* <button className={`tab-btn active`} onClick={()=>addChildTask(task.id)}>添加子任务</button> */}
            <button className={`tab-btn active`} onClick={()=>editTask(task.id)}>编辑</button>
            <button className={`tab-btn active`} onClick={()=>deleteTask(task.id)}>删除</button>
            </span>
            {/* <span>{task.id}</span> */}
            </div>
            // <div key={task.id} className="task-item">
            //   <div className="task-title">{task.title}</div>
            //   <div className="task-deadline">{task.deadline}</div>
            //   <div className="task-creator">{task.creator}</div>
            //   <div className="task-created">{task.created}</div>
            //   <div className="task-id">{task.id}</div>
            // </div>
          ))}
          {/* <button className="btn-create-group">+ 建立新分組</button> */}
        </div>
      </div>
      {taskOpen && <AddTaskPage data={editData} onClose={close} parentId={parentId}/>}
    </div>
    <Pagination totalItems={total} currentPage={cpage} onPageChange={pageChange}/>
    </>
  );
};

// 看板视图组件
const BoardView = () => {
  // 模拟看板数据
  const columns = [
    { id: 'todo', title: '待处理', tasks: ['完成项目需求分析', '设计数据库结构'] },
    { id: 'inProgress', title: '进行中', tasks: ['开发用户认证模块'] },
    { id: 'review', title: '审核中', tasks: [] },
    { id: 'done', title: '已完成', tasks: [] },
  ];

  return (
    <div className="task-board">
      <div className="board-columns">
        {columns.map(column => (
          <div key={column.id} className="board-column">
            <div className="column-header">
              <h3>{column.title}</h3>
              <span className="task-count">{column.tasks.length}</span>
            </div>
            <div className="column-tasks">
              {column.tasks.map((task, index) => (
                <div key={index} className="task-card">
                  {task}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 页面容器组件
export const ChildContent = () => {
  const { pid } = useParams(); 
 
  const [activeNav, setActiveNav] = useState('mine');
  const [activeView, setActiveView] = useState('list'); // 控制清单/看板视图切换

  const [taskOpen, setTaskOpen] = useState(false);

  const openAddTask = (status) => {
    setTaskOpen(status);
  }

  const close= () => {
    openAddTask(false);
  }

  const handleNavClick = (key) => {
    setActiveNav(key);
    // 可根据导航切换加载不同数据
  };

  const handleViewChange = (view) => {
    setActiveView(view);
  };

  return (
    <>
    <TaskFilterBar openAddTask={openAddTask} activeView={activeView} onViewChange={handleViewChange} />
    <ListView pid={pid}/> 
    {taskOpen && <AddTaskPage onClose={close}/>}
    </>
  );
};

    