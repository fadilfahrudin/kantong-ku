import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TransactionType } from '@/types/transaction.type'
import { cn } from 'cn'
import { ArrowDown, ArrowUp, TrendingUp } from 'lucide-react'
import React from 'react'

interface Props {
    transactionType: TransactionType
}

const FinancialSummaryCard: React.FC<Props> = ({
    transactionType
}) => {
    // Hook Comparison
    // const { lastAmount, currentAmount } = useComparison('income')
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className={cn(
                            "w-10 h-10 flex justify-center items-center rounded-lg",
                            transactionType === 'income' ? "bg-primary/20" : "bg-destructive/20"
                        )}>
                            {transactionType === 'income' ?
                                <ArrowDown color='var(--primary)' size={20} /> :
                                <ArrowUp color='var(--destructive)' size={20} />
                            }
                        </div>
                        <CardTitle>{transactionType === 'income' ? "TOTAL INCOME" : "TOTAL EXPENSE"}</CardTitle>
                    </div>
                    <Badge variant={transactionType === 'expense' ? 'destructive' : 'default'}>
                        <TrendingUp size={20} />
                        <span>+12.5%</span>
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <span className="text-4xl font-bold">Rp10.500.000</span>
                <CardDescription>vs. last month (Rp9.333.000)</CardDescription>
            </CardContent>
        </Card>
    )
}

export default FinancialSummaryCard