import namingConvention from "./rules/naming-convention";
import requireDefaultClass from "./rules/require-default-class";
import inlineNamedExport from "./rules/inline-named-export";
import defaultExportLast from "./rules/default-export-last";
import requireLayerClass from "./rules/require-layer-class";
import graphqlOperationName from "./rules/graphql-operation-name";
import requireGraphqlComment from "./rules/require-graphql-comment";
import requireRouteJsdoc from "./rules/require-route-jsdoc";
import requireCommonErrorResponse from "./rules/require-common-error-response";

// 여러 설정에서 동일한 플러그인 객체를 공유해 중복 등록 충돌을 방지합니다.
export default {
    rules: {
        "naming-convention": namingConvention,
        "require-default-class": requireDefaultClass,
        "inline-named-export": inlineNamedExport,
        "default-export-last": defaultExportLast,
        "require-layer-class": requireLayerClass,
        "graphql-operation-name": graphqlOperationName,
        "require-graphql-comment": requireGraphqlComment,
        "require-route-jsdoc": requireRouteJsdoc,
        "require-common-error-response": requireCommonErrorResponse,
    },
};
