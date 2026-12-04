import type { Rule } from "eslint";

const rule: Rule.RuleModule = {
    meta: {
        type: "suggestion",
        schema: [
            {
                type: "object",
                properties: { mode: { enum: ["single", "none"] } },
                additionalProperties: false,
            },
        ],
        messages: {
            single: "이 레이어는 파일당 클래스가 정확히 하나 필요합니다. 현재 {{count}}개입니다. 클래스 선언과 클래스 표현식을 모두 확인하세요.",
            none: "공통 Utils는 클래스 대신 모듈 함수로 작성하세요. 예: export function parseValue() {}.",
        },
    },
    /**
     * create: 중첩 클래스를 포함하여 클래스 선언과 표현식의 수를 검사합니다.
     * @param context ESLint 오류 보고 API. options[0].mode는 single(기본값) 또는 none입니다.
     * @returns 클래스 방문 및 파일 종료 검사 리스너.
     * @example class Sample {} // single에서 허용. export function run() {} // none에서 허용
     * @example class Sample {} class Other {} // single에서 오류
     * @see backend/eslint/test/layer-structure.test.ts
     */
    create(context) {
        const mode =
            (context.options[0] as { mode?: "single" | "none" } | undefined)?.mode ?? "single";
        let count = 0;
        return {
            ":matches(ClassDeclaration, ClassExpression)"(node: Rule.Node) {
                count += 1;
                if (mode === "none") context.report({ node, messageId: "none" });
            },
            "Program:exit"(node) {
                if (mode === "single" && count !== 1) {
                    context.report({ node, messageId: "single", data: { count } });
                }
            },
        };
    },
};

export default rule;
