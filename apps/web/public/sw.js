// Phone notifications only: no cache and no fetch handler, so the app always loads from the network.
const show = ({ title, body, tag, url }) =>
  self.registration.showNotification(title, { body, tag, data: { url }, icon: '/icon-512.png', badge: '/icon-512.png' })

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

// The test from the notifications screen: late enough to lock the phone or leave the app first.
self.addEventListener('message', (event) => {
  const { later, note } = event.data ?? {}
  if (note) event.waitUntil(new Promise((resolve) => setTimeout(resolve, later ?? 0)).then(() => show(note)))
})

// Ready for a push server; the demo has none.
self.addEventListener('push', (event) => {
  if (event.data) event.waitUntil(show(event.data.json()))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url ?? '/now'
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((windows) => {
      const open = windows.find((w) => 'navigate' in w)
      return open ? open.focus().then(() => open.navigate(url)) : self.clients.openWindow(url)
    }),
  )
})
