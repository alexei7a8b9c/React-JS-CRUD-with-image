import React, { useState, useEffect } from 'react';
import ImageUpload from './ImageUpload';
import './ItemForm.css';

const ItemForm = ({ onSubmit, editingItem, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: ''
  });

  useEffect(() => {
    if (editingItem) {
      setFormData({
        title: editingItem.title || '',
        description: editingItem.description || '',
        image: editingItem.image || ''
      });
    } else {
      setFormData({
        title: '',
        description: '',
        image: ''
      });
    }
  }, [editingItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (imageUrl) => {
    setFormData(prev => ({
      ...prev,
      image: imageUrl
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Пожалуйста, введите название');
      return;
    }
    onSubmit(formData);
    if (!editingItem) {
      setFormData({
        title: '',
        description: '',
        image: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <h2>{editingItem ? 'Редактировать' : 'Добавить новый элемент'}</h2>
      
      <div className="form-group">
        <label>Название *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Введите название"
          required
        />
      </div>

      <div className="form-group">
        <label>Описание</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Введите описание"
          rows="4"
        />
      </div>

      <div className="form-group">
        <label>Изображение</label>
        <ImageUpload
          onImageChange={handleImageChange}
          currentImage={formData.image}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {editingItem ? 'Обновить' : 'Добавить'}
        </button>
        {editingItem && (
          <button type="button" onClick={onCancel} className="cancel-btn">
            Отмена
          </button>
        )}
      </div>
    </form>
  );
};

export default ItemForm;