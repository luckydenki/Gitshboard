import { ASTUtils, ESLintUtils } from "@typescript-eslint/utils";
import type { TSESTree } from "@typescript-eslint/utils";
import { isComponent, servicesOf } from "../utils/components";

export default ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            required: "컴포넌트의 명시적 props 타입은 같은 파일에 선언한 {{name}}을 사용하세요.",
        },
    },
    defaultOptions: [],
    /**
     * create: 컴포넌트 첫 매개변수의 명시적 타입 이름과 선언 위치를 검사한다.
     * @param context 현재 파일의 소스와 보고 API.
     * @returns 함수 선언·표현식·화살표 함수 검사 리스너.
     * @example interface CardProps {} export default function Card(p: CardProps) { return <div/>; }
     * @see frontend/eslint/test/component-guide.test.ts
     */
    create(context) {
        const services = servicesOf(context.sourceCode);
        /**
         * check: 명시적 props 타입이 없는 함수와 일반 유틸 함수는 검사하지 않는다.
         * @param node 현재 방문한 함수.
         * @returns 위반 시 오류를 보고한다.
         * @example check(functionNode); // 외부에서 import한 CardProps는 오류
         * @see frontend/eslint/test/component-guide.test.ts
         */
        const check = (
            node:
                | TSESTree.FunctionDeclaration
                | TSESTree.FunctionExpression
                | TSESTree.ArrowFunctionExpression,
        ) => {
            const parent = node.parent;
            const named =
                node.type === "FunctionDeclaration"
                    ? node.id?.name
                    : parent.type === "VariableDeclarator" && parent.id.type === "Identifier"
                      ? parent.id.name
                      : undefined;
            if (parent.type !== "ExportDefaultDeclaration" && (!named || !/^[A-Z]/.test(named)))
                return;
            if (!named) return;
            const expected = `${named}Props`;
            if (!isComponent(node, services)) return;
            const first = node.params[0];
            const parameter = first?.type === "AssignmentPattern" ? first.left : first;
            const annotation =
                parameter && "typeAnnotation" in parameter
                    ? parameter.typeAnnotation?.typeAnnotation
                    : null;
            if (!annotation) return;
            if (
                annotation.type === "TSTypeReference" &&
                annotation.typeName.type === "Identifier" &&
                annotation.typeName.name === expected
            ) {
                const variable = ASTUtils.findVariable(
                    context.sourceCode.getScope(parameter!),
                    annotation.typeName,
                );
                if (
                    variable?.defs.some(
                        (definition) =>
                            definition.type === "Type" &&
                            ["TSInterfaceDeclaration", "TSTypeAliasDeclaration"].includes(
                                definition.node.type,
                            ),
                    )
                )
                    return;
            }
            context.report({ node: annotation, messageId: "required", data: { name: expected } });
        };
        return {
            FunctionDeclaration: check,
            FunctionExpression: check,
            ArrowFunctionExpression: check,
        };
    },
});
