import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createDocument } from "zod-openapi";
import { commonComponents } from "./common";
import { userPaths } from "./paths/users";
import { repoPaths } from "./paths/repos";

const document = createDocument({
    openapi: "3.1.0",
    info: {
        title: "Gitshboard API",
        version: "0.1.0",
        description:
            "저장소 상태 확인, README 목록, 사용자 공개 조직 조회 API의 문서화 예시입니다. 응답 예시는 설명용 데이터입니다.",
    },
    servers: [{ url: "http://localhost:3000", description: "로컬 개발 백엔드" }],
    tags: [
        { name: "Repositories", description: "저장소 API" },
        { name: "Users", description: "사용자 API" },
    ],
    components: commonComponents,
    paths: { ...userPaths, ...repoPaths },
});

const outputDirectory = path.resolve(__dirname, "../../../docs/generated");
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(path.join(outputDirectory, "openapi.json"), JSON.stringify(document, null, 2) + "\n");
console.log("Generated docs/generated/openapi.json");
