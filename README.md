# 📱 Calculadora React Native

Una aplicación de calculadora moderna desarrollada con **React Native**, **Expo** y **TypeScript**. Proporciona una interfaz intuitiva para realizar operaciones matemáticas básicas con tema dinámico y diseño responsivo.

---

## 🎯 Características

- ✅ **Operaciones Básicas**: Suma, resta, multiplicación y división
- ✅ **Números Decimales**: Soporte completo para operaciones con decimales
- ✅ **Control de Signo**: Cambio entre positivo y negativo (+/-)
- ✅ **Edición**: Eliminación del último dígito (Delete)
- ✅ **Reset**: Limpieza completa de la calculadora
- ✅ **Tema Dinámico**: Interfaz adaptativa con colores personalizados
- ✅ **Multiplataforma**: Compatible con iOS, Android y Web
- ✅ **TypeScript**: Código totalmente tipado para mayor seguridad

---

## 🛠️ Tecnologías

| Tecnología | Versión | Propósito |
|------------|---------|----------|
| **React Native** | 0.81.5 | Framework para aplicaciones móviles |
| **Expo** | ~54.0.33 | Plataforma de desarrollo |
| **TypeScript** | ~5.9.2 | Tipado de JavaScript |
| **Expo Router** | ~6.0.23 | Navegación y enrutamiento |
| **React Navigation** | 7.x | Gestión de tabs y navegación |
| **React** | 19.1.0 | Librería de UI |

---

## 📁 Estructura del Proyecto

```
calculator/
├── app/
│   ├── _layout.tsx          # Configuración de navegación raíz
│   └── index.tsx            # Pantalla principal de calculadora
├── components/
│   ├── ThemeBottom.tsx      # Botones con tema personalizado
│   └── ThemeText.tsx        # Texto con tema personalizado
├── constants/
│   └── theme.ts             # Colores y configuración de tema
├── hooks/
│   └── useCalculator.tsx    # Lógica principal de calculadora
├── styles/
│   └── global-styles.ts     # Estilos globales
├── assets/
│   └── images/              # Assets de la aplicación
├── app.json                 # Configuración de Expo
├── package.json             # Dependencias del proyecto
├── tsconfig.json            # Configuración de TypeScript
└── README.md                # Este archivo
```

---

## 🚀 Instalación y Uso

### Prerrequisitos

- **Node.js** (v18 o superior)
- **npm** o **yarn**
- **Expo CLI** (opcional, se puede usar `npx`)

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd "React Native/Calculator"
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar la aplicación**
   ```bash
   npm start
   ```

### Comandos Disponibles

```bash
# Iniciar servidor de desarrollo
npm start

# Ejecutar en Android
npm run android

# Ejecutar en iOS (solo macOS)
npm run ios

# Ejecutar en Web
npm run web

# Verificar linting
npm run lint
```

---

## 📱 Uso de la Aplicación

### Botones Principales

| Botón | Función |
|-------|---------|
| **0-9** | Ingresa dígitos |
| **+** | Suma |
| **-** | Resta |
| **x** | Multiplicación |
| **/** | División |
| **=** | Calcula el resultado |
| **C** | Limpia todo (Reset) |
| **+/-** | Cambia el signo del número |
| **del** | Elimina el último dígito |
| **.** | Agrega punto decimal |

### Ejemplo de Uso

1. Presiona `5`
2. Presiona `+`
3. Presiona `3`
4. Presiona `=`
5. Resultado: `8`

---

## 📂 Componentes Principales

### `useCalculator` Hook
Maneja toda la lógica de la calculadora:
- Gestión de números y operaciones
- Cálculo de resultados
- Manejo de estados de la fórmula

**Ubicación**: [hooks/useCalculator.tsx](hooks/useCalculator.tsx)

### `ThemeBottom` Componente
Botón personalizado con tema:
- Propiedades: `label`, `onPress`, `color`, `blackText`
- Integración con tema global

**Ubicación**: [components/ThemeBottom.tsx](components/ThemeBottom.tsx)

### `ThemeText` Componente
Texto con tema personalizado:
- Variantes: `h1` (principal), `h2` (secundaria)
- Adaptación de colores según tema

**Ubicación**: [components/ThemeText.tsx](components/ThemeText.tsx)

---

## 🎨 Personalización

### Temas y Colores

Modifica los colores en [constants/theme.ts](constants/theme.ts):

```typescript
export const Colors = {
  // Define tus colores aquí
  orange: '#FF9500',
  lightGray: '#A5A5A5',
  darkGray: '#333333',
  // ...
};
```

---

## 📝 Scripts Principales

- **`npm start`**: Inicia el servidor Expo
- **`npm run android`**: Compila y ejecuta en emulador Android
- **`npm run ios`**: Compila y ejecuta en simulador iOS
- **`npm run web`**: Ejecuta en navegador web
- **`npm run lint`**: Verifica problemas de código con ESLint

---

## 🔧 Configuración

### Expo Configuration ([app.json](app.json))

- **Orientación**: Retrato
- **Nuevo Arquitectura**: Habilitada
- **Edge-to-Edge** (Android): Habilitado
- **Ícono**: `./assets/images/icon.png`

---

## 📦 Dependencias Principales

```json
{
  "expo": "~54.0.33",
  "expo-router": "~6.0.23",
  "react-native": "0.81.5",
  "typescript": "~5.9.2",
  "@react-navigation/bottom-tabs": "^7.4.0"
}
```

Consulta [package.json](package.json) para la lista completa.

---

## 🐛 Solución de Problemas

### La aplicación no inicia
```bash
# Limpia el cache
npm start -- --clear
```

### Error de dependencias
```bash
# Reinstala las dependencias
rm -rf node_modules package-lock.json
npm install
```

### Problemas de TypeScript
```bash
# Verifica la configuración
npm run lint
```

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo licencia MIT.

---

## 👨‍💻 Desarrollo

Esta aplicación está en desarrollo activo. Siéntete libre de contribuir, reportar bugs o sugerir mejoras.

### Para Desarrolladores

- Usa TypeScript para todas las nuevas funcionalidades
- Mantén los componentes pequeños y reutilizables
- Sigue la estructura de carpetas existente
- Ejecuta `npm run lint` antes de hacer commit

---

## 📞 Soporte

Para preguntas o problemas, por favor abre un issue en el repositorio.

---

**Versión**: 1.0.0  
**Última actualización**: Febrero 2026

## 🛠️ Tecnologías utilizadas

- React Native
- Expo
- TypeScript
- Hooks personalizados (`useCalculator`)
- useState
- useEffect
- useRef

---
