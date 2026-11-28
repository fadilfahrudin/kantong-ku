"use client"
import { Button } from "@/components/ui/button";
import DatePickerWithRange from "@/components/ui/DatePickerWithRange";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Download, Search } from "lucide-react";
import ListTransaction from "./components/ListTransaction";

export default function Transactions() {
    return (
        <div className='flex flex-col gap-6 min-h-screen relative'>
            {/* header */}
            <section className='flex justify-between items-center gap-6'>
                <div className="flex flex-col">
                    <h1 className='font-semibold text-2xl'>Transactions</h1>
                    <p className='text-accent-foreground/50'>
                        Track every movement of your money with detailed
                        categorization.
                    </p>
                </div>
                <Button
                    variant="outline"
                    size="icon-lg"
                >
                    <Download />
                </Button>
            </section>

            {/* Filter & Search */}
            <section className="flex flex-col gap-4 sticky top-18 z-10 bg-white rounded-2xl">
                {/* Search */}
                <InputGroup>
                    <InputGroupInput placeholder="Search..." />
                    <InputGroupAddon>
                        <Search />
                    </InputGroupAddon>
                </InputGroup>

                {/* Filter */}
                <div className="flex items-center gap-8 relative overflow-x-scroll scrollbar-thumb-primary/60 pb-3">
                    <div className="sticky left-0 z-20">
                        <DatePickerWithRange />
                    </div>
                    <ToggleGroup className="bg-primary-foreground rounded-2xl p-1 shrink-0" variant="default" onValueChange={(value) => console.log(value)} defaultValue={["all"]}>
                        <ToggleGroupItem value="all" aria-label="Toggle all">
                            All
                        </ToggleGroupItem>
                        <ToggleGroupItem value="income" aria-label="Toggle missed">
                            Income
                        </ToggleGroupItem>
                        <ToggleGroupItem value="expense" aria-label="Toggle missed">
                            Expense
                        </ToggleGroupItem>
                    </ToggleGroup>
                </div>
            </section>

            {/* List of Transactions */}
            <section className="flex flex-col gap-4">
                <ListTransaction />
                <ListTransaction />
                <ListTransaction />
            </section>
        </div>
    )
}