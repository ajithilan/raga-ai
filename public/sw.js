/// Minimal service worker — keeps registration for the assignment.
/// Login banners use `new Notification()` in the app; this only fixes clicks
/// for notifications that were shown via `registration.showNotification`.

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()

  const path = event.notification.data?.url || '/dashboard'
  const targetUrl = new URL(path, self.location.origin).href

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientsArr) => {
        for (const client of clientsArr) {
          if (client.url.startsWith(self.location.origin) && 'focus' in client) {
            return client.focus()
          }
        }
        return self.clients.openWindow(targetUrl)
      }),
  )
})
