'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Restaurant, RestaurantMenu } from '@/entities/restaurant/model/types';
import { Button } from '@/shared/ui/Button/Button';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import styles from './RestaurantDetail.module.scss';
import { renderPriceLevel } from '@/shared/lib/renderPriceLevel';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  menu: RestaurantMenu | null;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const RestaurantDetail = ({ restaurant, menu, onBack, onEdit, onDelete }: RestaurantDetailProps) => {
  const isAdmin = useSelector((state: RootState) => state.auth.isAdmin);
  const [activeCategory, setActiveCategory] = useState<string>('Закуски');

  const displayMenu = menu || { ...restaurant, menu: {} };
  const categories = Object.keys(displayMenu.menu || {});

  return (
    <>
      {/* Banner */}
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <button
            onClick={onBack}
            aria-label="Назад"
            className="absolute top-2 left-2 bg-white p-1 rounded-full"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className={styles.bannerTitle}>{displayMenu.name}</h1>
          <div className={styles.bannerMeta}>
            <span>{renderPriceLevel(displayMenu.priceLevel)} · {displayMenu.cuisine}</span>
            <span className="bg-black text-white px-2 py-0.5 rounded-full text-xs">
              {displayMenu.deliveryTime}
            </span>
          </div>
        </div>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div className={styles.categoryTabs}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.categoryTab} ${activeCategory === category ? styles.categoryTabActive : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Menu Items */}
      <div className={styles.menuSection}>
        {displayMenu.menu?.[activeCategory]?.length > 0 ? (
          <>
            <h2 className={styles.menuSectionTitle}>{activeCategory}</h2>
            <div className={styles.menuItems}>
              {displayMenu.menu[activeCategory].map((item) => (
                <div key={item.id} className={styles.menuItem}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className={styles.menuItemImage}
                    unoptimized
                  />
                  <div className={styles.menuItemInfo}>
                    <h3>{item.name}</h3>
                    {item.description && <p>{item.description}</p>}
                    <div className={styles.menuItemPrice}>{item.price} ₽</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-center text-gray-500">В этой категории пока нет блюд</p>
        )}
      </div>

      {/* Admin buttons */}
      {isAdmin && (
        <div className={styles.adminButtons}>
          <div className="flex gap-3">
            <Button onClick={onEdit} variant="primary" className="flex-1">
              Редактировать
            </Button>
            <Button onClick={onDelete} variant="danger" className="flex-1">
              Удалить
            </Button>
          </div>
        </div>
      )}
    </>
  );
};