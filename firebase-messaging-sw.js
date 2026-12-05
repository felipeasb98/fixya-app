// Service worker de notificaciones push de FixYa (Firebase Cloud Messaging).
// Recibe las notificaciones cuando la app está cerrada o en segundo plano y
// las muestra; al tocarlas se abre la app (link que manda el backend en
// webpush.fcmOptions.link).
// La configuración web de Firebase (pública) llega en la URL de registro
// (?c=<json>), así vive en un solo lugar: FIREBASE_WEB_CONFIG en app.html.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

let config = null;
try { config = JSON.parse(new URLSearchParams(self.location.search).get('c') || 'null'); } catch (e) {}

if (config && config.messagingSenderId) {
  firebase.initializeApp(config);
  firebase.messaging();
}
