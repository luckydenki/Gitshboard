import path from "node:path";
import { ESLintUtils } from "@typescript-eslint/utils";

export default ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        type: "suggestion",
        schema: [],
        messages: {
            required:
                "페이지 그룹은 group/{{name}}.tsx에서 const {{name}}Group을 named export하세요.",
        },
    },
    defaultOptions: [],
    /**
     * create: 페이지 또는 화면별 그룹 파일명과 named export의 const 선언을 대조한다.
     * @param context 현재 파일 경로와 보고 API.
     * @returns Program 검사 리스너.
     * @example page/user-dashboard/group/UserDashboard.tsx의 UserDashboardGroup // 통과
     * @example page/user-dashboard/group/UserDashboardActivity.tsx의 UserDashboardActivityGroup // 통과
     * @example page/user-dashboard/group/OtherActivity.tsx의 OtherActivityGroup // 오류
     * @see frontend/eslint/test/component-guide.test.ts
     */
    create(context) {
        return {
            Program(node) {
                const filename = context.filename.replaceAll("\\", "/");
                const match = filename.match(/\/components\/page\/([^/]+)\/group\/([^/]+)\.tsx$/);
                const pageName = (match?.[1] ?? path.basename(filename, ".tsx"))
                    .split("-")
                    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                    .join("");
                const fileName = match?.[2] ?? pageName;
                const suffix = fileName.slice(pageName.length);
                const validName =
                    fileName === pageName ||
                    (fileName.startsWith(pageName) && /^[A-Z][A-Za-z0-9]*$/.test(suffix));
                const name = validName ? fileName : pageName;
                const variables = new Set<string>();
                const exports = new Map<string, string>();
                let hasDefault = false;
                for (const statement of node.body) {
                    const declaration =
                        statement.type === "ExportNamedDeclaration"
                            ? statement.declaration
                            : statement;
                    if (declaration?.type === "VariableDeclaration" && declaration.kind === "const")
                        for (const variable of declaration.declarations) {
                            if (variable.id.type === "Identifier" && variable.init) {
                                variables.add(variable.id.name);
                                if (statement.type === "ExportNamedDeclaration")
                                    exports.set(variable.id.name, variable.id.name);
                            }
                        }
                    if (statement.type === "ExportDefaultDeclaration") hasDefault = true;
                    if (
                        statement.type === "ExportNamedDeclaration" &&
                        !statement.source &&
                        statement.exportKind !== "type"
                    )
                        for (const specifier of statement.specifiers) {
                            if (
                                specifier.type !== "ExportSpecifier" ||
                                specifier.exportKind === "type"
                            )
                                continue;
                            const exported =
                                specifier.exported.type === "Identifier"
                                    ? specifier.exported.name
                                    : specifier.exported.value;
                            if (exported === "default") hasDefault = true;
                            exports.set(exported, specifier.local.name);
                        }
                }
                const local = exports.get(name + "Group");
                if (!match || !validName || hasDefault || !local || !variables.has(local)) {
                    context.report({ node, messageId: "required", data: { name } });
                }
            },
        };
    },
});
