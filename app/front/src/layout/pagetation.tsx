import React, { useState, useEffect } from'react';
import './Pagination.css';

export const Pagination = ({ 
  totalItems,         // 总条数
  pageSize = 10,      // 每页条数
  currentPage = 1,    // 当前页码
  onPageChange,       // 页码变化回调
  pageSizeOptions = [10, 20, 50, 100]  // 每页条数选项
}) => {
  // 计算总页数
  const totalPages = Math.ceil(totalItems / pageSize);

  // 处理页码变化
  const handlePageClick = (page) => {
    if (page < 1 || page > totalPages) return;
    onPageChange(page, pageSize);
  };

  // 处理每页条数变化
  const handlePageSizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    onPageChange(1, newSize);  // 重置到第一页
  };

  // 生成页码列表（最多显示5个页码）
  const generatePageNumbers = () => {
    const pages = [];
    const maxDisplay = 5;

    // 总页数小于等于最大显示数，直接显示所有页码
    if (totalPages <= maxDisplay) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // 显示当前页附近的页码，前后加省略号
      pages.push(1);
      
      if (currentPage > 3) pages.push('...');
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  // 无数据或只有一页时不显示分页
  if (totalItems <= 0 || totalPages < 1) return null;

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        共 {totalItems} 条，每页 {pageSize} 条
      </div>
      
      <div className="pagination-controls">
        {/* 上一页 */}
        <button
          className="page-btn"
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
        >
          上一页
        </button>

        {/* 页码列表 */}
        {generatePageNumbers().map((page, index) => (
          <button
            key={index}
            className={`page-btn ${typeof page === 'number' && currentPage === page? 'active' : ''} ${typeof page!== 'number'? 'ellipsis' : ''}`}
            onClick={() => typeof page === 'number' && handlePageClick(page)}
            disabled={typeof page!== 'number'}
          >
            {page}
          </button>
        ))}

        {/* 下一页 */}
        <button
          className="page-btn"
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          下一页
        </button>
      </div>
      
      {/* 每页条数选择 */}
      <div className="page-size-selector">
        <span>每页显示：</span>
        <select
          value={pageSize}
          onChange={handlePageSizeChange}
          className="page-size-select"
        >
          {pageSizeOptions.map(size => (
            <option key={size} value={size}>
              {size} 条
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
