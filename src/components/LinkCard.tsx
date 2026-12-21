import type { LinkItem } from "@/data/profile";

export default function LinkCard({ title, url, icon }: LinkItem) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-16 w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-emerald-500"
    >
      {icon && (
        <span aria-hidden className="text-xl">
          {icon}
        </span>
      )}
      <span className="flex-1 text-center font-semibold">{title}</span>
      {/* 아이콘 폭만큼 오른쪽 여백을 맞춰 제목을 가운데 정렬 */}
      {icon && <span aria-hidden className="w-6" />}
    </a>
  );
}
