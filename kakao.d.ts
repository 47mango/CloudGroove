/* 카카오맵 JavaScript SDK 전역 타입 (스크립트 로드 후 window.kakao 사용) */
interface KakaoMapsServicesStatus {
  OK: string
  ERROR: string
  ZERO_RESULT: string
}

interface KakaoMapsServicesGeocoder {
  coord2RegionCode(
    lng: number,
    lat: number,
    callback: (result: unknown[], status: unknown) => void
  ): void
}

interface KakaoMapsServices {
  Status: KakaoMapsServicesStatus
  Geocoder: new () => KakaoMapsServicesGeocoder
}

interface KakaoMaps {
  maps: {
    services: KakaoMapsServices
  }
}

declare global {
  interface Window {
    kakao?: KakaoMaps
  }
}

export {}
