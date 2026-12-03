import type { Rule } from "eslint";
import type { TSESTree } from "@typescript-eslint/utils";

const rule: Rule.RuleModule = {
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            required:
                "Controller·Service는 이 파일에 정의한 클래스 또는 그 인스턴스를 default export하세요. 예: export default class RepoControllers {} 또는 export default new RepoControllers().",
        },
    },
    /**
     * create: 파일 내 선언과 default export 대상의 관계를 검사합니다.
     * @param context ESLint의 소스 코드와 오류 보고 API.
     * @returns 파일 단위 AST 검사 리스너.
     * @example class Controller {} export default new Controller(); // 허용
     * @example export default {}; // 오류
     * @see backend/eslint/test/require-default-class.test.ts
     */
    create(context) {
        return {
            Program(node) {
                const program = node as unknown as TSESTree.Program;
                const bindings = new Map<string, TSESTree.Node>();
                let target: TSESTree.Node | null = null;

                for (const statement of program.body) {
                    const declaration =
                        statement.type === "ExportNamedDeclaration"
                            ? statement.declaration
                            : statement;
                    if (declaration?.type === "ClassDeclaration" && declaration.id) {
                        bindings.set(declaration.id.name, declaration);
                    } else if (
                        declaration?.type === "VariableDeclaration" &&
                        declaration.kind === "const"
                    ) {
                        for (const variable of declaration.declarations) {
                            if (variable.id.type === "Identifier" && variable.init) {
                                bindings.set(variable.id.name, variable.init);
                            }
                        }
                    }

                    if (statement.type === "ExportDefaultDeclaration") {
                        target = statement.declaration;
                    } else if (
                        statement.type === "ExportNamedDeclaration" &&
                        !statement.source &&
                        statement.exportKind !== "type"
                    ) {
                        for (const specifier of statement.specifiers) {
                            const name =
                                specifier.exported.type === "Identifier"
                                    ? specifier.exported.name
                                    : specifier.exported.value;
                            if (name === "default" && specifier.exportKind !== "type") {
                                target = specifier.local;
                            }
                        }
                    }
                }

                /**
                 * resolve: 로컬 참조를 따라 클래스와 해당 인스턴스를 구분합니다.
                 * @param value 검사 대상 표현식 또는 선언.
                 * @param seen 순환 참조를 방지하는 이미 방문한 식별자 집합.
                 * @returns 클래스면 class, 인스턴스면 instance, 그 외에는 null.
                 */
                const resolve = (
                    value: TSESTree.Node | null,
                    seen = new Set<string>(),
                ): "class" | "instance" | null => {
                    if (!value) return null;
                    if (value.type === "ClassDeclaration" || value.type === "ClassExpression")
                        return "class";
                    if (value.type === "Identifier") {
                        if (seen.has(value.name)) return null;
                        seen.add(value.name);
                        return resolve(bindings.get(value.name) ?? null, seen);
                    }
                    if (value.type === "NewExpression") {
                        return resolve(value.callee, seen) === "class" ? "instance" : null;
                    }
                    return null;
                };

                if (!resolve(target)) {
                    context.report({ node, messageId: "required" });
                }
            },
        };
    },
};

export default rule;
