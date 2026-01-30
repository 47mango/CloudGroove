'use client'

import { useGeoLocation } from '@/hook/useGeoLocation'
import HeaderSection from './HeaderSection'

type Props = {
  lastUpdated?: string
}

export default function HeaderWithLocation({ lastUpdated = '' }: Props) {
  const { location, error, isLoading } = useGeoLocation()

  const locationText = isLoading
    ? '위치 가져오는 중...'
    : error
      ? '위치를 사용할 수 없음'
      : location
        ? `위도 ${location.latitude.toFixed(4)}, 경도 ${location.longitude.toFixed(4)}`
        : '위치 없음'

  const updated = lastUpdated || new Date().toLocaleString('ko-KR')

  return <HeaderSection location={locationText} lastUpdated={updated} />
}
