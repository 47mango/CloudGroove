type Props = {
    weather: { temp: string; rainChance: string; humidity: string };
    dust: { pm25: string; pm10: string; level: string };
    uv: { index: string; level: string; note: string };
  };
  
  function MetaCard({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) {
    return (
      <div className="flex flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        {children}
      </div>
    );
  }
  
  export default function WeatherMetaCards({ weather, dust, uv }: Props) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        <MetaCard title="날씨">
          <div className="mt-1 space-y-1 text-xs text-slate-600">
            <p>
              <span className="font-medium text-slate-800">기온</span>{" "}
              {weather.temp}
            </p>
            <p>
              <span className="font-medium text-slate-800">강수확률</span>{" "}
              {weather.rainChance}
            </p>
            <p>
              <span className="font-medium text-slate-800">습도</span>{" "}
              {weather.humidity}
            </p>
          </div>
        </MetaCard>
  
        <MetaCard title="미세먼지">
          <div className="mt-1 space-y-1 text-xs text-slate-600">
            <p>
              <span className="font-medium text-slate-800">PM2.5</span> {dust.pm25}
            </p>
            <p>
              <span className="font-medium text-slate-800">PM10</span> {dust.pm10}
            </p>
            <p className="mt-1 inline-flex items-center rounded-full bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-700">
              {dust.level}
            </p>
          </div>
        </MetaCard>
  
        <MetaCard title="자외선">
          <div className="mt-1 space-y-1 text-xs text-slate-600">
            <p>
              <span className="font-medium text-slate-800">UV 지수</span> {uv.index}
            </p>
            <p className="mt-1 inline-flex items-center rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700">
              {uv.level}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              {uv.note}
            </p>
          </div>
        </MetaCard>
      </div>
    );
  }
  