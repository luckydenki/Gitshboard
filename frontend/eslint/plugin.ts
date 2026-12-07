import componentDefaultExport from "./rules/component-default-export";
import componentNamedExport from "./rules/component-named-export";
import componentApiLocation from "./rules/component-api-location";
import componentProps from "./rules/component-props";
import groupExport from "./rules/group-export";
import groupStructure from "./rules/group-structure";
import groupComponentValues from "./rules/group-component-values";

export default {
    rules: {
        "component-default-export": componentDefaultExport,
        "component-named-export": componentNamedExport,
        "component-api-location": componentApiLocation,
        "component-props": componentProps,
        "group-export": groupExport,
        "group-structure": groupStructure,
        "group-component-values": groupComponentValues,
    },
};
