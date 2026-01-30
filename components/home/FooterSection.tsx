export default function FooterSection() {
    return (
      <footer className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-4 text-[11px] text-slate-400 md:flex-row">
        <p>오늘 뭐하지 · 날씨 기반 맞춤 추천 서비스</p>
        <p className="flex items-center gap-1">
          This website is inspired by{" "}
          <a
            href="https://readdy.link/preview/bbf5b89e-8892-4a13-becb-137ed86cc787/5892315"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-slate-500 underline underline-offset-2"
          >
            Readdy 페이지
          </a>
        </p>
      </footer>
    );
  }
  