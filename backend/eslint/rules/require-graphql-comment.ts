import type { Rule } from "eslint";
import { graphqlStrings, hasGraphqlComment } from "../utils/graphql-strings";

const rule: Rule.RuleModule = {
    meta: {
        type: "suggestion",
        schema: [],
        messages: { required: "GraphQL 문자열 바로 앞에 /* GraphQL */ 주석을 추가하세요." },
    },
    /** create: GraphQL 문자열의 직전 표시 주석을 검사합니다. @param context 토큰 조회·보고 API. @returns 문자열 리스너. @see backend/eslint/test/api-conventions.test.ts */
    create(context) {
        return graphqlStrings(context, (node) => {
            if (!hasGraphqlComment(context, node)) {
                context.report({ node, messageId: "required" });
            }
        });
    },
};
export default rule;
