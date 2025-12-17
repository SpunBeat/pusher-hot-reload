// ========================================
// TRIGGER DE RECARGA REMOTA CON PUSHER
// ========================================
// Script para enviar la señal de recarga a todas las páginas conectadas

const Pusher = require('pusher');

// ========================================
// CONFIGURACIÓN DE PUSHER
// ========================================
// REEMPLAZA ESTOS VALORES CON TUS CREDENCIALES DE PUSHER.COM
const pusher = new Pusher({
  appId: 'TU_APP_ID_AQUI',
  key: 'TU_PUSHER_KEY_AQUI',
  secret: 'TU_PUSHER_SECRET_AQUI',
  cluster: 'TU_CLUSTER_AQUI', // Ejemplo: 'us2', 'eu', 'ap1', etc.
  useTLS: true
});

// ========================================
// ENVIAR SEÑAL DE RECARGA
// ========================================
console.log('📡 Enviando señal de recarga...');

pusher.trigger('cache-channel', 'trigger-reload', {
  message: 'Recarga iniciada desde trigger.js',
  timestamp: new Date().toISOString()
})
  .then(() => {
    console.log('✓ Señal enviada exitosamente');
    console.log('✓ Todas las páginas conectadas deberían recargarse ahora');
    process.exit(0);
  })
  .catch((error) => {
    console.error('✗ Error al enviar señal:', error);
    process.exit(1);
  });
