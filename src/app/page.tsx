'use client';

import { useState, useMemo } from 'react';
import { HeaderWidget } from '@/widgets/HeaderWidget/HeaderWidget';
import { FooterWidget } from '@/widgets/FooterWidget/FooterWidget';
import { ScrollToTop } from '@/shared/ui/ScrollToTop/ScrollToTop';
import { RestaurantCard } from '@/entities/restaurant/ui/RestaurantCard/RestaurantCard';
import { useGetRestaurantsQuery } from '@/entities/restaurant/api/restaurantApi';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Button } from '@/shared/ui/Button/Button';
import styles from './page.module.scss';
import { RestaurantModal } from '@/features/restaurant-management/ui/RestaurantModal/RestaurantModal';
import { useCreateRestaurantMutation, useUpdateRestaurantMutation, useDeleteRestaurantMutation } from '@/entities/restaurant/api/restaurantApi';
import { useRouter } from 'next/navigation';
import { Restaurant } from '@/entities/restaurant/model/types';

export default function RestaurantsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const isAdmin = useSelector((state: RootState) => state.auth.isAdmin);
  const { data: restaurants = [], isLoading, isError } = useGetRestaurantsQuery();

const filteredRestaurants = useMemo(() => {
    if (!searchQuery.trim()) return restaurants;
        const q = searchQuery.toLowerCase();
        return restaurants.filter(
            (r) =>
            r.name.toLowerCase().includes(q) ||
            r.cuisine.toLowerCase().includes(q)
        );
}, [searchQuery, restaurants]);

const router = useRouter();
const { mutate: createRestaurant } = useCreateRestaurantMutation();
const { mutate: updateRestaurant } = useUpdateRestaurantMutation();
const { mutate: deleteRestaurant } = useDeleteRestaurantMutation();

const [isModalOpen, setIsModalOpen] = useState(false);
const [editingRestaurant, setEditingRestaurant] = useState<Restaurant | null>(null);

const handleAddRestaurant = () => {
  setEditingRestaurant(null);
  setIsModalOpen(true);
};

const handleEditRestaurant = (restaurant: Restaurant) => {
  setEditingRestaurant(restaurant);
  setIsModalOpen(true);
};

const handleDeleteRestaurant = (id: number) => {
  if (confirm('Удалить ресторан?')) {
    deleteRestaurant(id);
  }
};

const handleSaveRestaurant = (data: Omit<Restaurant, 'id'>) => {
  if (editingRestaurant) {
    updateRestaurant({ id: editingRestaurant.id, data });
  } else {
    createRestaurant(data);
  }
  setIsModalOpen(false);
};

const handleRestaurantClick = (id: number) => {
  router.push(`/restaurants/${id}`);
};

  if (isLoading) return <div>Загрузка...</div>;
  if (isError) return <div>Ошибка загрузки ресторанов</div>;
  console.log('restik', editingRestaurant)
  return (
    <div className={styles.page}>
      <HeaderWidget />
      <main className={styles.main}>
        <div className={styles.controls}>
          <input
            type="text"
            placeholder="Поиск по ресторанам и кухням"
            className={styles.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {isAdmin && (
            <Button onClick={() => handleAddRestaurant()} size="medium">
              + Добавить ресторан
            </Button>
          )}
        </div>

        <h2 className={styles.title}>
          {searchQuery ? `Результаты: "${searchQuery}"` : 'Рестораны в Москве'}
        </h2>

        {filteredRestaurants.length === 0 ? (
          <div className={styles.empty}>
            <p>Рестораны не найдены</p>
            <Button variant="secondary" onClick={() => setSearchQuery('')} size="small">
              Показать все
            </Button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => handleRestaurantClick(restaurant.id)}
                onEdit={() => handleEditRestaurant(restaurant)}
                onDelete={() => handleDeleteRestaurant(restaurant.id)}
                isAdmin={isAdmin}
              />
            ))}
          </div>
        )}
      </main>
      <FooterWidget />
      <ScrollToTop />
      {isModalOpen && (
        <RestaurantModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveRestaurant}
          initialData={editingRestaurant || undefined}
          isEdit={!!editingRestaurant}
        />
      )}
    </div>
  );
}