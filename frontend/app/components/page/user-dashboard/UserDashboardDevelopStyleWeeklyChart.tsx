import type { EChartsOption } from "echarts";
import EChartsReactCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { BarChart } from "echarts/charts";
import { GridComponent, TooltipComponent, AriaComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
import { weeklyActivityMock } from "~/mock/home-dashboard/dashboard-develop-style";

echarts.use([BarChart, GridComponent, TooltipComponent, AriaComponent, SVGRenderer]);

type UserDashboardDevelopStyleWeeklyChartProps = {
    points?: { day: string; count: number }[];
};

export default function UserDashboardDevelopStyleWeeklyChart({
    points = weeklyActivityMock,
}: UserDashboardDevelopStyleWeeklyChartProps) {
    const option: EChartsOption = {
        animation: false,
        aria: {
            enabled: true,
            description: "월요일부터 일요일까지의 활동 건수 막대그래프",
        },
        grid: { left: 40, right: 18, top: 36, bottom: 36 },
        tooltip: {
            trigger: "axis",
            axisPointer: { type: "shadow" },
            valueFormatter: (value) => `${value}건`,
        },
        xAxis: {
            type: "category",
            data: points.map(({ day }) => day),
            axisLabel: { interval: 0, color: "#6b7280" },
        },
        yAxis: {
            type: "value",
            name: "활동 (건)",
            min: 0,
            minInterval: 1,
            axisLabel: { color: "#6b7280" },
            splitLine: { lineStyle: { color: "#d1d5db" } },
        },
        series: [
            {
                name: "활동",
                type: "bar",
                data: points.map(({ count }) => count),
                barMaxWidth: 36,
                itemStyle: { color: "#076BFF", borderRadius: [4, 4, 0, 0] },
            },
        ],
    };
    return (
        <EChartsReactCore
            echarts={echarts}
            option={option}
            opts={{ renderer: "svg" }}
            style={{ height: 280, width: "100%" }}
        />
    );
}
