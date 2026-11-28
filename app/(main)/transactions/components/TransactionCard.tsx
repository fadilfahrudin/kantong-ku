import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item'
import { TransactionIcon } from '@/components/ui/TransactionIcon'

const TransactionCard = () => {
    return (
        <Item variant="outline">
            <ItemMedia>
                <TransactionIcon category='electricity' />
            </ItemMedia>
            <ItemContent>
                <ItemTitle>Indomaret Grociers</ItemTitle>
                <ItemDescription>Cash . Food & Drink . 12:45</ItemDescription>
            </ItemContent>
            <ItemContent>
                <ItemTitle className='font-bold'>Rp. 500.000</ItemTitle>
                <ItemDescription className='text-destructive bg-destructive/10 font-semibold text-center rounded-2xl'>Expense</ItemDescription>
            </ItemContent>
        </Item>
    )
}

export default TransactionCard