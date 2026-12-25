import { defineConfig } from "vitepress";
import backendSidebar from "../reference/backend/typedoc-sidebar.json";
import frontendSidebar from "../reference/frontend/typedoc-sidebar.json";

export default defineConfig({
  lang: "ko-KR",
  title: "Gitshboard 개발 문서",
  description: "API와 함수 명세를 코드에서 생성하는 개발 문서",
  themeConfig: {
    nav: [
      { text: "개발 가이드", link: "/guides/documentation" },
      { text: "API 명세", link: "/api/" },
      { text: "백엔드 함수", link: "/reference/backend/" },
      { text: "프론트엔드 함수", link: "/reference/frontend/" },
    ],
    sidebar: [
      {
        text: "시작하기",
        items: [
          { text: "문서 관리 방법", link: "/guides/documentation" },
          { text: "API 명세", link: "/api/" },
        ],
      },
      { text: "백엔드 함수", items: backendSidebar },
      { text: "프론트엔드 함수", items: frontendSidebar },
    ],
    search: { provider: "local" },
  },
});
