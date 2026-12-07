import { ESLintUtils } from "@typescript-eslint/utils";
import {
    groupLeaves,
    groupObjects,
    importedBinding,
    isComponent,
    servicesOf,
} from "../utils/components";

export default ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        type: "problem",
        schema: [],
        messages: {
            required: "그룹의 말단 값에는 타입이나 유틸 함수 대신 import한 컴포넌트를 넣으세요.",
        },
    },
    defaultOptions: [],
    /**
     * create: import 선언 종류와 TypeScript 반환 타입으로 그룹 말단 값을 검사한다.
     * @param context 현재 파일의 typed source와 보고 API.
     * @returns 중첩 그룹을 순회하는 Program 리스너.
     * @example { Card } // JSX 반환 import는 통과, 숫자 반환 FakeComponent는 오류
     * @see frontend/eslint/test/component-guide.test.ts
     */
    create(context) {
        const services = servicesOf(context.sourceCode);
        return {
            Program(node) {
                for (const root of groupObjects(node))
                    for (const leaf of groupLeaves(root)) {
                        if (leaf.type !== "Identifier") continue;
                        const binding = importedBinding(context.sourceCode, leaf);
                        const typeOnly =
                            binding?.parent.importKind === "type" ||
                            (binding?.node.type === "ImportSpecifier" &&
                                binding.node.importKind === "type");
                        if (!binding || typeOnly || !isComponent(leaf, services))
                            context.report({ node: leaf, messageId: "required" });
                    }
            },
        };
    },
});
