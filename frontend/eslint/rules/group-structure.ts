import { ESLintUtils } from "@typescript-eslint/utils";
import type { TSESTree } from "@typescript-eslint/utils";
import { groupObjects, importedBinding, unwrap } from "../utils/components";

export default ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        type: "problem",
        schema: [],
        messages: {
            required:
                "그룹은 중첩 객체와 import한 컴포넌트 참조만으로 구성하세요. 선언·호출·spread는 허용하지 않습니다.",
        },
    },
    defaultOptions: [],
    /**
     * create: 그룹의 모든 깊이에서 객체와 import 식별자 외의 구성을 보고한다.
     * @param context 현재 파일의 소스와 보고 API.
     * @returns Program 검사 리스너.
     * @example export const SampleGroup = { Profile: { Card } }; // Card가 import이면 통과
     * @see frontend/eslint/test/component-guide.test.ts
     */
    create(context) {
        /**
         * check: 객체 프로퍼티를 재귀적으로 검사하며 로컬 컴포넌트 선언도 거부한다.
         * @param value 검사할 그룹 루트 또는 중첩 프로퍼티 값.
         * @returns 잘못된 값마다 오류를 보고한다.
         * @example check(groupObject); // { Card: createCard() }는 오류
         * @see frontend/eslint/test/component-guide.test.ts
         */
        const check = (value: TSESTree.Node) => {
            const node = unwrap(value)!;
            if (node.type === "ObjectExpression") {
                for (const property of node.properties) {
                    if (
                        property.type !== "Property" ||
                        property.method ||
                        property.kind !== "init" ||
                        property.computed
                    ) {
                        context.report({ node: property, messageId: "required" });
                    } else check(property.value);
                }
            } else if (node.type !== "Identifier" || !importedBinding(context.sourceCode, node)) {
                context.report({ node, messageId: "required" });
            }
        };
        return {
            Program(node) {
                for (const root of groupObjects(node)) {
                    if (unwrap(root)?.type !== "ObjectExpression")
                        context.report({ node: root, messageId: "required" });
                    else check(root);
                }
            },
        };
    },
});
