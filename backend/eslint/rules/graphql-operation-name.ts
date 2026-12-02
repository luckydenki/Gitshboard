import type { Rule } from "eslint";
import { Kind, parse } from "graphql";
import { graphqlStrings } from "../utils/graphql-strings";

const rule: Rule.RuleModule = {
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            name: "GraphQL {{operation}} 이름 `{{name}}`이 올바르지 않습니다. {{expected}} 형식의 PascalCase 이름으로 수정하세요.",
            invalid: "GraphQL 문법을 확인하세요: {{reason}}",
            dynamic:
                "보간된 GraphQL 문자열은 전체 오퍼레이션을 검사할 수 없습니다. 정적인 문서와 GraphQL 변수를 사용하세요.",
        },
    },
    /** create: GraphQL AST로 이름을 검사합니다. @param context 오류 보고 API. @returns 문자열 리스너. @see backend/eslint/test/api-conventions.test.ts */
    create(context) {
        return graphqlStrings(context, (node, text, dynamic) => {
            if (dynamic) {
                context.report({ node, messageId: "dynamic" });
                return;
            }
            let document;
            try {
                document = parse(text);
            } catch (error) {
                context.report({
                    node,
                    messageId: "invalid",
                    data: { reason: error instanceof Error ? error.message : String(error) },
                });
                return;
            }
            for (const definition of document.definitions) {
                if (definition.kind !== Kind.OPERATION_DEFINITION) continue;
                const name = definition.name?.value ?? "(익명)";
                const prefix =
                    definition.operation === "query"
                        ? "Get"
                        : definition.operation === "mutation"
                          ? "(?:Create|Update|Delete|Close)"
                          : "";
                const pattern = new RegExp(`^${prefix}[A-Z][A-Za-z0-9]*$`);
                if (!pattern.test(name))
                    context.report({
                        node,
                        messageId: "name",
                        data: {
                            operation: definition.operation,
                            name,
                            expected:
                                definition.operation === "query"
                                    ? "Get…"
                                    : definition.operation === "mutation"
                                      ? "Create… / Update… / Delete… / Close…"
                                      : "PascalCase",
                        },
                    });
            }
        });
    },
};
export default rule;
