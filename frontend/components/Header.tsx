export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect width="36" height="36" rx="9" fill="#0f766e" />
            <path d="M16 8h4v8h8v4h-8v8h-4v-8H8v-4h8z" fill="#fff" />
          </svg>
          <div>
            <p className="text-base font-semibold leading-tight text-slate-900">
              Meridian Health
            </p>
            <p className="text-xs text-slate-500">People &amp; Culture</p>
          </div>
        </div>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
          HR Policy Assistant
        </span>
      </div>
    </header>
  );
}
