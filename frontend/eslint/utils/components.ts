import ts from "typescript";
import { ASTUtils } from "@typescript-eslint/utils";
import type {
    ParserServicesWithTypeInformation,
    TSESLint,
    TSESTree,
} from "@typescript-eslint/utils";

/**
 * servicesOf: typed lint에 필요한 TypeScript 프로그램과 노드 매핑을 가져온다.
 * @param source ESLint가 제공하는 현재 파일의 SourceCode.
 * @returns 타입 정보가 있는 parser services. 설정이 누락되면 명시적으로 실패한다.
 * @example servicesOf(context.sourceCode).program.getTypeChecker();
 * @see frontend/eslint/test/component-guide.test.ts
 */
export function servicesOf(source: TSESLint.SourceCode): ParserServicesWithTypeInformation {
    const services = source.parserServices;
    if (!services?.program || !services.esTreeNodeToTSNodeMap) {
        throw new Error("컴포넌트 규칙에는 parserOptions.project 설정이 필요합니다.");
    }
    return services as ParserServicesWithTypeInformation;
}

/**
 * unwrap: 타입 단언으로 감싼 표현식의 실제 값을 반환한다.
 * @param node 검사할 AST 노드. 값이 없으면 null.
 * @returns 단언을 제거한 노드 또는 null.
 * @example unwrap(Card as ComponentType); // Card를 나타내는 노드
 * @see frontend/eslint/test/component-guide.test.ts
 */
export function unwrap(node: TSESTree.Node | null): TSESTree.Node | null {
    if (
        node &&
        [
            "TSAsExpression",
            "TSSatisfiesExpression",
            "TSNonNullExpression",
            "TSTypeAssertion",
        ].includes(node.type)
    ) {
        return unwrap((node as TSESTree.TSAsExpression).expression);
    }
    return node;
}

/**
 * isComponent: 호출 가능한 값의 반환 타입이 JSX 요소 또는 null 렌더링인지 확인한다.
 * @param node 함수 선언, 변수 초기값 또는 import 식별자.
 * @param services 현재 프로젝트의 TypeScript 프로그램과 AST 매핑.
 * @returns any·unknown·일반 스칼라 반환 함수를 제외한 컴포넌트이면 true.
 * @example isComponent(CardIdentifier, services); // JSX 반환 함수는 true, 숫자 반환 함수는 false
 * @see frontend/eslint/test/component-guide.test.ts
 */
export function isComponent(
    node: TSESTree.Node,
    services: ParserServicesWithTypeInformation,
): boolean {
    const checker = services.program.getTypeChecker();
    const type = checker.getTypeAtLocation(services.esTreeNodeToTSNodeMap.get(node));
    if (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never)) return false;
    const signatures = checker.getSignaturesOfType(type, ts.SignatureKind.Call);
    return signatures.some((signature) => {
        const declaration = signature.getDeclaration();
        // ReactNode를 반환하는 상태 래퍼도 실제 JSX 반환 분기가 있으면 컴포넌트다.
        if (declaration && returnsJsx(declaration)) return true;
        const returned = checker.getReturnTypeOfSignature(signature);
        // 명시적인 ReactNode 계약은 children 래퍼 및 React의 exotic 컴포넌트도 포함한다.
        if (
            returned.aliasSymbol?.name === "ReactNode" &&
            returned.aliasSymbol.declarations?.some((item) =>
                /\/@types\/react\//.test(item.getSourceFile().fileName.replaceAll("\\", "/")),
            )
        )
            return true;
        const parts = returned.isUnion() ? returned.types : [returned];
        let hasRenderValue = false;
        const valid = parts.every((part) => {
            if (part.flags & ts.TypeFlags.Null) {
                hasRenderValue = true;
                return true;
            }
            if (part.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.BooleanLiteral)) return true;
            if (checker.isArrayType(part) || checker.isTupleType(part)) {
                const item = checker.getIndexTypeOfType(part, ts.IndexKind.Number);
                if (
                    item &&
                    ["type", "props", "key"].every((key) => checker.getPropertyOfType(item, key))
                ) {
                    hasRenderValue = true;
                    return true;
                }
            }
            const properties = new Set(
                checker.getPropertiesOfType(part).map((property) => property.name),
            );
            const element = ["type", "props", "key"].every((key) => properties.has(key));
            if (element) hasRenderValue = true;
            return element;
        });
        return valid && hasRenderValue;
    });
}

/**
 * returnsJsx: 함수 자신의 반환 표현식에 JSX가 있는지 검사한다.
 * @param declaration 검사할 TypeScript 함수 선언 또는 시그니처.
 * @returns 중첩 콜백의 JSX는 제외하고 직접 반환하는 JSX가 있으면 true.
 * @example returnsJsx(queryStateDeclaration); // JSX와 children을 분기 반환하면 true
 * @see frontend/eslint/test/component-guide.test.ts
 */
function returnsJsx(declaration: ts.SignatureDeclaration): boolean {
    if (!ts.isFunctionLike(declaration) || !("body" in declaration) || !declaration.body)
        return false;
    /**
     * containsJsx: 중첩 함수를 제외한 반환 표현식의 JSX를 찾는다.
     * @param node 현재 검사하는 표현식.
     * @returns JSX 또는 JSX fragment가 발견되면 true.
     * @example containsJsx(conditionalExpression); // 조건부 JSX 반환도 탐지
     * @see frontend/eslint/test/component-guide.test.ts
     */
    const containsJsx = (node: ts.Node): boolean => {
        if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node))
            return true;
        if (ts.isFunctionLike(node)) return false;
        return ts.forEachChild(node, containsJsx) ?? false;
    };
    /**
     * visit: 현재 함수의 return만 순회한다.
     * @param node 현재 함수 본문 또는 하위 문장.
     * @returns JSX 반환 문장을 찾으면 true.
     * @example visit(functionBody); // 내부 함수의 return은 검사하지 않음
     * @see frontend/eslint/test/component-guide.test.ts
     */
    const visit = (node: ts.Node): boolean => {
        if (ts.isFunctionLike(node)) return false;
        if (ts.isReturnStatement(node)) return !!node.expression && containsJsx(node.expression);
        return ts.forEachChild(node, visit) ?? false;
    };
    return ts.isBlock(declaration.body) ? visit(declaration.body) : containsJsx(declaration.body);
}

/**
 * importedBinding: 식별자가 참조하는 실제 import 선언을 스코프에서 찾는다.
 * @param source 현재 파일의 SourceCode.
 * @param node 참조 위치의 식별자.
 * @returns import 정의. 로컬 변수나 선언되지 않은 이름이면 undefined.
 * @example importedBinding(source, CardIdentifier); // import한 Card의 정의
 * @see frontend/eslint/test/component-guide.test.ts
 */
export function importedBinding(source: TSESLint.SourceCode, node: TSESTree.Identifier) {
    const binding = ASTUtils.findVariable(source.getScope(node), node)?.defs.find(
        (definition) => definition.type === "ImportBinding",
    );
    if (binding?.parent.type === "ImportDeclaration")
        return { node: binding.node, parent: binding.parent };
    return undefined;
}

/**
 * groupObjects: named export된 그룹 후보의 초기값을 모은다.
 * @param program 현재 파일의 Program.
 * @returns 중복을 제거한 export 변수의 초기값. 별도로 작성한 export도 추적한다.
 * @example groupObjects(program); // export const SampleGroup = {}의 ObjectExpression
 * @see frontend/eslint/test/component-guide.test.ts
 */
export function groupObjects(program: TSESTree.Program): TSESTree.Node[] {
    const variables = new Map<string, TSESTree.Node>();
    const exported = new Set<string>();
    for (const statement of program.body) {
        const declaration =
            statement.type === "ExportNamedDeclaration" ? statement.declaration : statement;
        if (declaration?.type === "VariableDeclaration")
            for (const variable of declaration.declarations) {
                if (variable.id.type !== "Identifier" || !variable.init) continue;
                variables.set(variable.id.name, variable.init);
                if (statement.type === "ExportNamedDeclaration") exported.add(variable.id.name);
            }
        if (statement.type === "ExportNamedDeclaration" && !statement.source)
            for (const specifier of statement.specifiers) {
                if (specifier.type === "ExportSpecifier") exported.add(specifier.local.name);
            }
    }
    return [...exported].flatMap((name) => (variables.has(name) ? [variables.get(name)!] : []));
}

/**
 * groupLeaves: 중첩 그룹 객체에서 말단 값만 순회한다.
 * @param root 그룹 객체 또는 타입 단언 표현식.
 * @returns 중첩 객체를 제외한 프로퍼티 값 목록. 잘못된 객체 구조는 별도 규칙에서 검사한다.
 * @example groupLeaves(root); // { Profile: { Card } }에서 Card 노드 반환
 * @see frontend/eslint/test/component-guide.test.ts
 */
export function groupLeaves(root: TSESTree.Node): TSESTree.Node[] {
    const node = unwrap(root);
    if (node?.type !== "ObjectExpression") return [];
    return node.properties.flatMap((property) => {
        if (property.type !== "Property") return [];
        const value = unwrap(property.value)!;
        return value.type === "ObjectExpression" ? groupLeaves(value) : [value];
    });
}
