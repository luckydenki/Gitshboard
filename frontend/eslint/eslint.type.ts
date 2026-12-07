import type { Linter } from "eslint";
import type project from "./plugin";

export type ProjectESLintRules = `project/${keyof typeof project.rules}`;
export type Rules = Partial<Record<ProjectESLintRules, Linter.RuleEntry>>;
