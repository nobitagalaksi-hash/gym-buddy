'use client'

import type { ImageLoaderProps } from 'next/image'

export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (src.startsWith('/api/') || src.startsWith('/media/')) {
    const separator = src.includes('?') ? '&' : '?'
    return `${src}${separator}w=${width}&q=${quality ?? 75}`
  }

  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src
  }

  const separator = src.includes('?') ? '&' : '?'
  return `${src}${separator}w=${width}&q=${quality ?? 75}`
}
