"use client"

import * as React from "react"
import { Label, Pie, PieChart } from "recharts"

import { TransactionIcon } from "@/components/ui/TransactionIcon"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"

export const description = "A donut chart with text"

type ChartConfigLocal = {
    [key: string]: {
        label: string;
    };
}

const chartData = [
    { transactionCategory: "food", amount: 275, fill: "var(--chart-1)" },
    { transactionCategory: "shopping", amount: 200, fill: "var(--chart-2)" },
    { transactionCategory: "entertainment", amount: 287, fill: "var(--chart-3)" },
    { transactionCategory: "transport", amount: 173, fill: "var(--chart-4)" },
    { transactionCategory: "fun", amount: 173, fill: "var(--chart-5)" },
    { transactionCategory: "salary", amount: 173, fill: "var(--chart-6)" },
    { transactionCategory: "electricity", amount: 173, fill: "var(--chart-7)" },
    { transactionCategory: "other", amount: 190, fill: "var(--chart-8)" },
]

const chartConfig: ChartConfigLocal = {
    amount: {
        label: "Amount",
    },
    food: {
        label: "Food & Drinks",
    },
    shopping: {
        label: "Shopping"
    },
    entertainment: {
        label: "Entertainment",
    },
    transport: {
        label: "Transport",
    },
    fun: {
        label: "Fun",
    },
    salary: {
        label: "Salary",
    },
    electricity: {
        label: "Electricity",
    },
    other: {
        label: "Other",
    },
} satisfies ChartConfig

export function ExpenseByCategory() {
    const topExpense = React.useMemo(() => {
        return chartData.reduce((max, item) => {
            return item.amount > max.amount ? item : max;
        });
    }, [])

    return (
        <Card className="flex flex-col">
            <CardHeader className="flex justify-between items-center pb-0">
                <div>
                    <CardTitle>Expense by Category</CardTitle>
                    <CardDescription>Rp7.250.000 spent this month</CardDescription>
                </div>
                {/* <div className="flex items-center justify-center gap-2 text-primary">
                    <span>Filter</span>
                    <ListFilter size={18} />
                </div> */}
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square "
                >
                    <PieChart>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={chartData}
                            dataKey="amount"
                            nameKey="transactionCategory"
                            innerRadius={60}
                            strokeWidth={5}
                        >
                            <Label
                                content={({ viewBox }) => {
                                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                        return (
                                            <text
                                                x={viewBox.cx}
                                                y={viewBox.cy}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                            >
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) - 90}
                                                    className="fill-foreground text-md font-bold"
                                                >
                                                    Top Expense
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) - 60}
                                                    className="fill-muted-foreground text-xl"
                                                >
                                                    {topExpense.amount.toLocaleString()}
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) - 40}
                                                    className="fill-muted-foreground text-xs"
                                                >
                                                    {topExpense.transactionCategory}
                                                </tspan>
                                            </text>
                                        )
                                    }
                                }}
                            />
                        </Pie>
                        <ChartLegend
                            content={<ChartLegendContent nameKey="transactionCategory" />}
                            className="grid grid-cols-2 gap-4 pb-4"
                        />
                    </PieChart>
                </ChartContainer>

                {/* List Expenses */}
                <ul className="flex flex-col gap-4">
                    {chartData.map((item) => {
                        const categoryLabel = chartConfig[item.transactionCategory]?.label ?? item.transactionCategory
                        return (
                            <li key={item.transactionCategory} >
                                <div className="flex gap-2.5 items-center mb-2">
                                    <TransactionIcon style={{ backgroundColor: item.fill }} className="text-white w-8 h-8" category={"electricity"} />
                                    <div className="text-xs flex-1">
                                        <span className="font-bold">{categoryLabel}</span>
                                        <br />
                                        <p className="font-light">
                                            {Math.round((item.amount / topExpense.amount) * 100)}% of total
                                        </p>
                                    </div>
                                    <span className="ms-auto font-light float-end">Rp{item.amount.toLocaleString()}</span>
                                </div>
                                <Progress value={10} />
                            </li>
                        )
                    })}
                </ul>
            </CardContent>
        </Card>
    )
}
