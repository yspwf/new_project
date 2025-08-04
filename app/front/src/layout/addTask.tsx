import React, { useState, useEffect, useRef } from'react';
import './AddTaskPage.css';
import { request } from '../http';

export const AddTaskPage = ({ onClose, onSubmit, data ={}, parentId=0 }) => { 
  console.log('AddTaskPage', data, parentId)
  const [title, setTitle] = useState(()=> {
    if(Object.keys(data).length>0 && parentId>0){
      return '更新任务';
    }else{
      return parentId>0 ? '新增子任务' : (Object.keys(data).length>0 ? '更新任务':'新增任务')
    }
  })

  const priorityMap = {
    high: '高',
    medium: '中',
    low: '低'
  };

  const statusMap = {
    todo: '待办',
    inProgress: '进行中',
    review: '审核中',
    done: '已完成'
  };

  const [task, setTask] = useState(() => ({
    title: '',
    description: '',
    deadline: '',
    assignee: '',
    assigneeId: '',
    // priority: 'medium',
    // status: 'todo',
    ...data,
    parentId,
    priority: Object.keys(priorityMap)[data.priority] ?? 'medium',
    status: Object.keys(statusMap)[data.status] ?? 'todo',
  }));
  
  // 下拉菜单状态
  const [priorityOpen, setPriorityOpen] = useState(false);
  const [assigneeOpen, setAssigneeOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  
  // 下拉菜单引用
  const priorityRef = useRef(null);
  const assigneeRef = useRef(null);
  const statusRef = useRef(null);
  

  // 模拟可选用户数据
  const users = [
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
    { id: 4, name: '赵六' }
  ];
  
  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (priorityRef.current &&!priorityRef.current.contains(event.target)) {
        setPriorityOpen(false);
      }
      if (assigneeRef.current &&!assigneeRef.current.contains(event.target)) {
        setAssigneeOpen(false);
      }
      if (statusRef.current &&!statusRef.current.contains(event.target)) {
        setStatusOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // 处理表单输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTask(prev => ({...prev, [name]: value }));
  };
  
  // 处理下拉选项选择
  const handleSelectPriority = (value) => {
    setTask(prev => ({...prev, priority: value }));
    setPriorityOpen(false);
  };
  
  const handleSelectAssignee = (userId) => {
    const userName = users.find(user => user.id === userId)?.name || '';
    setTask(prev => ({...prev, assignee: userName }));
    setTask(prev => ({...prev, assigneeId: userId }));
    setAssigneeOpen(false);
  };
  
  const handleSelectStatus = (value) => {
    setTask(prev => ({...prev, status: value }));
    setStatusOpen(false);
  };
  
  // 处理表单提交
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    // 简单验证
    if (!task.title.trim()) {
      alert('请输入任务标题');
      return;
    }
    console.log(task);
    task.dueTime = task.deadline;
    task.parentId = parentId;
    const addres = await request.post('/task', {...task});
    if(addres.success){
      onClose && onClose();
      window.location.reload();
    }
  };
  
  // 格式化优先级显示文本
  const getPriorityText = (priority) => {
    // console.log(priority);
    return priorityMap[priority] || '中';
  };
  
  // 格式化状态显示文本
  const getStatusText = (status) => {
    return statusMap[status] || '待办';
  };
  
  return (
    <div className="add-task-container">
      <div className="add-task-overlay" onClick={onClose}></div>
      <div className="add-task-modal">
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          {/* <button className="close-btn" onClick={onClose}>×</button> */}
        </div>

        <form className="task-form" onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">任务标题 <span className="required">*</span></label>
            <input
              type="text"
              id="title"
              name="title"
              value={task.title}
              onChange={handleInputChange}
              className="form-input"
              placeholder="请输入任务标题"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="description">任务描述</label>
            <textarea
              id="description"
              name="description"
              value={task.description}
              onChange={handleInputChange}
              className="form-textarea"
              placeholder="请输入任务详细描述"
              rows="4"
            ></textarea>
          </div>
          
          <div className="form-row">
            <div className="form-group half-width">
              <label className="form-label" htmlFor="deadline">截止时间</label>
              {/* {task.deadline.replaceAll('/', '-')} */}
              <input
                type="date"
                id="deadline"
                name="deadline"
                value={task.deadline}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            
            <div className="form-group half-width" ref={priorityRef}>
              <label className="form-label">优先级</label>
              <div className="dropdown-container">
                <button
                  type="button"
                  className="dropdown-button"
                  onClick={() => setPriorityOpen(!priorityOpen)}
                >
                  {getPriorityText(task.priority)}
                  <span className={`arrow ${priorityOpen? 'up' : 'down'}`}></span>
                </button>
                {priorityOpen && (
                  <div className="dropdown-menu">
                    <div className="dropdown-item" onClick={() => handleSelectPriority('high')}>高</div>
                    <div className="dropdown-item" onClick={() => handleSelectPriority('medium')}>中</div>
                    <div className="dropdown-item" onClick={() => handleSelectPriority('low')}>低</div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group half-width" ref={assigneeRef}>
              <label className="form-label">负责人</label>
              <div className="dropdown-container">
                <button
                  type="button"
                  className="dropdown-button"
                  onClick={() => setAssigneeOpen(!assigneeOpen)}
                >
                  {task.assignee || '选择负责人'}
                  <span className={`arrow ${assigneeOpen? 'up' : 'down'}`}></span>
                </button>
                {assigneeOpen && (
                  <div className="dropdown-menu">
                    {users.map(user => (
                      <div
                        key={user.id}
                        className="dropdown-item"
                        onClick={() => handleSelectAssignee(user.id)}
                      >
                        {user.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            <div className="form-group half-width" ref={statusRef}>
              <label className="form-label">状态</label>
              <div className="dropdown-container">
                <button
                  type="button"
                  className="dropdown-button"
                  onClick={() => setStatusOpen(!statusOpen)}
                >
                  {getStatusText(task.status)}
                  <span className={`arrow ${statusOpen? 'up' : 'down'}`}></span>
                </button>
                {statusOpen && (
                  <div className="dropdown-menu">
                    <div className="dropdown-item" onClick={() => handleSelectStatus('todo')}>待办</div>
                    <div className="dropdown-item" onClick={() => handleSelectStatus('inProgress')}>进行中</div>
                    <div className="dropdown-item" onClick={() => handleSelectStatus('review')}>审核中</div>
                    <div className="dropdown-item" onClick={() => handleSelectStatus('done')}>已完成</div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn cancel-btn" onClick={onClose}>取消</button>
            <button type="submit" className="btn submit-btn">{title}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

