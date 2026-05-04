const SW_PATH = '/sw.js'

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) {
    return null
  }
  try {
    return await navigator.serviceWorker.register(SW_PATH, { scope: '/' })
  } catch {
    return null
  }
}

async function getGrantedPermission(): Promise<NotificationPermission | null> {
  if (typeof Notification !== 'function') {
    return null
  }

  if (Notification.permission === 'default') {
    return Notification.requestPermission()
  }

  return Notification.permission
}

export async function tryShowPostLoginNotification(email?: string): Promise<void> {
  const permission = await getGrantedPermission()
  if (permission !== 'granted') {
    return
  }

  const title = 'Welcome back'
  const body = email ? `Signed in as ${email}.` : 'You are signed in.'
  const tag = `healthdesk-login-${Date.now()}`

  try {
    const n = new Notification(title, { body, tag })
    n.onclick = () => {
      window.focus()
      n.close()
    }
    return
  } catch (err) {
    console.warn('[notifications] new Notification() failed', err)
  }

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready
      await reg.showNotification(title, {
        body,
        tag,
        data: { url: '/dashboard' },
      })
    } catch (err) {
      console.warn('[notifications] registration.showNotification failed', err)
    }
  }
}
