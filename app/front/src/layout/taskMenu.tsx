import React, { useState, useEffect, useRef } from'react';
import './TaskMenu.css';
import { useNavigate } from 'react-router-dom';

export const TaskMenu = () => {
  const navigate = useNavigate();
  // 状态管理
  const [activeItem, setActiveItem] = useState('mine');
  const [expandedGroups, setExpandedGroups] = useState({
    quickAccess: true,
    collaboration: false
  });
  const [isClickOutside, setIsClickOutside] = useState(false);
  const menuRef = useRef(null);

  // 菜单项数据
  const navItems = [
    { path:'/all', key:'all', label: '全部任务' },
    { path:'/', key:'mine', label: '我负责的' },
    { path:'/follow', key: 'follow', label: '关注' }
  ];

  const quickAccessItems = [
    { key: 'all', label: '全部任务' },
    { key: 'created', label: '我建立的' },
    { key: 'assigned', label: '我分配的' },
    { key: 'done', label: '已完成' }
  ];

  const collaborationItems = [
    { key: 'team', label: '团队项目' },
    { key: 'personal', label: '个人项目' }
  ];

  // 切换分组展开/折叠状态
  const toggleGroup = (group) => {
    setExpandedGroups(prev => ({
     ...prev,
      [group]:!prev[group]
    }));
  };

  // 处理菜单项点击
  const handleItemClick = (itemKey, path) => {
    setActiveItem(itemKey);
    navigate(path)
  };

  // 点击外部关闭所有下拉菜单
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current &&!menuRef.current.contains(event.target)) {
        setExpandedGroups({
          quickAccess: false,
          collaboration: false
        });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <aside className="task-menu" ref={menuRef}>
      <div className="menu-header">任务</div>
      
      {/* 一级菜单项 */}
      <nav className="main-nav">
        {navItems.map(item => (
          <button
            key={item.key}
            className={`nav-button ${activeItem === item.key? 'active' : ''}`}
            onClick={() => handleItemClick(item.key, item.path)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      
      {/* 快速存取下拉菜单 */}
      <div className="menu-group">
        <div
          className="group-header"
          onClick={() => toggleGroup('quickAccess')}
        >
          <span>快速存取</span>
          <i className={`arrow`}>
            {expandedGroups.quickAccess? '▲' : '▼'}
          </i>
        </div>
        
        {expandedGroups.quickAccess && (
          <div className="submenu">
            {quickAccessItems.map(item => (
              <button
                key={item.key}
                className={`submenu-item ${activeItem === item.key? 'active' : ''}`}
                onClick={() => handleItemClick(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* 协作清单下拉菜单 */}
      <div className="menu-group">
        <button
          className="group-header"
          onClick={() => toggleGroup('collaboration')}
        >
          <span>协作清单</span>
          
          <i className={`arrow ${expandedGroups.collaboration? 'up' : 'down'}`}>
            {expandedGroups.collaboration? '▲' : '▼'}
          </i>
        </button>
        
        {expandedGroups.collaboration && (
          <div className="submenu">
            {collaborationItems.map(item => (
              <button
                key={item.key}
                className={`submenu-item ${activeItem === item.key? 'active' : ''}`}
                onClick={() => handleItemClick(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};


    