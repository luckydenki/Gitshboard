import type { Rule } from "eslint";
import type { Node } from "estree";
const rule: Rule.RuleModule = {
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            required:
                "API 라우트 등록문 바로 위에 /** 설명 */ 형식의 JSDoc 주석을 추가하세요. 태그 형식은 검사하지 않습니다.",
        },
    },
    /** create: Express Router의 HTTP 등록문 앞 JSDoc을 검사합니다. @param context AST·주석 API. @returns AST 리스너. @see backend/eslint/test/api-conventions.test.ts */
    create(context) {
        const factories = new Set<object>();
        const expressNames = new Set<object>();
        const routers = new Set<object>();
        /** binding: 이름이 아닌 스코프의 실제 바인딩을 반환해 동명 지역변수의 오탐을 막습니다. */
        const binding = (name: string, node: Node) => {
            let scope = context.sourceCode.getScope(node);
            while (scope) {
                const variable = scope.set.get(name);
                if (variable) return variable;
                if (!scope.upper) return undefined;
                scope = scope.upper;
            }
            return undefined;
        };
        const reported = new WeakSet<object>();
        const methods = new Set([
            "get",
            "post",
            "put",
            "patch",
            "delete",
            "head",
            "options",
            "all",
        ]);
        return {
            ImportDeclaration(node) {
                if (node.source.value !== "express") return;
                for (const specifier of node.specifiers) {
                    const variable = binding(specifier.local.name, specifier);
                    if (!variable) continue;
                    if (
                        specifier.type === "ImportSpecifier" &&
                        (specifier.imported.type === "Identifier"
                            ? specifier.imported.name
                            : specifier.imported.value) === "Router"
                    )
                        factories.add(variable);
                    else if (specifier.type !== "ImportSpecifier") expressNames.add(variable);
                }
            },
            VariableDeclarator(node) {
                if (node.id.type !== "Identifier" || node.init?.type !== "CallExpression") return;
                const callee = node.init.callee;
                const variable = binding(node.id.name, node);
                if (!variable) return;
                const factory =
                    callee.type === "Identifier" ? binding(callee.name, callee) : undefined;
                const express =
                    callee.type === "MemberExpression" && callee.object.type === "Identifier"
                        ? binding(callee.object.name, callee.object)
                        : undefined;
                if (
                    (factory && factories.has(factory)) ||
                    (callee.type === "MemberExpression" &&
                        callee.object.type === "Identifier" &&
                        express &&
                        expressNames.has(express) &&
                        callee.property.type === "Identifier" &&
                        callee.property.name === "Router")
                )
                    routers.add(variable);
            },
            CallExpression(node) {
                if (node.callee.type !== "MemberExpression") return;
                const property = node.callee.property;
                const method =
                    property.type === "Identifier" && !node.callee.computed
                        ? property.name
                        : property.type === "Literal"
                          ? String(property.value)
                          : "";
                if (!methods.has(method)) return;
                let root = node.callee.object;
                while (root.type === "CallExpression" && root.callee.type === "MemberExpression")
                    root = root.callee.object;
                if (root.type !== "Identifier") return;
                const variable = binding(root.name, root);
                if (!variable || !routers.has(variable)) return;
                let statement: Rule.Node = node;
                while (statement.parent && statement.type !== "ExpressionStatement")
                    statement = statement.parent;
                if (reported.has(statement)) return;
                reported.add(statement);
                const comment = context.sourceCode.getTokenBefore(statement, {
                    includeComments: true,
                });
                if (
                    comment?.type !== "Block" ||
                    !context.sourceCode.getText(comment).startsWith("/**")
                ) {
                    context.report({ node: statement, messageId: "required" });
                }
            },
        };
    },
};
export default rule;
