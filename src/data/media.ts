export type MediaItem = {
  date: string;
  outlet?: string;
  title: string;
  summary: string;
  image?: string;
  video?: string;
  link?: string;
  linkLabel?: string;
};

export const mediaItems: MediaItem[] = [
  {
    date: "23/08/2026",
    title:
      "CEMSE–PSE team wins EWSHM 2026 Students & Young Professionals Challenge",
    summary:
      "KAUST CEMSE covered our first-place win at the EWSHM 2026 Young Professionals Challenge in Toulouse. The article describes the ultra-low-power wireless SHM node we developed with ENERCOMP — standby power cut by about 40×, battery life from under three days to more than two years — and quotes me on why the CEMSE–PSE collaboration was essential.",
    image: "/images/news/ewshm-2026.png",
    link: "https://cemse.kaust.edu.sa/articles/2026/08/23/cemse-pse-team-wins-ewshm-2026-students-young-professionals-challenge",
    linkLabel: "Read the article",
  },
  {
    date: "19/03/2025",
    title: "Interview with KAUST Discovery on printable wireless strain sensors",
    summary:
      "I was interviewed by KAUST Discovery about our Advanced Science paper on a fully printable strain sensor for highly sensitive wireless near-field interrogation. In the interview, I discuss the sensor design, its sensitivity, and how this printable platform can support structural health monitoring and related applications.",
    image: "/images/media/kaust-discovery-2025.png",
    video: "/videos/media-clip.gif",
    link: "https://discovery.kaust.edu.sa/en/article/25512/sensor-design-enables-extreme-sensitivity/",
    linkLabel: "Read the interview",
  },
];
