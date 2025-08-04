import React, { useState, useEffect } from 'react';
import './TaskPage.css';
import { useNavigate } from 'react-router-dom';
import { AddTaskPage } from './addTask';
import { request } from '../http';
import { Pagination } from './pagetation';
import { message, Select, TimePicker, DatePicker} from 'antd';
const { Option } = Select;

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
const TaskFilterBar = ({setQuerys, openAddTask, activeView, onViewChange }) => {
  
  const [query, setQuery] = useState({});
  // const [startTime, setStartTime] = useState(null);
  // const [endTime, setEndTime] = useState(null);

  const addTask = () => {
    openAddTask(true);
  }

  function getUser(value) {
    setQuery({...query, userId: value})
  }

  const getStartTime = (date, dateString) => {
    setQuery({...query, startTime: date !== null ? dateString: ''})
  };

  const getEndTime = (date, dateString) => {
    setQuery({...query, endTime: date !== null ? dateString: ''});
  };

  function objectToQuery(obj) {
    let query = Object.entries(obj)
      .map(([key, value]) => encodeURIComponent(key) + '=' + encodeURIComponent(value))
      .join('&');
    return query;
  }

  const search = async () => {
    console.log(query)
    setQuerys && setQuerys(query)
    // const params = objectToQuery(query);
    // const tasks = await request.get(`/task/list?${params}`);
  }


  return (
    <div className="task-filter-bar">
      <ViewTabs activeView={activeView} onViewChange={onViewChange} />
      <button className="btn-add" onClick={addTask}>+ 新增任务</button>
      <div className="filter-controls">
        {/* <select className="filter-select" onChange={taskStatus}>
          <option>未完成</option>
          <option></option>
        </select> */}
        <Select
    showSearch
    style={{ width: 100 }}
    placeholder="创建人"
    optionFilterProp="children"
    onChange={getUser}
    filterOption={(input, option) =>
      option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
    }
  >
    <Option value="1">test</Option>
    <Option value="2">user1</Option>
  </Select>
   <DatePicker onChange={getStartTime} placeholder="开始时间"  format="YYYY-MM-DD" />
   <DatePicker onChange={getEndTime}  placeholder="结束时间"  format="YYYY-MM-DD" />

        {/* <select className="filter-select">
          <option>篩選 1</option>
        </select>
        <select className="filter-select">
          <option>排序：拖曳以自訂</option>
        </select>
        <select className="filter-select">
          <option>分組：自訂分組</option>
        </select> */}
      </div>
      <button className="btn-add" onClick={search}>搜索</button>
    </div>
  );
};

// 清单视图组件
const ListView = ({setQuerys, tasks, total, cpage, children}) => {
  const navigate = useNavigate();
  // const [tasks, setTasks]= useState([]);
  const [taskOpen, setTaskOpen] = useState(false);
  const [editData, setEditData]= useState([]);
  const [parentId, setParentId]= useState(0);
  // const [cpage, setCpage] = useState(1);
  // const [total, setTotal] = useState(0);

  // const [query, setQuery] = useState({cpage:1, total:0});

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

  const focusTask = async (id) => {
    const focusResult = await request.post('/focus/task', {taskId: id});
    console.log("focusResult", focusResult)
    message.success('关注成功')
  }

  const deleteTask = async (id) => {
    const deleteResult = await request.delete(`/task/${id}`);
    // console.log(deleteResult);
    // window.onload.refresh();
    window.location.reload();
  }

  const editTask = async (id) => {
    const taskResult = await request.get(`/task/${id}`);
    // console.log("taskResult", taskResult);
    // task.dueTime = task.deadline;
    const deadline = new Date(taskResult.data.dueTime).toLocaleDateString();
    setEditData({deadline, ...taskResult.data});
    setTaskOpen(!taskOpen);
  }

  // useEffect(()=> {
  //   const getTask = async ()=>{
  //     const tasks = await request.get(`/task/list`);
  //     setTasks(tasks.data);
  //     setCpage(tasks.page.page);
  //     setTotal(tasks.page.total);
  //   }
  //   getTask();
  // }, [cpage])

  const pageChange = (page, pageSize) => {
    console.log("pageInfo", page, pageSize)
    // setCpage && setCpage(page)
    setQuerys({page})
  }

  const queryChange = (value) => {
    console.log("queryChange", value);
    setQuerys({...value})
  }

  
  return (
    <>
    {children}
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
            { task.status <=2 ? <button className={`tab-btn active`} onClick={()=>focusTask(task.id)}>关注任务</button> : null }
            {/* { task.status <=2 ? <button className={`tab-btn active`} onClick={()=>editTask(task.id)}>编辑</button> : null } */}
            <button className={`tab-btn active`} onClick={()=>deleteTask(task.id)}>删除</button>
            </span>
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
export const AllContent = () => {
  const [activeNav, setActiveNav] = useState('mine');
  const [activeView, setActiveView] = useState('list'); // 控制清单/看板视图切换

  const [taskOpen, setTaskOpen] = useState(false);

  const [tasks, setTasks]= useState([]);
  // const [taskOpen, setTaskOpen] = useState(false);
  // const [editData, setEditData]= useState([]);
  // const [parentId, setParentId]= useState(0);
  const [page, setCpage] = useState(1);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState({page:1});

  function objectToQuery(obj) {
    let query = Object.entries(obj)
      .map(([key, value]) => { 
        console.log("value", value);
        if(value){
          console.log('232')
          return encodeURIComponent(key) + '=' + encodeURIComponent(value);
        }
      }).filter(item => item != undefined).join('&');
      console.log("query",query)
    return query;
  }

  // const search = async () => {
  //   const params = objectToQuery(query);
  //   const tasks = await request.get(`/task/list?${params}`);
  // }

  useEffect(()=> {
    const getTask = async ()=>{
      const params = objectToQuery(query);
      const tasks = await request.get(`/task/list?${params}`);
      console.log(tasks);
      setTasks(tasks.data);
      setCpage(tasks.page.page);
      setTotal(tasks.page.total);
    }
    getTask();
  }, [query])

  const setQuerys = (value) => {
    console.log(value)
    setQuery({...query, ...value});
  }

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
    <TaskFilterBar setQuerys={setQuerys} openAddTask={openAddTask} activeView={activeView} onViewChange={handleViewChange} />
    {activeView === 'list' ? <ListView tasks={tasks} total={total} cpage={page} setQuerys={setQuerys}/> : <BoardView />}
    {taskOpen && <AddTaskPage onClose={close}/>}
    </>
  );
};

    