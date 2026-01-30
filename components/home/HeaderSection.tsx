type Props = {
    location: string;
    lastUpdated: string;
  };
  
  export default function HeaderSection({ location, lastUpdated }: Props) {
    
    return (
      <header className="flex flex-col gap-2 border-b border-sky-100 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500 text-lg font-bold text-white shadow-sm">
            오늘
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-500">
              오늘 뭐하지 - 날씨 기반 맞춤 추천 서비스
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
              오늘 뭐하지?
            </h1>
          </div>
        </div>
  
        <div className="mt-2 text-right text-sm text-slate-600 md:mt-0">
          <p className="font-semibold text-slate-800">{location}</p>
          <p className="text-xs text-slate-500">마지막 업데이트: {lastUpdated}</p>
        </div>
      </header>
    );
  }
  