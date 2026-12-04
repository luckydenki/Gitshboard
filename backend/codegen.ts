import type { CodegenConfig } from "@graphql-codegen/cli";
import type { ValidationSchemaPluginConfig } from "graphql-codegen-typescript-validation-schema";

export default {
    schema: "./github.schema.graphql",
    documents: "src/client/queries/github/**/*.{query,mutation}.ts",
    generates: {
        "src/types/github/graphql/operations.generated.ts": {
            plugins: ["typescript", "typescript-operations"],
            config: {
                onlyOperationTypes: true,
                useTypeImports: true,
                typesPrefix: "GithubGQL",
                scalars: { DateTime: "string", URI: "string" },
            },
        },
        "src/schema/zod/github/operations.generated.ts": {
            plugins: [
                {
                    "./codegen/operation-validation-schema.cjs": {
                        schema: "zodv4",
                        withOperationType: true,
                        importFrom: "../../../types/github/graphql/operations.generated",
                        useTypeImports: true,
                        typesPrefix: "GithubGQL",
                        scalars: { DateTime: "string", URI: "string" },
                        // GitHub SDL의 JSON 표현에 맞춥니다. 날짜·URI의 추가 형식 제약은 두지 않습니다.
                        scalarSchemas: {
                            Base64String: "z.string()",
                            BigInt: "z.string()",
                            CustomPropertyValue: "z.union([z.string(), z.array(z.string())])",
                            Date: "z.string()",
                            DateTime: "z.string()",
                            GitObjectID: "z.string()",
                            GitRefname: "z.string()",
                            GitSSHRemote: "z.string()",
                            GitTimestamp: "z.string()",
                            HTML: "z.string()",
                            PreciseDateTime: "z.string()",
                            URI: "z.string()",
                            X509Certificate: "z.string()",
                        },
                    } satisfies ValidationSchemaPluginConfig,
                },
            ],
        },
    },
    hooks: {
        afterAllFileWrite: ["prettier --write"],
    },
} satisfies CodegenConfig;
