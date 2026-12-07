import { ESLintUtils } from "@typescript-eslint/utils";
import { isComponent, servicesOf } from "../utils/components";

export default ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            required:
                "부가 컴포넌트는 선언 위치에서 export const 이름 = () => {} 형태로 작성하세요.",
        },
    },
    defaultOptions: [],
    /**
     * create: 일반 함수·상수를 제외하고 부가 컴포넌트의 named export를 검사한다.
     * @param context 현재 파일의 소스와 보고 API.
     * @returns named export 검사 리스너.
     * @example export const Loading = () => <span/>; // 통과
     * @see frontend/eslint/test/component-guide.test.ts
     */
    create(context) {
        const services = servicesOf(context.sourceCode);
        return {
            ExportNamedDeclaration(node) {
                if (node.exportKind === "type") return;
                const declaration = node.declaration;
                if (
                    declaration?.type === "FunctionDeclaration" &&
                    declaration.id &&
                    /^[A-Z]/.test(declaration.id.name) &&
                    isComponent(declaration, services)
                ) {
                    context.report({ node: declaration, messageId: "required" });
                }
                if (declaration?.type === "VariableDeclaration")
                    for (const variable of declaration.declarations) {
                        if (
                            variable.id.type !== "Identifier" ||
                            !/^[A-Z]/.test(variable.id.name) ||
                            !variable.init ||
                            !isComponent(variable.init, services)
                        )
                            continue;
                        if (
                            declaration.kind !== "const" ||
                            variable.init.type !== "ArrowFunctionExpression"
                        ) {
                            context.report({ node: variable, messageId: "required" });
                        }
                    }
                for (const specifier of node.specifiers) {
                    if (specifier.type !== "ExportSpecifier" || specifier.exportKind === "type")
                        continue;
                    const exported =
                        specifier.exported.type === "Identifier"
                            ? specifier.exported.name
                            : specifier.exported.value;
                    if (/^[A-Z]/.test(String(exported)) && isComponent(specifier.local, services)) {
                        context.report({ node: specifier, messageId: "required" });
                    }
                }
            },
        };
    },
});
