import React, { useState, useEffect } from 'react';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import { api } from './services/api';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);

  // Загрузка элементов при монтировании
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await api.getItems();
      setItems(data);
    } catch (error) {
      console.error('Ошибка при загрузке элементов:', error);
      alert('Ошибка при загрузке элементов');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateItem = async (itemData) => {
    try {
      const newItem = await api.createItem(itemData);
      setItems(prev => [...prev, newItem]);
      alert('Элемент успешно создан!');
    } catch (error) {
      console.error('Ошибка при создании элемента:', error);
      alert('Ошибка при создании элемента');
    }
  };

  const handleUpdateItem = async (itemData) => {
    try {
      const updatedItem = await api.updateItem(editingItem.id, itemData);
      setItems(prev => prev.map(item => 
        item.id === editingItem.id ? updatedItem : item
      ));
      setEditingItem(null);
      alert('Элемент успешно обновлен!');
    } catch (error) {
      console.error('Ошибка при обновлении элемента:', error);
      alert('Ошибка при обновлении элемента');
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот элемент?')) {
      try {
        await api.deleteItem(id);
        setItems(prev => prev.filter(item => item.id !== id));
        alert('Элемент успешно удален!');
      } catch (error) {
        console.error('Ошибка при удалении элемента:', error);
        alert('Ошибка при удалении элемента');
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  const handleSubmit = (itemData) => {
    if (editingItem) {
      handleUpdateItem(itemData);
    } else {
      handleCreateItem(itemData);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>React CRUD с изображениями</h1>
          <p>Создание, чтение, обновление и удаление элементов с загрузкой изображений</p>
        </header>

        <ItemForm
          onSubmit={handleSubmit}
          editingItem={editingItem}
          onCancel={handleCancelEdit}
        />

        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : (
          <ItemList
            items={items}
            onEdit={handleEdit}
            onDelete={handleDeleteItem}
          />
        )}
      </div>
    </div>
  );
}

export default App;