/// <reference path="../kakao.d.ts" />

export type KakaoRegionResult = {
    region_type: 'H' | 'B'; // H: 행정동, B: 법정동
    address_name: string;
    region_1depth_name: string; // 시/도
    region_2depth_name: string; // 구/군
    region_3depth_name: string; // 동/면/읍
  };
  
  // utils/getAddress.ts
  export function getAddress(lat: number, lon: number): Promise<string | null> {
    console.log('=============123=================================')

    return new Promise((resolve, reject) => {
        console.log('=============456=================================')
      // 1. 카카오 API 로드 확인
      if (typeof window === "undefined" || !window.kakao || !window.kakao.maps) {
        return reject(new Error("Kakao Maps SDK가 로드되지 않았습니다."));
      }

      console.log('=============789=================================')
  
      // 2. 서비스 라이브러리 로드 확인 (중요: 지오코더는 services 라이브러리가 필요함)
      if (!window.kakao.maps.services) {
        return reject(new Error("Kakao Maps 'services' 라이브러리가 활성화되지 않았습니다."));
      }

      const kakao = window.kakao;
      const geocoder = new kakao.maps.services.Geocoder();

      geocoder.coord2RegionCode(lon, lat, (result, status) => {
        const results = result as KakaoRegionResult[];
        if (status === kakao.maps.services.Status.OK) {
          if (!results || results.length === 0) {
            resolve(null);
            return;
          }
          // 행정동(H) 결과 찾기, 없으면 첫 번째 결과 사용
          const adminRegion = results.find((res) => res.region_type === "H");
          resolve(adminRegion ? adminRegion.address_name : results[0].address_name);
        } else {
          reject(new Error(`주소 변환 실패: ${String(status)}`));
        }
      });
    });
  }