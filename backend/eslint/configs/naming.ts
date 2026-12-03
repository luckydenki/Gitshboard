import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import type { NamingConventionFormat, NamingConventionSelector, Rules } from "../eslint.type";
import projectPlugin from "../plugin";

const NamingRuleFactory = (
    selector: NamingConventionSelector,
    format: Array<NamingConventionFormat> | null,
    options: {
        prefix?: Array<string>;
        suffix?: Array<string>;
    },
) => {
    const prefix = options.prefix;
    const suffix = options.suffix;
    const rules: Rules = {
        "project/naming-convention": ["error", { selector, format, prefix, suffix }],
    };
    return rules;
};

export default defineConfig([
    {
        files: [
            "src/controllers/**/*.controllers.ts",
            "src/services/**/*.services.ts",
            "src/client/**/*.client.ts",
            "src/mappers/**/*.mappers.ts",
            "src/processors/**/*.processors.ts",
            "src/utils/routes/**/*.ts",
        ],
        languageOptions: { parser: tseslint.parser },
        //어떤 언어 및 문법으로 읽을 지 지정하는 설정
        //ex) const count: number = 1;
        //기본 eslint 파서는 js 기준으로 동작해서 :number 같은 typescript 타입 문법을 모른다.
        //typescript-eslint 가 그걸 잘 제공해줌
        plugins: { project: projectPlugin },
    },
    {
        files: ["src/controllers/**/*.controllers.ts"],
        rules: NamingRuleFactory("class", ["PascalCase"], { suffix: ["Controllers"] }),
    },
    {
        files: ["src/services/**/*.services.ts"],
        rules: NamingRuleFactory("class", ["PascalCase"], { suffix: ["Services"] }),
    },
    {
        files: ["src/client/**/*.client.ts"],
        rules: NamingRuleFactory("class", ["PascalCase"], {
            suffix: ["Client"],
        }),
    },
    {
        files: ["src/mappers/**/*.mappers.ts"],
        rules: NamingRuleFactory("class", ["PascalCase"], {
            suffix: ["Mappers"],
        }),
    },
    {
        files: ["src/processors/**/*.processors.ts"],
        rules: NamingRuleFactory("class", ["PascalCase"], { suffix: ["Processors"] }),
    },
    {
        files: ["src/utils/routes/**/*.ts"],
        rules: NamingRuleFactory("class", ["PascalCase"], {
            suffix: ["Utils"],
        }),
    },
]);
