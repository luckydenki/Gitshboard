import type { ZodOpenApiPathsObject } from "zod-openapi";
import { repoParamsSchema } from "../../schema/zod/repo";
import { errorContent, optionalSession } from "../common";
import {
    GetApiReposHealthResponse,
    GetApiReposOwnerRepoReadmesResponse,
} from "../../schema/zod/repo";

//구조를 분석하면, key값을 api 경로로 두고, 그 아래에 method 를 key값으로 둔 객체를 생성하는 듯
export const repoPaths = {
    "/api/repos/{owner}/{repo}/readmes": {
        get: {
            operationId: "getRepoReadmes",
            tags: ["Repositories"],
            summary: "저장소 README 파일 목록 조회",
            description:
                "기본 브랜치의 트리에서 README 파일 경로와 blob SHA를 조회합니다. Markdown 본문은 반환하지 않습니다. 쿼리나 요청 본문은 없습니다. 로그인은 선택이며 방문자 토큰이 없으면 서버의 공개 조회 토큰을 사용합니다. 원본: backend/src/controllers/repo.controllers.ts의 readmes, backend/src/services/repo.services.ts의 getReadmeTree. 응답 타입: backend/src/types/controllers/repo.ts의 GetRepoReadmesData. GitHub REST: GET /repos/{owner}/{repo}, GET /repos/{owner}/{repo}/git/trees/{tree_sha}.",
            security: optionalSession,
            requestParams: { path: repoParamsSchema },
            responses: {
                "200": {
                    description: "기본 브랜치와 README 목록. Cache-Control: private, no-store.",
                    headers: {
                        "Cache-Control": {
                            schema: { type: "string" },
                            example: "private, no-store",
                        },
                    },
                    content: {
                        "application/json": {
                            schema: GetApiReposOwnerRepoReadmesResponse,
                            examples: {
                                readmes: {
                                    summary: "README가 있는 저장소 (설명용)",
                                    value: {
                                        success: true,
                                        status: 200,
                                        data: {
                                            defaultBranch: "main",
                                            documents: [
                                                {
                                                    path: "README.md",
                                                    sha: "0123456789abcdef0123456789abcdef01234567",
                                                },
                                            ],
                                        },
                                    },
                                },
                                empty: {
                                    summary: "빈 저장소",
                                    value: {
                                        success: true,
                                        status: 200,
                                        data: { defaultBranch: null, documents: [] },
                                    },
                                },
                            },
                        },
                    },
                },
                "400": {
                    description:
                        "저장소 소유자 또는 이름이 올바르지 않습니다. owner는 1~39자의 영문·숫자·하이픈(양 끝 하이픈 및 연속 하이픈 불가), repo는 1~100자의 영문·숫자·밑줄·점·하이픈이며 단독 . 또는 ..는 불가합니다.",
                    content: errorContent,
                },
                "401": { description: "GitHub 인증이 필요합니다.", content: errorContent },
                "403": {
                    description: "GitHub 접근 권한 또는 호출 제한으로 조회하지 못했습니다.",
                    content: errorContent,
                },
                "404": { description: "저장소를 찾을 수 없습니다.", content: errorContent },
                "429": {
                    description: "GitHub 호출 제한으로 조회하지 못했습니다.",
                    content: errorContent,
                },
                "500": {
                    description: "사용자 인증 처리 또는 예기치 않은 컨트롤러 오류.",
                    content: errorContent,
                },
                "503": {
                    description: "GitHub 조회 실패 또는 부분 트리(truncated) 응답.",
                    content: errorContent,
                },
            },
        },
    },
    "/api/repos/health": {
        get: {
            operationId: "getRepoHealth",
            tags: ["Repositories"],
            summary: "저장소 라우트 상태 확인",
            description:
                "인증 없이 호출합니다. GitHub나 DB 상태를 검사하지 않고 고정 메시지를 반환합니다. 원본: backend/src/controllers/repo.controllers.ts의 health.",
            security: [],
            responses: {
                "200": {
                    description:
                        "저장소 라우트가 응답합니다. 공통 응답 래퍼 없이 message를 반환합니다.",
                    content: {
                        "application/json": {
                            schema: GetApiReposHealthResponse,
                            example: { message: "Repo route is working!" },
                        },
                    },
                },
            },
        },
    },
} satisfies ZodOpenApiPathsObject;
