# Pusher Hot Reload - Sistema de Recarga Remota

Sistema de recarga remota para sitios web estáticos que resuelve problemas de caché agresivo en hostings. Permite actualizar todas las páginas abiertas de los usuarios ejecutando un simple comando desde tu terminal.

## Problema que Resuelve

Cuando subes cambios a tu sitio web, muchos hostings implementan caché agresivo que impide que los usuarios vean las actualizaciones inmediatamente. Este sistema permite forzar la recarga de todas las páginas activas sin que los usuarios tengan que hacer Ctrl+F5 manualmente.

## Características

- Recarga remota instantánea desde la terminal
- Cache busting automático con timestamps
- Interfaz visual con estado de conexión
- Versionado de archivos CSS/JS
- Sin servidor backend propio (usa Pusher)

## Estructura del Proyecto

```
pusher-hot-reload/
├── index.html          # Página web con cliente Pusher
├── style.css           # Estilos de ejemplo
├── script.js           # Script de ejemplo
├── trigger.js          # Script Node.js para enviar señal de recarga
├── package.json        # Dependencias del proyecto
└── README.md           # Esta documentación
```

## Requisitos Previos

- Node.js instalado (versión 14 o superior)
- Cuenta en Pusher.com (plan gratuito disponible)

## Configuración Paso a Paso

### Paso 1: Obtener Credenciales de Pusher

1. Visita [pusher.com](https://pusher.com) y crea una cuenta gratuita
2. Una vez dentro del dashboard, crea una nueva aplicación:
   - Haz clic en "Create app"
   - Nombre de la app: `hot-reload` (o el que prefieras)
   - Cluster: Selecciona el más cercano a tu ubicación (ej: `us2`, `eu`, `ap1`)
   - Frontend: Selecciona "Vanilla JS"
   - Backend: Selecciona "Node.js"
   - Haz clic en "Create app"

3. En el dashboard de tu app, ve a la pestaña "App Keys"
4. Anota las siguientes credenciales:
   - **app_id**: Aparece como "app_id"
   - **key**: Aparece como "key"
   - **secret**: Aparece como "secret"
   - **cluster**: Aparece como "cluster"

### Paso 2: Configurar el Archivo HTML

Abre el archivo `index.html` y busca estas líneas (aproximadamente línea 37-38):

```javascript
const PUSHER_KEY = 'TU_PUSHER_KEY_AQUI';
const PUSHER_CLUSTER = 'TU_CLUSTER_AQUI';
```

Reemplaza con tus credenciales:

```javascript
const PUSHER_KEY = 'tu_key_real';           // Ejemplo: 'a1b2c3d4e5f6g7h8i9j0'
const PUSHER_CLUSTER = 'tu_cluster_real';   // Ejemplo: 'us2'
```

### Paso 3: Configurar el Script de Trigger

Abre el archivo `trigger.js` y busca estas líneas (aproximadamente línea 12-15):

```javascript
const pusher = new Pusher({
  appId: 'TU_APP_ID_AQUI',
  key: 'TU_PUSHER_KEY_AQUI',
  secret: 'TU_PUSHER_SECRET_AQUI',
  cluster: 'TU_CLUSTER_AQUI',
  useTLS: true
});
```

Reemplaza con tus credenciales:

```javascript
const pusher = new Pusher({
  appId: '123456',                          // Tu app_id real
  key: 'tu_key_real',                       // La misma key del HTML
  secret: 'tu_secret_real',                 // Tu secret (solo para backend)
  cluster: 'tu_cluster_real',               // El mismo cluster del HTML
  useTLS: true
});
```

### Paso 4: Instalar Dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Esto instalará la librería `pusher` necesaria para el script Node.js.

## Uso

### 1. Abrir la Página Web

Abre el archivo `index.html` en uno o varios navegadores. Deberías ver:
- Un mensaje que indica "Conectado a Pusher" en verde
- La hora de carga actual
- La página esperando señal de recarga

### 2. Activar la Recarga Remota

Cuando hagas cambios en tu código y quieras que todos vean la actualización:

```bash
node trigger.js
```

O usando el script de npm:

```bash
npm run reload
```

Verás en la terminal:

```
📡 Enviando señal de recarga...
✓ Señal enviada exitosamente
✓ Todas las páginas conectadas deberían recargarse ahora
```

### 2.1. Método Alternativo: Desde el Dashboard de Pusher

Si no tienes Node.js instalado o quieres probar rápidamente, puedes disparar la recarga directamente desde el dashboard de Pusher:

1. **Accede al dashboard de Pusher:**
   - Ve a [dashboard.pusher.com](https://dashboard.pusher.com)
   - Selecciona tu aplicación

2. **Abre el Event Creator:**
   - En el menú lateral, busca la sección "Debug Console" o "Event Creator"
   - También puedes encontrarlo en la pestaña "Try it out"

3. **Configura el evento:**
   - **Channel name:** `cache-channel`
   - **Event name:** `trigger-reload`
   - **Event data (JSON):**
   ```json
   {
     "message": "Recarga iniciada desde dashboard",
     "timestamp": "2025-12-17T10:30:00Z"
   }
   ```

4. **Envía el evento:**
   - Haz clic en "Send event" o "Trigger event"
   - Las páginas conectadas se recargarán instantáneamente

**Ventajas de este método:**
- No requiere instalación de Node.js
- Útil para pruebas rápidas
- Perfecto para demostraciones
- Permite verificar que la configuración es correcta

**Desventajas:**
- Requiere abrir el navegador y navegar al dashboard
- Más lento que ejecutar `node trigger.js`
- No automatizable en scripts o CI/CD

### 3. Resultado

Todas las páginas web abiertas:
- Mostrarán una alerta de recarga
- Se recargarán automáticamente
- Evitarán el caché usando un timestamp en la URL

## Cómo Funciona

### Cache Busting

Cuando se activa la recarga, el sistema agrega un parámetro de tiempo a la URL:

```
Antes:  https://tudominio.com/index.html
Después: https://tudominio.com/index.html?t=1702841234567
```

Esto fuerza al navegador a solicitar una nueva versión de la página, ignorando el caché.

### Versionado de Archivos

Los archivos CSS y JS usan versionado manual:

```html
<link rel="stylesheet" href="style.css?v=1.0">
<script src="script.js?v=1.0"></script>
```

Cuando actualices estos archivos, incrementa la versión:

```html
<link rel="stylesheet" href="style.css?v=1.1">
<script src="script.js?v=1.1"></script>
```

## Casos de Uso

### Durante el Desarrollo

```bash
# Haces cambios en tu código
# Guardas los archivos
node trigger.js
# Todas tus ventanas de prueba se recargan instantáneamente
```

### En Producción

```bash
# Subes cambios al hosting
# Incrementas versiones de CSS/JS si es necesario
node trigger.js
# Los usuarios conectados ven los cambios inmediatamente
```

### Pruebas y Demostraciones

Si no tienes acceso a la terminal o quieres hacer una demostración rápida:
1. Abre el dashboard de Pusher en tu navegador
2. Ve a "Event Creator" o "Debug Console"
3. Envía el evento `trigger-reload` en el canal `cache-channel`
4. Las páginas se recargan instantáneamente

## Limitaciones del Plan Gratuito de Pusher

- 200,000 mensajes/día
- 100 conexiones simultáneas máximo
- Suficiente para proyectos personales y pequeños sitios

Para proyectos grandes, considera el plan pagado de Pusher.

## Solución de Problemas

### "Error de conexión a Pusher"

- Verifica que las credenciales en `index.html` sean correctas
- Verifica que el cluster sea el correcto
- Revisa la consola del navegador para más detalles

### "Error al enviar señal" en trigger.js

- Verifica todas las credenciales en `trigger.js` (app_id, key, secret, cluster)
- Asegúrate de haber ejecutado `npm install`
- Verifica que tu cuenta de Pusher esté activa

### La página no se recarga

- Verifica que el canal sea el mismo: `cache-channel`
- Verifica que el evento sea el mismo: `trigger-reload`
- Abre la consola del navegador para ver logs de depuración

## Personalización

### Cambiar el Nombre del Canal

En `index.html` (línea 58):
```javascript
const channel = pusher.subscribe('mi-canal-personalizado');
```

En `trigger.js` (línea 24):
```javascript
pusher.trigger('mi-canal-personalizado', 'trigger-reload', {
```

### Cambiar el Comportamiento de Recarga

En `index.html`, modifica la función que maneja el evento (línea 61-76):

```javascript
channel.bind('trigger-reload', function(data) {
    // Tu lógica personalizada aquí
    // Ejemplo: recargar sin alerta
    window.location.reload(true);
});
```

## Seguridad

- El `secret` de Pusher NUNCA debe estar en el código del cliente (HTML)
- Solo usa el `secret` en el backend (trigger.js)
- No subas las credenciales a repositorios públicos
- Considera usar variables de entorno para producción

## Recursos Adicionales

- [Documentación oficial de Pusher](https://pusher.com/docs)
- [Pusher Channels JavaScript SDK](https://pusher.com/docs/channels/getting_started/javascript/)
- [Pusher Node.js SDK](https://pusher.com/docs/channels/server_api/node/)

## Licencia

MIT

## Soporte

Si encuentras problemas, revisa:
1. La consola del navegador
2. Los logs de la terminal
3. El dashboard de Pusher (sección "Debug Console")
