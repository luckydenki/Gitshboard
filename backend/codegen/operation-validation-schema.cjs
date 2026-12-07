const upstream = require("graphql-codegen-typescript-validation-schema");
const ts = require("typescript");

/**
 * plugin: 프로젝트의 PascalCase 오퍼레이션에 대한 응답 스키마만 생성합니다.
 * @param schema Codegen이 읽은 GitHub GraphQL 스키마.
 * @param documents 검증된 query·mutation 문서. 오퍼레이션명은 PascalCase입니다.
 * @param config 원본 플러그인 설정. 이름 변환을 포함하여 그대로 전달합니다.
 * @returns 원본 플러그인의 enum·보조 정의·응답 스키마. 입력 객체 함수는 제외합니다.
 * @example plugin(schema, documents, { typesPrefix: "GithubGQL" })
 * @see src/test/graphql-codegen-plugin.test.ts
 */
exports.plugin = async (schema, documents, config) => {
    const result = await upstream.plugin(schema, documents, {
        ...config,
        schema: "zodv4",
        withOperationType: true,
        withObjectType: false,
        validationSchemaExportType: "function",
    });
    let operationCount = 0;
    for (const document of documents) {
        for (const definition of document.document?.definitions ?? []) {
            if (definition.kind !== "OperationDefinition" || !definition.name) continue;
            const root = {
                query: schema.getQueryType(),
                mutation: schema.getMutationType(),
                subscription: schema.getSubscriptionType(),
            }[definition.operation];
            if (root) operationCount += 1;
        }
    }
    const source = ts.createSourceFile(
        "generated.ts",
        result.content,
        ts.ScriptTarget.Latest,
        true,
    );
    // 원본 0.19.0은 입력 객체 함수 뒤에 오퍼레이션별 응답 함수를 순서대로 추가합니다.
    // 이름을 다시 조립하지 않아 약어·접두사·접미사의 원본 변환을 그대로 유지합니다.
    const functions = source.statements.filter(ts.isFunctionDeclaration);
    if (functions.length < operationCount) {
        throw new Error("GraphQL response schema generation did not produce every operation.");
    }
    const responses = new Set(operationCount === 0 ? [] : functions.slice(-operationCount));
    return {
        ...result,
        content: source.statements
            .filter((statement) => !ts.isFunctionDeclaration(statement) || responses.has(statement))
            .map((statement) => statement.getFullText(source))
            .join("\n"),
    };
};
