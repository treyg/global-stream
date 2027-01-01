// Replaces the old app's service worker, which serves the cached site and hides
// the redirect from returning visitors. Browsers reject a redirected worker
// script, so netlify.toml must serve this file with a 200.
const NEW_ORIGIN = 'https://globalstream.ing'

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      await self.registration.unregister()

      const clients = await self.clients.matchAll({ type: 'window' })
      await Promise.all(
        clients.map((client) =>
          client.navigate(client.url.replace(self.location.origin, NEW_ORIGIN))
        )
      )
    })()
  )
})
