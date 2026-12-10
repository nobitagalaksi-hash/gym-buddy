'use client'

import { useEffect, useState } from 'react'

type ReminderBooking = {
  id: string | number
  scheduledAt: string
  trainerName: string
}

export function SessionReminder({ bookings }: { bookings: ReminderBooking[] }) {
  const [permissionAsked, setPermissionAsked] = useState(false)

  useEffect(() => {
    if (!('Notification' in window) || permissionAsked) return

    if (Notification.permission === 'default') {
      void Notification.requestPermission()
    }
    setPermissionAsked(true)
  }, [permissionAsked])

  useEffect(() => {
    const timer = window.setInterval(() => {
      const now = Date.now()

      for (const booking of bookings) {
        const sessionTime = new Date(booking.scheduledAt).getTime()
        const difference = sessionTime - now

        if (difference <= 30 * 60 * 1000 && difference >= 0) {
          const reminderKey = `session-reminder-${booking.id}-${booking.scheduledAt}`
          if (sessionStorage.getItem(reminderKey)) continue

          const title = 'Pengingat sesi latihan'
          const message = `Sesi dengan ${booking.trainerName} akan dimulai dalam kurang dari 30 menit.`

          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body: message })
          } else {
            window.alert(`${title}\n${message}`)
          }

          sessionStorage.setItem(reminderKey, '1')
        }
      }
    }, 30_000)

    return () => window.clearInterval(timer)
  }, [bookings])

  return null
}
