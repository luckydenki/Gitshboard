import type { Rule } from "eslint";

/**
 * hasGraphqlComment: 문자열 또는 gql 태그 바로 앞의 GraphQL 블록 주석을 확인합니다.
 * @param context ESLint 토큰 조회 API.
 * @param node 문자열 AST 노드.
 * @returns 주석이 정확한 위치에 있으면 true.
 * @example gql /* GraphQL *\/ `query GetUser { user { id } }`
 * @see backend/eslint/test/api-conventions.test.ts
 */
export function hasGraphqlComment(context: Rule.RuleContext, node: Rule.Node): boolean {
    const anchors = node.parent?.type === "TaggedTemplateExpression" ? [node, node.parent] : [node];
    return anchors.some((anchor) => {
        const token = context.sourceCode.getTokenBefore(anchor, { includeComments: true });
        return token?.type === "Block" && token.value.trim() === "GraphQL";
    });
}

/**
 * graphqlStrings: GraphQL 문서인 문자열·템플릿만 검사 함수로 전달합니다.
 * @param context ESLint 컨텍스트.
 * @param inspect 문자열 노드, 문서 내용, 보간 포함 여부를 받는 검사 함수.
 * @returns 문자열과 템플릿 AST 리스너.
 * @example query GetUser { user { id } }는 검사하고 일반 문자열은 제외합니다.
 * @see backend/eslint/test/api-conventions.test.ts
 */
export function graphqlStrings(
    context: Rule.RuleContext,
    inspect: (node: Rule.Node, text: string, dynamic: boolean) => void,
): Rule.RuleListener {
    /** 문자열의 선행 GraphQL 주석을 제외하고 문서 시작 구문을 판별합니다. */
    const visit = (node: Rule.Node, text: string, dynamic: boolean) => {
        const start = text.replace(/^(?:\s|#[^\r\n]*(?:\r?\n|$))*/, "");
        const marked = hasGraphqlComment(context, node);
        if (marked || /^(?:query|mutation|subscription|fragment)\b|^\{/.test(start)) {
            inspect(node, text, dynamic);
        }
    };
    return {
        TemplateLiteral(node) {
            visit(
                node,
                node.quasis.map((part) => part.value.cooked ?? part.value.raw).join(""),
                node.expressions.length > 0,
            );
        },
        Literal(node) {
            if (typeof node.value === "string") visit(node, node.value, false);
        },
    };
}
