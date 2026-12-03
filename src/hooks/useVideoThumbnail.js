import { useEffect, useState } from 'react'

export default function useVideoThumbnail(src) {
  const [thumbnail, setThumbnail] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    const video = document.createElement('video')
    video.muted = true
    video.playsInline = true
    video.preload = 'metadata'

    const removeListeners = () => {
      video.removeEventListener('loadedmetadata', captureFrameTime)
      video.removeEventListener('seeked', captureThumbnail)
      video.removeEventListener('error', handleError)
    }

    const stopLoading = () => {
      removeListeners()
      video.removeAttribute('src')
      video.load()
    }

    const handleError = () => {
      if (!cancelled) setFailed(true)
      stopLoading()
    }

    const captureThumbnail = () => {
      if (cancelled) {
        stopLoading()
        return
      }

      const width = video.videoWidth
      const height = video.videoHeight
      const context = document.createElement('canvas').getContext('2d')
      if (!width || !height || !context) {
        handleError()
        return
      }

      const scale = Math.min(1, 480 / Math.max(width, height))
      const canvas = context.canvas
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)

      try {
        context.drawImage(video, 0, 0, canvas.width, canvas.height)
        setThumbnail(canvas.toDataURL('image/jpeg', 0.82))
      } catch {
        setFailed(true)
      }
      stopLoading()
    }

    const captureFrameTime = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) {
        handleError()
        return
      }

      try {
        video.currentTime = Math.min(1, video.duration / 2)
      } catch {
        handleError()
      }
    }

    video.addEventListener('loadedmetadata', captureFrameTime)
    video.addEventListener('seeked', captureThumbnail)
    video.addEventListener('error', handleError)
    video.src = src
    video.load()

    return () => {
      cancelled = true
      stopLoading()
    }
  }, [src])

  return { thumbnail, failed }
}
