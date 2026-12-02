# Cliente Android — Yom Dental · Análisis Dentales

Este cliente se prepara de forma aislada dentro de `clients/android`. **No modifica el cliente web ni sus archivos fuente.** El APK utilizará el build web como recurso local empaquetado; no dependerá de abrir la URL de vista previa.

## Estado

Configuración inicial de Capacitor añadida. La compilación de APK se ejecuta mediante GitHub Actions; el artefacto se publica al terminar correctamente. La generación del proyecto Android ocurre durante el flujo de compilación.

## Requisitos locales

- Node.js compatible con Vite 8.
- Android Studio y Android SDK.
- JDK requerido por la versión de Gradle/Android Gradle Plugin generada por Capacitor.
- Windows: ejecutar los scripts desde esta carpeta con `npm`.

## Preparar y sincronizar

```bash
npm install
npm run build:web
npx cap add android
```

Después de generar la plataforma Android:

```bash
npm run sync
npx cap open android
```

## Compilar APK de prueba

Desde una terminal Windows, una vez generado `android/`:

```bash
npm run build:apk:debug
```

El APK de depuración normalmente se genera en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Alcance y cautelas

- La web se compila desde `../web` y se copia como recurso local; no se cambia su código.
- Los controles de imagen solicitan captura con la cámara en Android; en web mantienen la selección de archivos.
- Este empaquetado no añade almacenamiento SQLite ni sincronización.
- Antes de usar imágenes clínicas reales, deben probarse persistencia, permisos, exportación PDF, funcionamiento sin conexión y protección de datos en Android.
- No distribuir una compilación de prueba como versión clínica de producción.
