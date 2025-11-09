// Имитация бэкенда - в реальном проекте здесь будут настоящие API вызовы
let items = JSON.parse(localStorage.getItem('crudItems')) || [];
let nextId = parseInt(localStorage.getItem('nextId')) || 1;

export const api = {
  // Получить все элементы
  getItems: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...items]), 500);
    });
  },

  // Создать новый элемент
  createItem: async (itemData) => {
    return new Promise((resolve) => {
      const newItem = {
        id: nextId++,
        ...itemData,
        createdAt: new Date().toISOString()
      };
      items.push(newItem);
      localStorage.setItem('crudItems', JSON.stringify(items));
      localStorage.setItem('nextId', nextId.toString());
      setTimeout(() => resolve(newItem), 500);
    });
  },

  // Обновить элемент
  updateItem: async (id, itemData) => {
    return new Promise((resolve, reject) => {
      const index = items.findIndex(item => item.id === id);
      if (index === -1) {
        reject(new Error('Item not found'));
        return;
      }
      items[index] = { ...items[index], ...itemData };
      localStorage.setItem('crudItems', JSON.stringify(items));
      setTimeout(() => resolve(items[index]), 500);
    });
  },

  // Удалить элемент
  deleteItem: async (id) => {
    return new Promise((resolve, reject) => {
      const index = items.findIndex(item => item.id === id);
      if (index === -1) {
        reject(new Error('Item not found'));
        return;
      }
      items.splice(index, 1);
      localStorage.setItem('crudItems', JSON.stringify(items));
      setTimeout(() => resolve(), 500);
    });
  }
};