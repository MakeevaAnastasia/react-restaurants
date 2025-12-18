import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '@/shared/api/axiosInstance';
import { Restaurant, RestaurantMenu } from '../model/types';

const RESTAURANTS_QUERY_KEY = ['restaurants'];
const MENU_QUERY_KEY = (id: number) => ['menu', id];

export const useGetRestaurantsQuery = () =>
  useQuery<Restaurant[]>({
    queryKey: RESTAURANTS_QUERY_KEY,
    queryFn: () => axiosInstance.get('/restaurants').then(res => { 
      console.log('API /restaurants response:', res.data);
      return res.data}),
  });

export const useGetRestaurantMenuQuery = (id: number) =>
  useQuery<RestaurantMenu>({
    queryKey: MENU_QUERY_KEY(id),
    queryFn: () => axiosInstance.get(`/menus/${id}`).then(res => {
      console.log('API MENU', res)
      return res.data}),
    enabled: !!id,
  });

export const useCreateRestaurantMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newRestaurant: Omit<Restaurant, 'id'>) =>
      axiosInstance.post('/restaurants', newRestaurant).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RESTAURANTS_QUERY_KEY });
    },
  });
};

export const useUpdateRestaurantMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Restaurant> }) =>
      axiosInstance.patch(`/restaurants/${id}`, data).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RESTAURANTS_QUERY_KEY });
    },
  });
};

export const useDeleteRestaurantMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => axiosInstance.delete(`/restaurants/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RESTAURANTS_QUERY_KEY });
    },
  });
};