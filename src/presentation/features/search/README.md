# Search Module

Este módulo contiene la funcionalidad de búsqueda de la aplicación de música, permitiendo buscar artistas, canciones y géneros.

## Estructura

```
search/
├── components/          # Componentes del módulo
│   ├── SearchBar.tsx
│   ├── FilterButtons.tsx
│   ├── SearchResults.tsx
│   ├── ArtistCard.tsx
│   ├── SongRow.tsx
│   └── index.ts
├── hooks/              # Hooks personalizados
│   ├── useSearch.ts
│   └── index.ts
├── pages/              # Páginas del módulo
│   ├── SearchPage.tsx
│   ├── SearchPage.module.css
│   └── index.ts
└── README.md
```

## Componentes

### SearchBar
Barra de búsqueda principal con funcionalidad de limpiar texto y placeholder personalizable.

**Props:**
- `value`: Valor actual del input
- `onChange`: Función llamada cuando cambia el valor
- `placeholder`: Texto de placeholder (opcional)
- `showClearButton`: Mostrar botón de limpiar (opcional)

### FilterButtons
Botones de filtro para refinar los resultados de búsqueda por tipo de contenido.

**Props:**
- `activeFilter`: Filtro activo actual
- `onFilterChange`: Función llamada al cambiar el filtro

**Tipos de filtro:**
- `genres`: Filtrar por géneros
- `artists`: Filtrar por artistas
- `songs`: Filtrar por canciones

### SearchResults
Componente principal que muestra los resultados de búsqueda organizados por secciones.

**Props:**
- `results`: Array de resultados de búsqueda
- `isLoading`: Estado de carga
- `activeFilter`: Filtro activo actual

### ArtistCard
Tarjeta para mostrar artistas en los resultados de búsqueda.

**Props:**
- `id`: ID único del artista
- `name`: Nombre del artista
- `type`: Tipo de contenido (ej: "Artist")
- `imageUrl`: URL de la imagen del artista

### SongRow
Fila para mostrar canciones en los resultados de búsqueda con funcionalidad de reproducción.

**Props:**
- `id`: ID único de la canción
- `number`: Número de posición
- `title`: Título de la canción
- `artist`: Artista de la canción
- `imageUrl`: URL de la imagen del álbum
- `duration`: Duración de la canción

## Hooks

### useSearch
Hook personalizado que maneja toda la lógica de búsqueda y filtrado.

**Retorna:**
- `searchQuery`: Consulta de búsqueda actual
- `setSearchQuery`: Función para actualizar la consulta
- `activeFilter`: Filtro activo actual
- `setActiveFilter`: Función para cambiar el filtro
- `searchResults`: Resultados filtrados de la búsqueda
- `isLoading`: Estado de carga

## Páginas

### SearchPage
Página principal de búsqueda que integra todos los componentes y funcionalidades.

**Características:**
- Barra de búsqueda principal con botón de limpiar
- Filtros por tipo de contenido
- Resultados organizados por secciones (Top results, Songs)
- Diseño responsivo
- Integración con el reproductor de música
- Estado de carga y resultados vacíos

## Funcionalidades

### Búsqueda en Tiempo Real
- Búsqueda instantánea mientras el usuario escribe
- Filtrado por título y subtítulo
- Simulación de delay de carga

### Filtros
- Filtrado por artistas
- Filtrado por canciones
- Filtrado por géneros
- Combinación de filtros con búsqueda

### Reproducción
- Reproducción directa de canciones desde los resultados
- Integración con el reproductor global
- Navegación a páginas de artista

## Integración

El módulo se integra con:
- **Sidebar**: Enlace "Search" apunta a `/search`
- **Reproductor**: Las canciones se pueden reproducir directamente
- **Rutas**: Configurado en el router principal
- **Estado global**: Usa Redux para el manejo del reproductor

## Uso

```tsx
import { SearchPage } from '../features/search/pages';
import { useSearch } from '../features/search/hooks';

// En las rutas
<Route path="/search" element={<SearchPage />} />

// En componentes
const { searchQuery, searchResults } = useSearch();
```

## Funcionalidades Futuras

- Búsqueda avanzada con múltiples criterios
- Historial de búsquedas
- Búsqueda por voz
- Autocompletado de búsquedas
- Búsqueda en tiempo real con API
- Filtros avanzados (duración, año, etc.)
- Ordenamiento de resultados
- Búsqueda en playlists
- Sugerencias de búsqueda
