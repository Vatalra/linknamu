export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatar: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값이에요. 진짜 이름, 소개, 사진, 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "홍길동",
  bio: "한 줄 소개가 들어갈 자리예요",
  avatar: "/profile.svg",
  links: [
    { id: "youtube", title: "YouTube", url: "https://www.youtube.com", icon: "▶️" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com", icon: "💼" },
    { id: "blog", title: "Blog", url: "https://example.com", icon: "✍️" },
  ],
};
