# Library Module

Este módulo contiene la funcionalidad para la página de biblioteca de la aplicación de música.

## Estructura

```
library/
├── components/          # Componentes reutilizables
│   ├── PlaylistCard.tsx
│   ├── SearchBar.tsx
│   ├── TabNavigation.tsx
│   └── index.ts
├── hooks/              # Hooks personalizados
│   ├── useLibrary.ts
│   └── index.ts
├── pages/              # Páginas del módulo
│   ├── LibraryPage.tsx
│   ├── LibraryPage.module.css
│   └── index.ts
└── README.md
```

## Componentes

### PlaylistCard
Componente para mostrar una tarjeta de playlist con imagen, título, autor y botón de reproducción.

**Props:**
- `id`: ID único de la playlist
- `name`: Nombre de la playlist
- `author`: Autor de la playlist
- `imageUrl`: URL de la imagen de la playlist
- `onPlay`: Función llamada al hacer clic en el botón de reproducción
- `onClick`: Función llamada al hacer clic en la tarjeta

### SearchBar
Componente de barra de búsqueda con icono y funcionalidad de filtrado.

**Props:**
- `value`: Valor actual del input
- `onChange`: Función llamada cuando cambia el valor
- `placeholder`: Texto de placeholder (opcional)
- `className`: Clases CSS adicionales (opcional)

### TabNavigation
Componente para navegación entre pestañas con indicador visual de la pestaña activa.

**Props:**
- `tabs`: Array de objetos con `id` y `label`
- `activeTab`: ID de la pestaña activa
- `onTabChange`: Función llamada al cambiar de pestaña

## Hooks

### useLibrary
Hook personalizado que maneja toda la lógica de estado y funcionalidad de la biblioteca.

**Retorna:**
- `activeTab`: Pestaña activa actual
- `setActiveTab`: Función para cambiar la pestaña activa
- `searchQuery`: Consulta de búsqueda actual
- `setSearchQuery`: Función para actualizar la consulta de búsqueda
- `filteredPlaylists`: Lista de playlists filtradas por búsqueda
- `tabs`: Configuración de las pestañas disponibles
- `handlePlayPlaylist`: Función para reproducir una playlist
- `handleOpenPlaylist`: Función para abrir una playlist

## Páginas

### LibraryPage
Página principal de la biblioteca que integra todos los componentes y funcionalidades.

**Características:**
- Navegación por pestañas (Playlists, Favorites)
- Búsqueda en tiempo real
- Grid responsivo de playlists
- Efectos hover y animaciones
- Diseño adaptativo para móviles

## Estilos

El módulo utiliza CSS Modules para estilos encapsulados y sigue el sistema de diseño de la aplicación con:
- Colores consistentes con el tema
- Tipografía Be Vietnam Pro
- Espaciado y dimensiones estandarizadas
- Efectos de transición suaves
- Diseño responsivo

## Uso

```tsx
import { LibraryPage } from '../features/library/pages';

// En las rutas
<Route path="/library" element={<LibraryPage />} />
```

## Funcionalidades Futuras

- Integración con API real para obtener playlists
- Funcionalidad de favoritos
- Filtros avanzados (por género, duración, etc.)
- Ordenamiento de playlists
- Funcionalidad de crear playlist
- Integración con el reproductor de música
