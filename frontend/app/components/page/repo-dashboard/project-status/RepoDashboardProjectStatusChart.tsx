import EChartsReactCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { PieChart, LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent, LegendComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import { LabelLayout, LegacyGridContainLabel } from "echarts/features";
import type { EChartsOption } from "echarts";
import type { CSSProperties } from "react";

echarts.use([
    LegacyGridContainLabel,
    PieChart,
    LineChart,
    GridComponent,
    TooltipComponent,
    LegendComponent,
    CanvasRenderer,
    LabelLayout,
]);

type RepoDashboardProjectStatusChartProps = {
    option: EChartsOption;
    className?: string;
    style?: CSSProperties;
};

export default function RepoDashboardProjectStatusChart({
    option,
    className,
    style,
}: RepoDashboardProjectStatusChartProps) {
    return (
        <EChartsReactCore
            echarts={echarts}
            option={option}
            className={className}
            style={style ?? { height: 256, width: "100%" }}
        />
    );
}
