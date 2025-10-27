interface AppRoutes {
  home: string;
  list: string;
  detail: string;
  rickMorty: string;
  detailRickMorty: string;
}

export const ROUTES: AppRoutes = {
  home: '/',
  list: '/list',
  detail: '/detail/:id',
  rickMorty: '/rick-morty',
  detailRickMorty: '/detail-rick-morty/:id'
};

// Helper functions para rutas con parámetros
export const getDetailRoute = (id: string | number) => `/detail/${id}`;
export const getDetailRickMortyRoute = (id: string | number) => `/detail-rick-morty/${id}`;