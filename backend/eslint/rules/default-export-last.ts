import type { Rule } from "eslint";

const rule: Rule.RuleModule = {
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            last: "default export는 파일의 마지막 구문으로 작성하세요. 뒤에 있는 선언과 실행문을 default export 앞으로 옮기세요.",
        },
    },
    /**
     * create: default export 뒤에 다른 구문이 있는지 검사합니다. 주석과 공백은 허용합니다.
     * @param context ESLint 소스 및 오류 보고 API.
     * @returns 파일 단위 export 위치 검사 리스너.
     * @example const value = 1; export default value; // 허용
     * @example export default 1; const value = 2; // 오류
     * @see backend/eslint/test/layer-structure.test.ts
     */
    create(context) {
        return {
            Program(node) {
                for (const statement of node.body.slice(0, -1)) {
                    if (
                        statement.type === "ExportDefaultDeclaration" ||
                        (statement.type === "ExportNamedDeclaration" &&
                            statement.specifiers.some((specifier) =>
                                specifier.exported.type === "Identifier"
                                    ? specifier.exported.name === "default"
                                    : specifier.exported.value === "default",
                            ))
                    ) {
                        context.report({ node: statement, messageId: "last" });
                    }
                }
            },
        };
    },
};

export default rule;
