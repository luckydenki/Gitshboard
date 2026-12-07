import type { Rule } from "eslint";
import ts from "typescript";
import type { TSESTree } from "@typescript-eslint/utils";
import type { Node } from "estree";

const rule: Rule.RuleModule = {
    meta: {
        type: "problem",
        schema: [],
        messages: {
            invalid:
                "JSON 에러 응답이 CommonErrorResponse 계약을 만족하지 않습니다. type·title은 문자열, status는 ErrorStatus여야 합니다. any·unknown 대신 CommonErrorResponse 타입 또는 satisfies CommonErrorResponse로 응답을 작성하세요.",
        },
    },
    /**
     * create: Express JSON 에러 응답의 타입을 공통 계약과 비교합니다.
     * @param context TypeScript parserServices와 오류 보고 API.
     * @returns HTTP 상태 설정 및 JSON 전송 리스너. send/SVG는 제외합니다.
     * @example res.status(400).json(body satisfies CommonErrorResponse)
     * @see backend/eslint/test/common-error-response.test.ts
     */
    create(context) {
        const services = context.sourceCode.parserServices as unknown as {
            program?: ts.Program;
            esTreeNodeToTSNodeMap?: ReadonlyMap<TSESTree.Node, ts.Node>;
        };
        const program = services.program;
        const map = services.esTreeNodeToTSNodeMap;
        if (!program || !map)
            throw new Error(
                "require-common-error-response에는 TypeScript project 설정이 필요합니다.",
            );
        const checker = program.getTypeChecker();
        const contractFile = program
            .getSourceFiles()
            .find((file) =>
                file.fileName.replaceAll("\\", "/").endsWith("/src/types/middlewares/common.ts"),
            );
        const contractDeclaration = contractFile?.statements.find(
            (statement): statement is ts.InterfaceDeclaration =>
                ts.isInterfaceDeclaration(statement) &&
                statement.name.text === "CommonErrorResponse",
        );
        if (!contractDeclaration)
            throw new Error(
                "src/types/middlewares/common.ts의 CommonErrorResponse 타입을 찾지 못했습니다.",
            );
        const contract = checker.getTypeAtLocation(contractDeclaration.name);

        /** typeOf: ESTree 노드에 대응하는 TypeScript 타입을 반환합니다. */
        const typeOf = (node: Node) =>
            checker.getTypeAtLocation(map.get(node as unknown as TSESTree.Node)!);
        /** mayBeError: 숫자 리터럴·유니온에서 에러 상태 가능성을 검사하며 동적 값은 보수적으로 검사합니다. */
        const mayBeError = (type: ts.Type): boolean =>
            type.isUnion()
                ? type.types.some(mayBeError)
                : type.isNumberLiteral()
                  ? type.value >= 400
                  : true;
        /** memberName: 점 표기 및 문자열 대괄호 표기의 메서드 이름을 읽습니다. */
        const memberName = (node: Node) =>
            node.type === "MemberExpression"
                ? !node.computed && node.property.type === "Identifier"
                    ? node.property.name
                    : node.property.type === "Literal"
                      ? String(node.property.value)
                      : ""
                : "";
        /** isExpressResponse: json 멤버의 선언 출처로 fetch Response와 일반 객체를 제외합니다. */
        const isExpressResponse = (node: Node) =>
            typeOf(node)
                .getProperty("json")
                ?.declarations?.some((declaration) =>
                    declaration
                        .getSourceFile()
                        .fileName.replaceAll("\\", "/")
                        .includes("/express-serve-static-core/"),
                ) ?? false;
        /** hasErrorStatus: 체인 또는 같은 블록의 선행 상태 설정만 확인해 분기 간 상태 누수를 막습니다. */
        const hasErrorStatus = (node: Node): boolean => {
            if (node.type === "CallExpression" && node.callee.type === "MemberExpression") {
                if (memberName(node.callee) === "status" && node.arguments[0])
                    return mayBeError(typeOf(node.arguments[0]));
                return hasErrorStatus(node.callee.object);
            }
            const original = map.get(node as unknown as TSESTree.Node)!;
            const symbol = checker.getSymbolAtLocation(original);
            if (!symbol) return false;
            let statement = original;
            while (statement.parent && !ts.isStatement(statement)) statement = statement.parent;
            const parent = statement.parent;
            if (!parent || (!ts.isBlock(parent) && !ts.isSourceFile(parent))) return false;
            const index = parent.statements.indexOf(statement as ts.Statement);
            for (let i = index - 1; i >= 0; i--) {
                const previous = parent.statements[i];
                if (ts.isVariableStatement(previous) || ts.isEmptyStatement(previous)) continue;
                if (!ts.isExpressionStatement(previous)) break;
                let expression = previous.expression;
                while (
                    ts.isCallExpression(expression) &&
                    ts.isPropertyAccessExpression(expression.expression)
                ) {
                    const method = expression.expression;
                    if (method.name.text === "status" && expression.arguments[0]) {
                        let receiver = method.expression;
                        while (
                            ts.isCallExpression(receiver) &&
                            ts.isPropertyAccessExpression(receiver.expression)
                        )
                            receiver = receiver.expression.expression;
                        if (checker.getSymbolAtLocation(receiver) === symbol) {
                            return mayBeError(checker.getTypeAtLocation(expression.arguments[0]));
                        }
                    }
                    expression = method.expression;
                }
            }
            return false;
        };
        return {
            CallExpression(node) {
                if (
                    node.callee.type !== "MemberExpression" ||
                    !isExpressResponse(node.callee.object)
                )
                    return;
                const method = memberName(node.callee);
                if (method !== "json") return;
                const payload = node.arguments[0];
                const payloadNode = payload && map.get(payload as unknown as TSESTree.Node);
                const payloadType = payloadNode && checker.getTypeAtLocation(payloadNode);
                const status = payloadType?.getProperty("status");
                const statusDeclaration = status?.valueDeclaration;
                const statusType =
                    status && payloadNode && checker.getTypeOfSymbolAtLocation(status, payloadNode);
                const statusValueType =
                    statusDeclaration && ts.isPropertyAssignment(statusDeclaration)
                        ? checker.getTypeAtLocation(statusDeclaration.initializer)
                        : statusType;
                if (
                    !hasErrorStatus(node.callee.object) &&
                    !(statusValueType && mayBeError(statusValueType))
                )
                    return;
                const unsafe = (type: ts.Type) =>
                    Boolean(type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown));
                const unsafeFields =
                    payloadType &&
                    payloadNode &&
                    contract.getProperties().some((property) => {
                        const actual = payloadType.getProperty(property.name);
                        return (
                            actual && unsafe(checker.getTypeOfSymbolAtLocation(actual, payloadNode))
                        );
                    });
                // Express의 json(any)에는 문맥 타입이 없습니다. 직접 전달한 객체는
                // 필드 초기화 식의 타입을 비교해 status: 400이 number로 넓어지는 오탐을 막습니다.
                const inlineCompatible =
                    payloadType &&
                    payloadNode &&
                    ts.isObjectLiteralExpression(payloadNode) &&
                    contract.getProperties().every((property) => {
                        const actual = payloadType.getProperty(property.name);
                        if (!actual) return Boolean(property.flags & ts.SymbolFlags.Optional);
                        const declaration = actual.valueDeclaration;
                        const actualType =
                            declaration &&
                            ts.isPropertyAssignment(declaration) &&
                            declaration.parent === payloadNode
                                ? checker.getTypeAtLocation(declaration.initializer)
                                : checker.getTypeOfSymbolAtLocation(actual, payloadNode);
                        return (
                            !unsafe(actualType) &&
                            checker.isTypeAssignableTo(
                                actualType,
                                checker.getTypeOfSymbolAtLocation(property, contractDeclaration),
                            )
                        );
                    });
                if (
                    !payloadType ||
                    unsafe(payloadType) ||
                    unsafeFields ||
                    (!checker.isTypeAssignableTo(payloadType, contract) && !inlineCompatible)
                ) {
                    context.report({ node: payload ?? node, messageId: "invalid" });
                }
            },
        };
    },
};
export default rule;
