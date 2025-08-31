# Song Module

Este módulo contiene la funcionalidad relacionada con la reproducción de música y gestión de canciones favoritas.

## Estructura

```
song/
├── components/          # Componentes del módulo
│   ├── MusicPlayer.tsx
│   ├── FavoritesTable.tsx
│   └── index.ts
├── hooks/              # Hooks personalizados
│   ├── useFavorites.ts
│   └── index.ts
├── pages/              # Páginas del módulo
│   ├── FavoritesPage.tsx
│   ├── FavoritesPage.module.css
│   └── index.ts
├── services/           # Servicios
│   └── audioService.ts
├── store/              # Estado global
│   ├── playerSlice.ts
│   └── playerThunks.ts
└── README.md
```

## Componentes

### MusicPlayer
Componente principal del reproductor de música que incluye controles de reproducción, información de la canción y control de volumen.

### FavoritesTable
Tabla especializada para mostrar canciones favoritas con funcionalidad para remover canciones de la lista de favoritos.

**Props:**
- `songs`: Array de canciones favoritas
- `onRemoveFromFavorites`: Función llamada al remover una canción de favoritos

## Hooks

### useFavorites
Hook personalizado que maneja toda la lógica de estado y funcionalidad de las canciones favoritas.

**Retorna:**
- `songs`: Lista de canciones favoritas
- `totalSongs`: Número total de canciones
- `totalDuration`: Duración total de la playlist
- `handlePlayAll`: Función para reproducir todas las canciones
- `handleShuffle`: Función para reproducir en modo aleatorio
- `handleRemoveFromFavorites`: Función para remover una canción de favoritos

## Páginas

### FavoritesPage
Página principal de canciones favoritas que muestra una lista de todas las canciones marcadas como favorites songs.

**Características:**
- Header con imagen de corazón y estadísticas
- Controles de reproducción (play, shuffle)
- Tabla de canciones con funcionalidad de remover de favoritos
- Diseño responsivo
- Integración con el reproductor de música

## Servicios

### audioService
Servicio para manejar la reproducción de audio, incluyendo:
- Control de reproducción/pausa
- Control de volumen
- Control de progreso
- Manejo de eventos de audio

## Store

### playerSlice
Slice de Redux para manejar el estado del reproductor:
- Estado de reproducción
- Información de la canción actual
- Volumen
- Progreso

### playerThunks
Thunks de Redux para acciones asíncronas:
- `playSong`: Reproducir una canción específica
- `pauseSong`: Pausar la reproducción
- `resumeSong`: Reanudar la reproducción

## Uso

```tsx
import { FavoritesPage } from '../features/song/pages';
import { useFavorites } from '../features/song/hooks';

// En las rutas
<Route path="/favorites" element={<FavoritesPage />} />

// En componentes
const { songs, handlePlayAll } = useFavorites();
```

## Integración

El módulo se integra con:
- **Sidebar**: Enlace "Favorites Songs" apunta a `/favorites`
- **Reproductor**: Las canciones se pueden reproducir directamente desde la tabla
- **Rutas**: Configurado en el router principal
- **Estado global**: Usa Redux para el estado del reproductor

## Funcionalidades Futuras

- Sincronización con API real para favorites songs
- Funcionalidad de agregar a favorites songs desde otras páginas
- Filtros y búsqueda en favorites songs
- Ordenamiento de favorites songs
- Integración con playlists
- Historial de reproducción
