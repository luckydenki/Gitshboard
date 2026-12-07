import plugin from "@typescript-eslint/eslint-plugin";
import type { ESLint } from "eslint";

const baseRule = plugin.rules["naming-convention"];

// 원본 검사·옵션 스키마를 유지하고 프로젝트에서 표시할 메시지만 교체합니다.
const namingConvention = {
    ...baseRule,
    meta: {
        ...baseRule.meta,
        messages: {
            ...baseRule.meta.messages,
            doesNotMatchFormat:
                "이름 `{{name}}`이 명명 규칙을 위반했습니다. 허용 형식: {{formats}}. 해당 형식으로 수정하세요.",
            doesNotMatchFormatTrimmed:
                "이름 `{{name}}`에서 접두사·접미사 등을 제외한 `{{processedName}}`의 형식이 올바르지 않습니다. 허용 형식: {{formats}}. 나머지 이름을 해당 형식으로 수정하세요.",
            missingAffix:
                "이름 `{{name}}`에 필수 접두사·접미사가 없습니다. 위치: {{position}} (prefix: 접두사, suffix: 접미사). 허용 값: {{affixes}}. 해당 값을 이름의 지정된 위치에 붙이도록 수정하세요.",
            missingUnderscore:
                "이름 `{{name}}`의 {{position}} 위치에 밑줄(_) {{count}}개가 필요합니다. leading은 이름 앞, trailing은 이름 뒤입니다. 밑줄 개수를 수정하세요.",
            unexpectedUnderscore:
                "이름 `{{name}}`의 {{position}} 위치에는 밑줄(_)을 사용할 수 없습니다. leading은 이름 앞, trailing은 이름 뒤입니다. 해당 밑줄을 제거하도록 수정하세요.",
            satisfyCustom:
                "이름 `{{name}}`이 사용자 지정 정규식 조건을 위반했습니다. 정규식: {{regex}}, 조건: {{regexMatch}} (match: 일치, not match: 불일치). 조건에 맞게 이름을 수정하세요.",
        },
    },
};

// typescript-eslint의 공개 RuleContext 타입에는 ESLint 10에서 제거된 API가 남아 있습니다.
// 실제 ESLint 10 실행은 테스트로 검증하고, 외부 패키지와의 경계에서만 타입을 맞춥니다.
export default namingConvention as unknown as NonNullable<ESLint.Plugin["rules"]>[string];
