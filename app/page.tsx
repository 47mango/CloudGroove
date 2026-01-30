import HeaderWithLocation from "@/components/home/HeaderWithLocation";
import CurrentWeatherCard from "@/components/home/CurrentWeatherCard";
import WeatherMetaCards from "@/components/home/WeatherMetaCards";
import PlaylistSection from "@/components/home/PlaylistSection";
import FooterSection from "@/components/home/FooterSection";
import RecommendationsSection from "@/components/home/RecommendationsSection";

const RECOMMENDATIONS = [
  { title: "산책하기 좋은 날", description: "맑은 날씨와 적당한 기온, 산책하기 딱 좋아요!" },
  { title: "가벼운 외투 추천", description: "아침저녁으로 쌀쌀해요. 가벼운 외투를 챙기세요." },
  { title: "야외 카페 추천", description: "따뜻한 햇살 아래 야외 카페는 어떠세요?" },
  { title: "우산은 필요 없어요", description: "강수확률 10%, 우산 없이도 괜찮아요." },
  { title: "환기하기 좋은 날", description: "미세먼지 보통, 창문 열고 환기해보세요." },
  { title: "세차 추천", description: "당분간 비 소식 없어요. 세차하기 좋은 날!" },
];

const TRACKS = [
  {
    title: "Walking on Sunshine",
    artist: "Katrina and the Waves",
    length: "3:58",
    img: "https://readdy.ai/api/search-image?query=bright%20sunny%20day%20music%20album%20cover%20with%20vibrant%20yellow%20and%20orange%20colors%2C%20cheerful%20and%20energetic%20mood%2C%20minimalist%20modern%20design%20with%20geometric%20shapes%20and%20sunburst%20patterns%2C%20clean%20white%20background%2C%20professional%20music%20artwork%20style&width=400&height=400&seq=music1&orientation=squarish",
  },
  {
    title: "Good Day",
    artist: "IU",
    length: "4:23",
    img: "https://readdy.ai/api/search-image?query=happy%20sunny%20day%20music%20album%20cover%20with%20soft%20pastel%20colors%2C%20cute%20and%20cheerful%20aesthetic%2C%20minimalist%20design%20with%20simple%20illustrations%2C%20light%20background%2C%20k-pop%20style%20artwork&width=400&height=400&seq=music2&orientation=squarish",
  },
  {
    title: "Here Comes the Sun",
    artist: "The Beatles",
    length: "3:05",
    img: "https://readdy.ai/api/search-image?query=classic%20sunny%20day%20music%20album%20cover%20with%20warm%20golden%20tones%2C%20vintage%20aesthetic%2C%20simple%20and%20elegant%20design%2C%20retro%20style%20artwork%20with%20sun%20motifs%2C%20clean%20background&width=400&height=400&seq=music3&orientation=squarish",
  },
  {
    title: "Happy",
    artist: "Pharrell Williams",
    length: "3:53",
    img: "https://readdy.ai/api/search-image?query=joyful%20upbeat%20music%20album%20cover%20with%20bright%20colors%2C%20modern%20pop%20style%2C%20fun%20and%20energetic%20design%2C%20abstract%20shapes%20and%20patterns%2C%20white%20background%2C%20contemporary%20artwork&width=400&height=400&seq=music4&orientation=squarish",
  },
  {
    title: "Lovely Day",
    artist: "Bill Withers",
    length: "4:15",
    img: "https://readdy.ai/api/search-image?query=peaceful%20sunny%20day%20music%20album%20cover%20with%20warm%20earth%20tones%2C%20soul%20music%20aesthetic%2C%20smooth%20and%20relaxing%20design%2C%20minimalist%20artwork%2C%20soft%20background&width=400&height=400&seq=music5&orientation=squarish",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-sky-50 text-slate-900">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-10 md:px-10 lg:px-16 lg:py-14">
        <HeaderWithLocation lastUpdated="2024-01-15 14:30" />

        <section className="grid gap-6 md:grid-cols-[1.2fr,1.5fr]">
          <CurrentWeatherCard
            temp="8°"
            condition="맑음"
            emoji="☀️"
            message="맑은 하늘과 선선한 바람이 불고 있어요. 밖으로 나가기 딱 좋은 날씨예요."
          />
          <WeatherMetaCards
            weather={{ temp: "8°C", rainChance: "10%", humidity: "45%" }}
            dust={{ pm25: "35", pm10: "58", level: "보통" }}
            uv={{ index: "3", level: "보통", note: "선크림 사용을 권장합니다." }}
          />
        </section>

        <RecommendationsSection items={RECOMMENDATIONS} />

        <PlaylistSection
          title="오늘의 날씨 플레이리스트"
          subtitle="맑은 날씨에 어울리는 경쾌한 플레이리스트"
          moodLabel="맑음 · 산뜻"
          emoji="☀️"
          tracks={TRACKS}
        />

        <FooterSection />
      </main>
    </div>
  );
}
