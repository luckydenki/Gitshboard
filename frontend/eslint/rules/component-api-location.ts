import { ASTUtils, ESLintUtils } from "@typescript-eslint/utils";
import { importedBinding } from "../utils/components";

const queryHooks = new Set([
    "useQuery",
    "useInfiniteQuery",
    "useSuspenseQuery",
    "useSuspenseInfiniteQuery",
    "useQueries",
    "useSuspenseQueries",
]);
const networkModules = new Set(["dench-fetch"]);

export default ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        type: "problem",
        schema: [],
        messages: {
            required:
                "컴포넌트의 API 호출 및 query 구성은 app/hooks/api의 커스텀 훅으로 분리하세요.",
        },
    },
    defaultOptions: [],
    /**
     * create: 전역 fetch와 실제 import 출처가 확인된 네트워크/query 호출을 검사한다.
     * @param context 현재 파일의 소스와 스코프·보고 API.
     * @returns 호출 표현식 검사 리스너. import 별칭과 namespace import를 지원한다.
     * @example import { useQuery as query } from '@tanstack/react-query'; query({}); // 오류
     * @see frontend/eslint/test/component-guide.test.ts
     */
    create(context) {
        return {
            CallExpression(node) {
                const callee = node.callee;
                let forbidden = false;
                if (callee.type === "Identifier") {
                    const variable = ASTUtils.findVariable(
                        context.sourceCode.getScope(callee),
                        callee,
                    );
                    forbidden =
                        callee.name === "fetch" && (!variable || variable.defs.length === 0);
                    const binding = importedBinding(context.sourceCode, callee);
                    if (binding?.node.type === "ImportSpecifier") {
                        const name =
                            binding.node.imported.type === "Identifier"
                                ? binding.node.imported.name
                                : binding.node.imported.value;
                        forbidden ||=
                            binding.parent.source.value === "@tanstack/react-query" &&
                            queryHooks.has(name);
                    }
                    forbidden ||= !!binding && networkModules.has(binding.parent.source.value);
                } else if (
                    callee.type === "MemberExpression" &&
                    callee.object.type === "Identifier"
                ) {
                    const object = callee.object;
                    const name =
                        !callee.computed && callee.property.type === "Identifier"
                            ? callee.property.name
                            : callee.property.type === "Literal"
                              ? callee.property.value
                              : null;
                    const variable = ASTUtils.findVariable(
                        context.sourceCode.getScope(object),
                        object,
                    );
                    forbidden =
                        ["window", "globalThis", "self"].includes(object.name) &&
                        (!variable || variable.defs.length === 0) &&
                        name === "fetch";
                    const binding = importedBinding(context.sourceCode, object);
                    if (binding?.node.type === "ImportNamespaceSpecifier") {
                        forbidden ||=
                            binding.parent.source.value === "@tanstack/react-query" &&
                            typeof name === "string" &&
                            queryHooks.has(name);
                    }
                    forbidden ||= !!binding && networkModules.has(binding.parent.source.value);
                }
                if (forbidden) context.report({ node, messageId: "required" });
            },
        };
    },
});
