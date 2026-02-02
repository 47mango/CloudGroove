'use client'

import { useState, useEffect } from 'react'
import { useGeoLocation } from '@/hook/useGeoLocation'
import HeaderSection from './HeaderSection'
import { getAddress } from '@/hook/useGetAddress'

type Props = {
  lastUpdated?: string
}

export default function HeaderWithLocation({ lastUpdated = '' }: Props) {
  const { location, error, isLoading } = useGeoLocation()
  const [address, setAddress] = useState<string | null>(null)
  const [text, setText] = useState<string>("");

  useEffect(() => {
    if (!location) return
    getAddress(location.latitude, location.longitude)
      .then(setAddress)
      .catch(() => setAddress(null))
  }, [location?.latitude, location?.longitude])

  useEffect(() => {
    if (!location) return

    (async () => {
      const r = await fetch(`/api/region?lng=${location.longitude}&lat=${location.latitude}`);
      const data = await r.json();

      // documents 중 region_type === "H" (행정동) 우선 사용
      const doc = data?.documents?.find((d: any) => d.region_type === "H") ?? data?.documents?.[0];
      if (!doc) {
        setText("주소를 찾지 못했어요.");
        return;
      }

      // 예: "서울특별시" "강남구" "도곡동"
      const s = [doc.region_1depth_name, doc.region_2depth_name, doc.region_3depth_name]
        .filter(Boolean)
        .join(" ");
      setText(s);
    })();
  });

  console.log(text)

  const locationText = isLoading
    ? '위치 가져오는 중...'
    : error
      ? '위치를 사용할 수 없음'
      : text
        ? text
        : location
          ? `위도 ${location.latitude.toFixed(4)}, 경도 ${location.longitude.toFixed(4)}`
          : '위치 없음'

  const updated = lastUpdated || new Date().toLocaleString('ko-KR')

  return <HeaderSection location={locationText} lastUpdated={updated} />
}