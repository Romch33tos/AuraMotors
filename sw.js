// sw.js - Service Worker файл
// Сохраните этот файл в той же папке, что и index.html

self.addEventListener('install', function(event) {
    console.log('[Service Worker] Installing...');
    self.skipWaiting();
});

self.addEventListener('activate', function(event) {
    console.log('[Service Worker] Activating...');
    event.waitUntil(clients.claim());
});

self.addEventListener('push', function(event) {
    console.log('[Service Worker] Push received:', event);
    
    let data = {
        title: 'Новое уведомление',
        body: 'У вас новое сообщение',
        icon: 'https://fonts.gstatic.com/s/i/googlematerialicons/directions_car/v20/24px.svg',
        badge: 'https://fonts.gstatic.com/s/i/googlematerialicons/directions_car/v20/24px.svg'
    };
    
    if (event.data) {
        try {
            const parsed = event.data.json();
            if (parsed.title) data.title = parsed.title;
            if (parsed.body) data.body = parsed.body;
            if (parsed.icon) data.icon = parsed.icon;
        } catch(e) {
            data.body = event.data.text();
        }
    }
    
    const options = {
        body: data.body,
        icon: data.icon,
        badge: data.badge,
        vibrate: [200, 100, 200],
        requireInteraction: true,
        data: { url: '/' }
    };
    
    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

self.addEventListener('notificationclick', function(event) {
    console.log('[Service Worker] Notification click:', event);
    event.notification.close();
    
    event.waitUntil(
        clients.matchAll({type: 'window', includeUncontrolled: true})
            .then(function(clientList) {
                for (let i = 0; i < clientList.length; i++) {
                    const client = clientList[i];
                    if (client.url.includes(location.origin) && 'focus' in client) {
                        return client.focus();
                    }
                }
                if (clients.openWindow) {
                    return clients.openWindow('/');
                }
            })
    );
});
