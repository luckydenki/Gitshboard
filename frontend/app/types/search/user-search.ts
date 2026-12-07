import { z } from "zod";

/** GET /api/search/users의 응답에 포함된 계정 스키마입니다. */
export const userSearchItemSchema = z.object({
    id: z.string(), // GitHub GraphQL 노드 ID
    login: z.string(), // 계정 로그인명
    name: z.string().nullable(), // 공개 이름
    avatar_url: z.string(), // 아바타 URL
    html_url: z.string(), // 웹 프로필 URL
    type: z.enum(["User", "Organization"]), // 계정 유형
    bio: z.string().nullable(), // 사용자 자기소개 또는 조직 소개
    location: z.string().nullable(), // 공개 지역
    updated_at: z.string(), // 계정 정보의 최근 업데이트 시각
});

/** GET /api/search/users의 응답 데이터 스키마입니다. */
export const userSearchDataSchema = z.object({
    total_count: z.number(), // 전체 검색 결과 수
    items: z.array(userSearchItemSchema), // 요청 페이지의 계정 목록
    page_info: z.object({
        has_next_page: z.boolean(), // 다음 페이지가 있는지 여부
        end_cursor: z.string().nullable(), // 다음 요청의 after에 전달할 커서
    }),
});

/** GET /api/search/users의 응답에 포함된 계정입니다. */
export type UserSearchItem = z.infer<typeof userSearchItemSchema>;

/** GET /api/search/users의 응답 데이터입니다. */
export type UserSearchData = z.infer<typeof userSearchDataSchema>;
