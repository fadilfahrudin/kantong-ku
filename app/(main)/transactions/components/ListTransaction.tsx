import TransactionCard from "./TransactionCard"

const ListTransaction = () => {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between">
                <span className="text-sm text-gray-900">TODAY</span>
                <span className="text-sm text-gray-500">08 SEP 2026</span>
            </div>
            <TransactionCard />
            <TransactionCard />
            <TransactionCard />
        </div>
    )
}

export default ListTransaction