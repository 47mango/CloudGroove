'use client'

import { useState, useEffect, useRef } from 'react'

export interface ILocation {
  latitude: number
  longitude: number
}

const defaultOptions: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 300000, // 5분간 캐시
}

export function useGeoLocation(options: PositionOptions = defaultOptions) {
  const [location, setLocation] = useState<ILocation | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const optionsRef = useRef(options)
  optionsRef.current = options

  useEffect(() => {
    if (typeof window === 'undefined') return

    const { geolocation } = navigator
    if (!geolocation) {
      setError('Geolocation is not supported.')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    const handleSuccess = (pos: GeolocationPosition) => {
      setLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      })
      setIsLoading(false)
    }

    const handleError = (err: GeolocationPositionError) => {
      setError(err.message)
      setIsLoading(false)
    }

    geolocation.getCurrentPosition(handleSuccess, handleError, optionsRef.current)
  }, []) // options는 ref로 넣었으므로 의존성 생략

  return { location, error, isLoading }
}