# Escena AR Externalizada

Esta escena AR utiliza Three.js y AR.js para mostrar un modelo 3D sobre un marcador Hiro.

## Archivos

- `index.html`: Página principal con la escena AR
- `script.js`: Lógica de carga del modelo y detección de marcador
- `models/tronco.glb`: Modelo 3D simple (cubo)

## Despliegue

### Opción 1: Netlify

1. Sube los archivos de `ar_scene_web/` a un repositorio GitHub
2. Conecta el repositorio a Netlify
3. Despliega automáticamente
4. Obtén la URL HTTPS generada

### Opción 2: GitHub Pages

1. Sube los archivos de `ar_scene_web/` a un repositorio GitHub
2. Ve a Settings > Pages
3. Selecciona la rama y carpeta `/` (raíz)
4. Despliega y obtén la URL HTTPS

## Integración con Flutter

Actualiza `lib/screens/ar_view_screen.dart` para cargar la URL externa:

```dart
_webViewController.loadRequest(Uri.parse('https://tu-dominio.netlify.app'));
```

Asegúrate de que la comunicación JS↔Flutter use `window.parent.postMessage` en lugar de `window.Flutter.postMessage`.

## Permisos

Para iOS, agrega a `ios/Runner/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>Acceso a la cámara para realidad aumentada</string>
```

## Notas

- La escena está optimizada para hosting HTTPS
- Diseño minimalista con fondo blanco y acentos naranjas
- El modelo solo se mueve con el marcador, sin animaciones extra
