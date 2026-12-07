import type { Rule } from "eslint";

const rule: Rule.RuleModule = {
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            inline: "로컬 선언은 선언문에 export를 붙여 내보내세요. 예: export const value = 1;. 클래스 인스턴스는 export default instance;로 내보내세요.",
        },
    },
    /**
     * create: 로컬 선언을 나중에 export하는 구문을 검사합니다. 다른 모듈의 재수출은 제외합니다.
     * @param context ESLint 소스 및 오류 보고 API.
     * @returns named export 검사 리스너.
     * @example export const value = 1; // 허용. const value = 1; export { value }; // 오류
     * @see backend/eslint/test/layer-structure.test.ts
     */
    create(context) {
        return {
            ExportNamedDeclaration(node) {
                if (!node.source && !node.declaration && node.specifiers.length > 0) {
                    context.report({ node, messageId: "inline" });
                }
            },
        };
    },
};

export default rule;
