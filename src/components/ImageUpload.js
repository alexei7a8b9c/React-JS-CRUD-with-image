import React, { useState } from 'react';
import './ImageUpload.css';

const ImageUpload = ({ onImageChange, currentImage }) => {
  const [preview, setPreview] = useState(currentImage || '');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Создаем превью изображения
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result;
        setPreview(imageUrl);
        onImageChange(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setPreview('');
    onImageChange('');
  };

  return (
    <div className="image-upload">
      <div className="image-preview">
        {preview ? (
          <div className="preview-container">
            <img src={preview} alt="Preview" className="preview-image" />
            <button 
              type="button" 
              onClick={handleRemoveImage}
              className="remove-image-btn"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="upload-placeholder">
            <span>Выберите изображение</span>
          </div>
        )}
      </div>
      
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="file-input"
        id="image-upload"
      />
      <label htmlFor="image-upload" className="upload-button">
        Выбрать файл
      </label>
    </div>
  );
};

export default ImageUpload;