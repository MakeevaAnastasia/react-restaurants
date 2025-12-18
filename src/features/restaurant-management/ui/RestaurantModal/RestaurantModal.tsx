import { useState } from 'react';
import { Button } from '@/shared/ui/Button/Button';
import { Modal } from '@/shared/ui/Modal/Modal';
import styles from './RestaurantModal.module.scss';
import { PriceLevel } from '@/shared/model/types';

interface RestaurantForm {
  name: string;
  cuisine: string;
  deliveryTime: string;
  priceLevel: PriceLevel;
  image: string;
}

interface RestaurantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: RestaurantForm) => void;
  initialData?: RestaurantForm;
  isEdit?: boolean;
}

export const RestaurantModal = ({ isOpen, onClose, onSave, initialData, isEdit = false }: RestaurantModalProps) => {
  console.log(initialData);
  const [formData, setFormData] = useState<RestaurantForm>(
    initialData || { name: '', cuisine: '', deliveryTime: '', priceLevel: 1, image: '' }
  );
  console.log(formData);

  const handleChange = (field: keyof RestaurantForm, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.cuisine.trim() || !formData.deliveryTime.trim()) return;
    onSave(formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Редактировать ресторан' : 'Добавить ресторан'}
    >
      <div className={styles.modalContent}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Название</label>
          <input
            type="text"
            className={styles.input}
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Кухня</label>
          <input
            type="text"
            className={styles.input}
            value={formData.cuisine}
            onChange={(e) => handleChange('cuisine', e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Время доставки</label>
          <input
            type="text"
            className={styles.input}
            value={formData.deliveryTime}
            onChange={(e) => handleChange('deliveryTime', e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Уровень стоимости</label>
          <select
            className={styles.select}
            value={formData.priceLevel}
            onChange={(e) => handleChange('priceLevel', parseInt(e.target.value) as PriceLevel)}
          >
            <option value={1}>₽ (Дешево)</option>
            <option value={2}>₽₽ (Средне)</option>
            <option value={3}>₽₽₽ (Дорого)</option>
          </select>
        </div>
        <div className={styles.actions}>
          <Button onClick={handleSubmit} className="flex-1">
            {isEdit ? 'Сохранить' : 'Добавить'}
          </Button>
          <Button variant="secondary" onClick={onClose} className="flex-1">
            Отмена
          </Button>
        </div>
      </div>
    </Modal>
  );
};