import { ESLintUtils } from "@typescript-eslint/utils";
import type { TSESTree } from "@typescript-eslint/utils";
import { isComponent, servicesOf } from "../utils/components";

export default ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            required: "대표 컴포넌트는 이름이 있는 export default function으로 작성하세요.",
        },
    },
    defaultOptions: [],
    /**
     * create: 컴포넌트가 있는 파일의 대표 export 형식을 검사한다.
     * @param context 현재 파일의 소스와 보고 API.
     * @returns export 및 파일 종료 검사 리스너.
     * @example export default function Card() { return <div/>; } // 통과
     * @see frontend/eslint/test/component-guide.test.ts
     */
    create(context) {
        const services = servicesOf(context.sourceCode);
        let hasComponent = false;
        let defaultDeclaration: TSESTree.ExportDefaultDeclaration | null = null;
        return {
            FunctionDeclaration(node) {
                if (node.id && /^[A-Z]/.test(node.id.name) && isComponent(node, services))
                    hasComponent = true;
            },
            VariableDeclarator(node) {
                if (
                    node.id.type === "Identifier" &&
                    /^[A-Z]/.test(node.id.name) &&
                    node.init &&
                    isComponent(node.init, services)
                )
                    hasComponent = true;
            },
            ExportDefaultDeclaration(node) {
                defaultDeclaration = node;
                if (isComponent(node.declaration, services)) hasComponent = true;
            },
            "Program:exit"(node) {
                if (!hasComponent) return;
                const target = defaultDeclaration?.declaration;
                if (
                    !target ||
                    target.type !== "FunctionDeclaration" ||
                    !target.id ||
                    !isComponent(target, services)
                ) {
                    context.report({ node: defaultDeclaration ?? node, messageId: "required" });
                }
            },
        };
    },
});
