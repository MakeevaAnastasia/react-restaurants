'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { HeaderWidget } from '@/widgets/HeaderWidget/HeaderWidget';
import { FooterWidget } from '@/widgets/FooterWidget/FooterWidget';
import { RestaurantDetail } from '@/entities/restaurant/ui/RestaurantDetail/RestaurantDetail';
import {
  useGetRestaurantsQuery,
  useGetRestaurantMenuQuery,
  useDeleteRestaurantMutation,
  useUpdateRestaurantMutation
} from '@/entities/restaurant/api/restaurantApi';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { RestaurantModal } from '@/features/restaurant-management/ui/RestaurantModal/RestaurantModal';
import * as React from 'react';
import { Restaurant, RestaurantMenu } from '@/entities/restaurant/model/types';

interface RestaurantPageProps {
  params: Promise<{ id: string }>;
}

export default function RestaurantPage({ params }: RestaurantPageProps) {
  const { id } = React.use(params);
  console.log('RestaurantPage: received id from params:', id);
  const restaurantId = Number(id);
  const router = useRouter();
  const isAdmin = useSelector((state: RootState) => state.auth.isAdmin);

const {  
  data: restaurants = [], 
  isLoading: isLoadingRestaurants,
  isError: isErrorRestaurants
} = useGetRestaurantsQuery();

  const {
  data: menu, 
  isLoading: isLoadingMenu,
} = useGetRestaurantMenuQuery(restaurantId);
console.log('rest ID', restaurantId);
console.log(restaurants.find(r => {
   console.log(typeof r.id)
   console.log(typeof restaurantId)
  return r.id === restaurantId}))

  console.log('MENU', menu)

  const { mutate: deleteRestaurant } = useDeleteRestaurantMutation();
  const { mutate: updateRestaurant } = useUpdateRestaurantMutation();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // еренаправление только если ресторан точно не существует (после загрузки)
  // useEffect(() => {
  //   if (!isLoadingRestaurants && !isErrorRestaurants) {
  //     const exists = restaurants.some(r => r.id === restaurantId);
  //     if (!exists) {
  //       router.push('/');
  //     }
  //   }
  // }, [isLoadingRestaurants, isErrorRestaurants, restaurants, restaurantId, router]);
useEffect(() => {
  console.log('useEffect check: isLoadingRestaurants =', isLoadingRestaurants, ', restaurants =', restaurants);
  if (!isLoadingRestaurants && !isErrorRestaurants) {
    const exists = restaurants.some(r => r.id === restaurantId);
    console.log('Restaurant exists?', exists, 'for id:', restaurantId);
    if (!exists) {
      console.log('Redirecting to / because restaurant not found');
      // router.push('/');
    }
  }
}, [isLoadingRestaurants, isErrorRestaurants, restaurants, restaurantId, router]);

  if (isLoadingRestaurants) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Загрузка...
      </div>
    );
  }

  const restaurant = restaurants.find(r => Number(r.id) === restaurantId);
  if (!restaurant) {
    return null; 
  }
  console.log('Rendering RestaurantPage, restaurant =', restaurant);

  //  Формируем меню с fallback
  const menuData: RestaurantMenu = menu || {
    name: restaurant.name,
    cuisine: restaurant.cuisine,
    deliveryTime: restaurant.deliveryTime,
    priceLevel: restaurant.priceLevel,
    menu: {
      'Закуски': [],
      'Салаты': [],
      'Супы': [],
      'Горячие блюда': [],
      'Гарниры': [],
      'Десерты': []
    }
  };

  const handleEdit = () => setIsEditModalOpen(true);

  const handleSaveEdit = (data: Omit<Restaurant, 'id'>) => {
    updateRestaurant({ id: restaurant.id, data });
    setIsEditModalOpen(false);
  };

  const handleDelete = () => {
    if (confirm('Удалить ресторан?')) {
      deleteRestaurant(restaurant.id);
      router.push('/');
    }
  };

  const handleBack = () => router.back();
console.log('Rendering with restaurant:', restaurant);
console.log('Rendering with menuData:', menuData);
  return (
    <>
      <HeaderWidget />
      <main>
        <RestaurantDetail
          restaurant={restaurant}
          menu={menuData}
          onBack={handleBack}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
        {isEditModalOpen && (
          <RestaurantModal
            isOpen={true}
            onClose={() => setIsEditModalOpen(false)}
            onSave={handleSaveEdit}
            initialData={restaurant}
            isEdit={true}
          />
        )}
      </main>
      <FooterWidget />
    </>
  );
}