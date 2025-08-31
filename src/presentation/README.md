# Capa de Presentación - Streamr Music App

## Estructura de Componentes

### 🏗️ **Layout Principal**
- `MainLayout`: Layout principal que integra Sidebar, Header y contenido
- `Sidebar`: Barra lateral con navegación y playlists
- `Header`: Encabezado con controles de navegación y perfil de usuario

### 🎯 **Features (Características)**
Cada feature sigue una estructura modular:

#### **Home Feature**
- `HomePage`: Página principal del home
- `GoodEveningSection`: Sección "Good evening" con playlists horizontales
- `JumpBackInSection`: Sección "Jump back in" con playlists en grid
- `BrowseAllSection`: Sección "Browse all" con categorías de géneros

### 🔧 **Componentes Compartidos (Shared)**

#### **Sidebar Components**
- `Sidebar`: Componente principal del sidebar
- `Logo`: Logo de la aplicación
- `SidebarNav`: Navegación principal (Home, Search, Library)
- `NavItem`: Elemento individual de navegación
- `SidebarPlaylists`: Sección de playlists del sidebar
- `PlaylistItem`: Elemento individual de playlist

#### **Header Components**
- `Header`: Componente principal del header
- `NavigationControls`: Controles de navegación (botones atrás/adelante)
- `UserProfile`: Perfil de usuario con botón premium y avatar

#### **Card Components**
- `PlaylistCard`: Tarjeta de playlist reutilizable (horizontal y vertical)
- `PlayButton`: Botón de reproducción con hover
- `GenreCard`: Tarjeta de género musical

### 📁 **Organización de Archivos**

```
src/presentation/
├── features/
│   └── home/
│       ├── components/
│       │   ├── GoodEveningSection.tsx
│       │   ├── JumpBackInSection.tsx
│       │   ├── BrowseAllSection.tsx
│       │   └── index.ts
│       ├── pages/
│       │   └── HomePage.tsx
│       └── hooks/
├── shared/
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Logo.tsx
│   │   │   ├── SidebarNav.tsx
│   │   │   ├── NavItem.tsx
│   │   │   ├── SidebarPlaylists.tsx
│   │   │   ├── PlaylistItem.tsx
│   │   │   └── index.ts
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   ├── NavigationControls.tsx
│   │   │   ├── UserProfile.tsx
│   │   │   └── index.ts
│   │   ├── Cards/
│   │   │   ├── PlaylistCard.tsx
│   │   │   ├── PlayButton.tsx
│   │   │   ├── GenreCard.tsx
│   │   │   └── index.ts
│   │   ├── Layout/
│   │   │   ├── MainLayout.tsx
│   │   │   └── index.ts
│   │   ├── hooks/
│   │   └── utils/
│   └── routes/
```

### 🎨 **Estilos y Temas**

#### **Variables CSS**
- `--primary-color`: #0d7ff2 (azul principal)
- `--background-color`: #121212 (fondo oscuro)
- `--card-color`: #181818 (color de tarjetas)
- `--secondary-text-color`: #b3b3b3 (texto secundario)
- `--hover-color`: #282828 (color de hover)

#### **Tailwind CSS**
- Configurado con las variables CSS personalizadas
- Clases utilitarias para responsive design
- Sistema de grid flexible

### 🔄 **Flujo de Datos**

1. **App.tsx** → Renderiza `MainLayout`
2. **MainLayout** → Integra `Sidebar`, `Header` y contenido
3. **HomePage** → Renderiza las 3 secciones del home
4. **Componentes** → Manejan su propio estado y eventos

### 📱 **Responsive Design**

- **Mobile**: Grid de 1-2 columnas
- **Tablet**: Grid de 2-4 columnas  
- **Desktop**: Grid de 4-8 columnas
- **Sidebar**: Fijo en desktop, colapsable en mobile

### 🚀 **Próximos Pasos**

1. Implementar navegación con React Router
2. Agregar estado global con Context o Redux
3. Integrar con API de música
4. Implementar reproductor de música
5. Agregar funcionalidad de búsqueda
6. Implementar autenticación de usuarios
