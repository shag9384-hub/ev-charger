import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2" aria-label={`${SITE.name} 홈`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-deep-900">
            <BoltIcon />
          </span>
          <span className="leading-tight">
            <span className="block text-[16px] font-extrabold text-deep-900">{SITE.name}</span>
            <span className="hidden text-[11px] font-medium text-ink-500 sm:block">전국 전기차 충전소 찾기</span>
          </span>
        </Link>

        <nav
          aria-label="주요 메뉴"
          className="flex items-center gap-0.5 whitespace-nowrap text-[12.5px] font-semibold text-ink-700 sm:gap-2 sm:text-[14px]"
        >
          <Link href="/#regions" className="rounded-lg px-2 py-2 hover:bg-ink-100">
            지역별
          </Link>
          <Link href="/#themes" className="rounded-lg px-2 py-2 hover:bg-ink-100">
            테마별
          </Link>
          <Link href="/guide" className="rounded-lg px-2 py-2 hover:bg-ink-100">
            가이드
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function BoltIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#6ee7b7" aria-hidden="true">
      <path d="M13.5 2 4 13.2h5.6L9.4 22 20 10.4h-5.9L13.5 2Z" />
    </svg>
  );
}

export function FastIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" strokeLinejoin="round" />
    </svg>
  );
}

export function PlugIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-5 5 5 5 0 0 1-5-5V8ZM12 16v5" strokeLinecap="round" />
    </svg>
  );
}
