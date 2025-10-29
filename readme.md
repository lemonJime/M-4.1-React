
# Proyecto React - GitHub & Rick and Morty Explorer

Un proyecto de React + TypeScript + Vite que permite explorar miembros de organizaciones de GitHub y personajes de Rick and Morty.

## Descripción del Proyecto

Este proyecto fue desarrollado como parte de Laboratorio del Módulo 4 de React - Básico, donde se implementaron dos funcionalidades principales:

1. **GitHub Organization Members**: Búsqueda y visualización de miembros de organizaciones de GitHub
2. **Rick and Morty Characters**: Exploración de personajes de la serie animada

## Características Implementadas

### Funcionalidades Básicas
- ✅ Filtrado de miembros por organización de GitHub
- ✅ Input con valor por defecto "lemoncode"
- ✅ Búsqueda dinámica de organizaciones
- ✅ Persistencia del filtro al navegar entre páginas (usando Context API)
- ✅ Página de detalle para cada miembro
- ✅ Material UI integrado

### Funcionalidades Opcionales 
- ✅ Paginación completa en Rick and Morty
- ✅ Sistema de caché para optimizar llamadas a la API
- ✅ Navegación con persistencia de página actual
- ✅ Página de detalle para personajes de Rick and Morty
- ✅ Diseño responsive y temático

## Tecnologías Utilizadas

- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **React Router DOM** - Enrutamiento
- **Material UI** - Componentes de UI
- **CSS personalizado** - Estilos temáticos

## Estructura del Proyecto
```
src/
├── common/           # Componentes compartidos (HomeButton)
├── core/            # Router y configuración central
├── pods/            # Características principales
│   ├── list/        # Lista de miembros de GitHub
│   ├── detail/      # Detalle de miembro de GitHub
│   ├── rick-morty/  # Funcionalidad de Rick and Morty
│   └── options/     # Página de selección inicial
└── scenes/          # Context providers y estilos globales
```

## Funcionalidades Destacadas

### GitHub Explorer
- Búsqueda de organizaciones en tiempo real
- Persistencia del contexto de búsqueda
- Visualización de avatares y datos básicos
- Página de detalle con información completa del usuario

### Rick and Morty Explorer
- Sistema de paginación con caché inteligente
- Navegación fluida entre lista y detalle
- Persistencia de la página actual en la URL
- Diseño temático inspirado en la serie
