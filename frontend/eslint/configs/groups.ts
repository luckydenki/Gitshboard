import { defineConfig } from "eslint/config";
import type { Rules } from "../eslint.type";

const rules: Rules = {
    "project/group-export": "error",
    "project/group-structure": "error",
    "project/group-component-values": "error",
};

export default defineConfig({
    files: ["app/components/page/**/group/**/*.{ts,tsx}"],
    rules,
});
