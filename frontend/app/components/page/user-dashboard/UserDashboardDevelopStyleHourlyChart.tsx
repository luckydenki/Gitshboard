import type { EChartsOption } from "echarts";
import EChartsReactCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent, AriaComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
import { hourlyActivityMock } from "~/mock/home-dashboard/dashboard-develop-style";

echarts.use([LineChart, GridComponent, TooltipComponent, AriaComponent, SVGRenderer]);

type UserDashboardDevelopStyleHourlyChartProps = {
    points?: { hour: number; count: number }[];
};

export default function UserDashboardDevelopStyleHourlyChart({
    points = hourlyActivityMock,
}: UserDashboardDevelopStyleHourlyChartProps) {
    const option: EChartsOption = {
        animation: false,
        aria: {
            enabled: true,
            description: "0시부터 23시까지의 시간대별 활동 건수 선 그래프",
        },
        grid: { left: 40, right: 18, top: 36, bottom: 36 },
        tooltip: { trigger: "axis", valueFormatter: (value) => `${value}건` },
        xAxis: {
            type: "category",
            boundaryGap: false,
            data: points.map(({ hour }) => `${hour}시`),
            axisLabel: {
                color: "#6b7280",
                hideOverlap: true,
                showMinLabel: true,
                showMaxLabel: true,
            },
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
                type: "line",
                data: points.map(({ count }) => count),
                itemStyle: { color: "#076BFF" },
                symbolSize: 6,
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
