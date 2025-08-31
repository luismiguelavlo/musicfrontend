# Playlist Module

Este módulo contiene la funcionalidad para crear y gestionar playlists en la aplicación de música.

## Estructura

```
playlist/
├── components/              # Componentes del módulo
│   ├── PlaylistImageUpload.tsx
│   ├── PlaylistNameInput.tsx
│   ├── SongSearchInput.tsx
│   ├── SongSearchResult.tsx
│   └── index.ts
├── hooks/                   # Hooks personalizados
│   ├── useCreatePlaylist.ts
│   └── index.ts
├── pages/                   # Páginas del módulo
│   ├── PlaylistPage.tsx
│   ├── CreatePlaylistPage.tsx
│   ├── CreatePlaylistPage.module.css
│   └── index.ts
└── README.md
```

## Páginas

### CreatePlaylistPage
Página para crear una nueva playlist con todas las funcionalidades necesarias.

**Características:**
- Subida de imagen de playlist
- Input para nombre de playlist
- Búsqueda y selección de canciones
- Validación de formulario
- Navegación automática a la playlist creada

**Ruta:** `/create-playlist`

## Componentes

### PlaylistImageUpload
Componente para subir y seleccionar la imagen de la playlist.

**Props:**
- `currentImage`: URL de la imagen actual (opcional)
- `onImageSelect`: Función llamada al seleccionar una imagen

**Funcionalidades:**
- Drag & drop de imágenes
- Preview de imagen seleccionada
- Placeholder con ícono de música
- Overlay con botón de selección

### PlaylistNameInput
Input para el nombre de la playlist con validación.

**Props:**
- `value`: Valor actual del input
- `onChange`: Función llamada al cambiar el valor
- `placeholder`: Texto de placeholder (opcional)

**Características:**
- Límite de 100 caracteres
- Estilos consistentes con el tema
- Focus states mejorados

### SongSearchInput
Componente de búsqueda de canciones con resultados en tiempo real.

**Props:**
- `value`: Consulta de búsqueda actual
- `onChange`: Función llamada al cambiar la búsqueda
- `placeholder`: Texto de placeholder (opcional)
- `onSongSelect`: Función llamada al seleccionar una canción
- `selectedSongs`: Array de IDs de canciones seleccionadas

**Funcionalidades:**
- Búsqueda en tiempo real
- Resultados filtrados
- Indicador de canciones seleccionadas
- Estados de carga y sin resultados

### SongSearchResult
Componente para mostrar cada resultado de búsqueda de canciones.

**Props:**
- `song`: Objeto con datos de la canción
- `isSelected`: Si la canción está seleccionada
- `onSelect`: Función llamada al hacer clic en la canción

**Datos de canción:**
- `id`: ID único de la canción
- `title`: Título de la canción
- `artist`: Artista de la canción
- `albumArt`: URL de la imagen del álbum
- `duration`: Duración de la canción

## Hooks

### useCreatePlaylist
Hook personalizado para manejar la creación de playlists.

**Retorna:**
- `createPlaylist`: Función para crear la playlist
- `isCreating`: Estado de carga durante la creación

**Datos de playlist:**
- `name`: Nombre de la playlist
- `imageUrl`: URL de la imagen (opcional)
- `songIds`: Array de IDs de canciones

## Funcionalidades

### Creación de Playlist
1. **Subida de imagen**: Selección de imagen personalizada
2. **Nombre de playlist**: Input con validación
3. **Búsqueda de canciones**: Búsqueda en tiempo real
4. **Selección múltiple**: Seleccionar/deseleccionar canciones
5. **Validación**: Verificación de campos requeridos
6. **Creación**: Simulación de API call con delay
7. **Navegación**: Redirección automática a la playlist creada

### Búsqueda de Canciones
- Búsqueda por título y artista
- Resultados filtrados en tiempo real
- Indicadores visuales de selección
- Estados de carga y sin resultados
- Contador de canciones seleccionadas

### Validación
- Nombre de playlist requerido
- Botón deshabilitado hasta completar campos
- Mensajes de error apropiados
- Manejo de errores de creación

## Integración

El módulo se integra con:
- **Rutas**: Configurado en el router principal
- **Navegación**: Redirección automática post-creación
- **Estado global**: Preparado para integración con Redux
- **API**: Estructura preparada para llamadas reales

## Uso

```tsx
import { CreatePlaylistPage } from '../features/playlist/pages';
import { useCreatePlaylist } from '../features/playlist/hooks';

// En las rutas
<Route path="/create-playlist" element={<CreatePlaylistPage />} />

// En componentes
const { createPlaylist, isCreating } = useCreatePlaylist();
```

## Flujo de Creación

1. **Acceso**: Navegar a `/create-playlist`
2. **Imagen**: Seleccionar imagen (opcional)
3. **Nombre**: Escribir nombre de playlist
4. **Canciones**: Buscar y seleccionar canciones
5. **Crear**: Hacer clic en "Create Playlist"
6. **Procesamiento**: Mostrar estado de carga
7. **Redirección**: Navegar a la playlist creada

## Funcionalidades Futuras

- Drag & drop de canciones para reordenar
- Vista previa de la playlist antes de crear
- Plantillas de playlist predefinidas
- Compartir playlist en redes sociales
- Colaboración en playlists
- Importar playlists desde otros servicios
- Exportar playlist como archivo
- Estadísticas de la playlist
- Recomendaciones de canciones
- Modo colaborativo en tiempo real
