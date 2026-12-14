import type { EChartsOption } from "echarts";
import EChartsReactCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { BarChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
import { formatCommitNumber } from "~/utils/page/repo-commit-status";

echarts.use([BarChart, GridComponent, TooltipComponent, SVGRenderer]);

type RepoCommitStatusTimeChartProps = { buckets: { startHour: number; count: number }[] };

/** 최근 완료된 90일의 4시간대별 커밋 수를 보여줍니다. */
export default function RepoCommitStatusTimeChart({ buckets }: RepoCommitStatusTimeChartProps) {
    const option: EChartsOption = {
        animation: false,
        grid: { left: 38, right: 12, top: 18, bottom: 30 },
        xAxis: {
            type: "category",
            data: buckets.map(({ startHour }) => `${String(startHour).padStart(2, "0")}시`),
        },
        yAxis: { type: "value", min: 0, minInterval: 1 },
        tooltip: {
            trigger: "axis",
            valueFormatter: (value) => `${formatCommitNumber(Number(value))}개`,
        },
        series: [
            {
                type: "bar",
                data: buckets.map(({ count }) => count),
                itemStyle: { color: "#9ca3af", borderRadius: [6, 6, 0, 0] },
                barMaxWidth: 38,
            },
        ],
    };
    return (
        <EChartsReactCore
            echarts={echarts}
            option={option}
            opts={{ renderer: "svg" }}
            className="h-52 w-full min-w-0"
        />
    );
}
