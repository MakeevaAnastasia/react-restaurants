// src/entities/restaurant/ui/RestaurantCard/RestaurantCard.tsx
import { Restaurant } from '../../model/types';
import Image from 'next/image';
import { renderPriceLevel } from '@/shared/lib/renderPriceLevel';
import styles from './RestaurantCard.module.scss';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isAdmin: boolean;
}

export const RestaurantCard = ({ restaurant, onClick, onEdit, onDelete, isAdmin }: RestaurantCardProps) => {
  return (
    <div className={styles.card} onClick={() => {
        console.log('RestaurantCard clicked, id:', restaurant.id);
        onClick();
      }}>
      {isAdmin && (
        <div className={styles.adminTools}>
          <button className={`${styles.adminBtn} ${styles.editBtn}`} onClick={(e) => { e.stopPropagation(); onEdit(); }}>
            ✏️
          </button>
          <button className={`${styles.adminBtn} ${styles.deleteBtn}`} onClick={(e) => { e.stopPropagation(); onDelete(); }}>
            🗑️
          </button>
        </div>
      )}
      <div className={styles.image}>
        {restaurant.image &&
        <Image src={restaurant.image} alt="image" className={styles.image} width={0}
  height={0}
  sizes="100vw" loading="eager"
  style={{ width: '100%', height: '100%' }}  />}
      </div>
      
      <div className={styles.info}>
        <h3 className={styles.name}>{restaurant.name}</h3>
        <p className={styles.cuisine}>
          {renderPriceLevel(restaurant.priceLevel)} · {restaurant.cuisine}
        </p>
        <p className={styles.delivery}>{restaurant.deliveryTime}</p>
      </div>
    </div>
  );
};