type Item = { title: string; description: string };

function RecommendationCard({ item }: { item: Item }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          {item.description}
        </p>
      </div>
      <button className="mt-4 inline-flex w-max items-center rounded-full bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800">
        자세히 보기
      </button>
    </article>
  );
}

export default function RecommendationsSection({ items }: { items: Item[] }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
          오늘의 추천
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          현재 날씨에 맞는 활동을 추천해드려요
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <RecommendationCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
