import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

// wireframe.png 배치: 위에 원형 프로필 사진 → 이름 → 한 줄 소개, 아래에 링크 카드 3개를 세로로
export default function Home() {
  return (
    <div className="flex flex-1 justify-center px-6 py-14 sm:py-20">
      <main className="relative flex w-full max-w-sm flex-col items-center">
        <div className="absolute -top-8 right-0 sm:-top-10">
          <ThemeToggle />
        </div>

        <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />

        <ul className="mt-12 flex w-full flex-col gap-5">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>

        <footer className="mt-16 text-sm text-neutral-400 dark:text-neutral-500">🌳 링크나무</footer>
      </main>
    </div>
  );
}
