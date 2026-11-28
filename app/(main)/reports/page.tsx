import { Button } from '@/components/ui/button'
import { DatePickerInput } from '@/components/ui/DatePicker'
import { SlidersHorizontal } from 'lucide-react'
import React from 'react'
import FinancialSummaryCard from './components/FinancialSummaryCard'
import { ExpenseByCategory } from './components/ExpenseByCategory'

const Reports = () => {
    return (
        <div className='flex flex-col gap-6 min-h-screen relative'>
            {/* header */}
            <section className='flex justify-between items-center gap-6'>
                <div className="flex flex-col">
                    <h1 className='font-semibold text-2xl'>Reports & Analytics</h1>
                    <p className='text-accent-foreground/50'>
                        Understand your spending habits and financial
                        health.
                    </p>
                </div>
                <Button
                    variant="outline"
                    size="icon-lg"
                >
                    <SlidersHorizontal />
                </Button>
            </section>

            {/* Filter */}
            <section>
                <DatePickerInput />
            </section>

            {/* Income & Expense Section Card */}
            <section className='flex flex-col gap-4'>
                <FinancialSummaryCard transactionType='income' />
                <FinancialSummaryCard transactionType='expense' />
            </section>

            {/* Expense by category */}

            <section>
                <ExpenseByCategory />
            </section>
        </div>
    )
}

export default Reports