export interface Props {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Props[] = [
  {
    title: "Hackathon 2024 春季赛",
    image: "/images/event1.png",
    slug: "hackathon-spring",
    location: "北京国际电影城",
    date: "2024-07-15",
    time: "19:30"
  },
  {
    title: "Web开发者见面会",
    image: "/images/event2.png",
    slug: "web-meetup",
    location: "上海展览中心",
    date: "2024-07-22",
    time: "14:00"
  },
  {
    title: "React技术交流",
    image: "/images/event3.png",
    slug: "react-conference",
    location: "深圳文创园区",
    date: "2024-08-05",
    time: "10:00"
  },
  {
    title: "TypeScript 工作坊",
    image: "/images/event4.png",
    slug: "typescript-workshop",
    location: "广州体育中心",
    date: "2024-08-12",
    time: "16:00"
  },
  {
    title: "前端性能优化论坛",
    image: "/images/event5.png",
    slug: "performance-forum",
    location: "杭州奥体中心",
    date: "2024-08-25",
    time: "20:00"
  },
  {
    title: "Next.js 最佳实践分享",
    image: "/images/event6.png",
    slug: "nextjs-workshop",
    location: "成都大剧院",
    date: "2024-09-08",
    time: "19:00"
  },
  {
    title: "开源项目贡献指南",
    image: "/images/event-full.png",
    slug: "opensource-guide",
    location: "南京创意园",
    date: "2024-09-15",
    time: "14:30"
  },
  {
    title: "2024 开发者大会",
    image: "/images/event1.png",
    slug: "dev-conference",
    location: "武汉滨江公园",
    date: "2024-09-22",
    time: "11:00"
  }
];
