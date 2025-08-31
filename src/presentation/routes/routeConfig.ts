export interface RouteConfig {
  path: string;
  name: string;
  isProtected?: boolean;
  isPublic?: boolean;
}

export const ROUTES = {
  HOME: '/',
  PLAYLIST: '/playlist/:id',
  CREATE_PLAYLIST: '/create-playlist',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  SEARCH: '/search',
  LIBRARY: '/library',
  FAVORITES: '/favorites'
} as const;

export const routeConfig: RouteConfig[] = [
  {
    path: ROUTES.HOME,
    name: 'Home',
    isPublic: true
  },
  {
    path: ROUTES.PLAYLIST,
    name: 'Playlist',
    isPublic: true
  },
  {
    path: ROUTES.CREATE_PLAYLIST,
    name: 'Create Playlist',
    isPublic: true
  },
  {
    path: ROUTES.SEARCH,
    name: 'Search',
    isPublic: true
  },
  {
    path: ROUTES.LIBRARY,
    name: 'Library',
    isProtected: true
  },
  {
    path: ROUTES.FAVORITES,
    name: 'Favorites',
    isProtected: true
  },
  {
    path: ROUTES.PROFILE,
    name: 'Profile',
    isProtected: true
  }
];

export const getRoutePath = (route: keyof typeof ROUTES, params?: Record<string, string>): string => {
  let path: string = ROUTES[route];

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      path = path.replace(`:${key}`, value);
    });
  }

  return path;
};
