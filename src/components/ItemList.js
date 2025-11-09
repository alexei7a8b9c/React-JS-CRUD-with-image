import React from 'react';
import './ItemList.css';

const ItemList = ({ items, onEdit, onDelete }) => {
  if (items.length === 0) {
    return (
      <div className="no-items">
        <p>Нет элементов для отображения</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      <h2>Список элементов</h2>
      <div className="items-grid">
        {items.map(item => (
          <div key={item.id} className="item-card">
            {item.image && (
              <div className="item-image">
                <img src={item.image} alt={item.title} />
              </div>
            )}
            <div className="item-content">
              <h3 className="item-title">{item.title}</h3>
              {item.description && (
                <p className="item-description">{item.description}</p>
              )}
              <div className="item-meta">
                <small>Создан: {new Date(item.createdAt).toLocaleDateString()}</small>
              </div>
              <div className="item-actions">
                <button 
                  onClick={() => onEdit(item)}
                  className="edit-btn"
                >
                  Редактировать
                </button>
                <button 
                  onClick={() => onDelete(item.id)}
                  className="delete-btn"
                >
                  Удалить
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemList;