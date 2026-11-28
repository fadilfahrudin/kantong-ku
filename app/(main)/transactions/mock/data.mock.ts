import { DetailedTransaction } from "@/types/transaction.type";

export const LIST_MOCK_TRANSACTIONS: DetailedTransaction[] = [
    {
        amount: 500000,
        createdAt: "2023-10-01T00:00:00.000Z",
        id: 1,
        remarks: "Monthly electricity bill",
        title: "Monthly Electricity Bill",
        transactionCategory: "electricity",
        transactionDate: "2023-10-01T00:00:00.000Z",
        transactionType: "expense",
        walletId: 1
    },
    {
        amount: 300000,
        createdAt: "2023-10-02T00:00:00.000Z",
        id: 2,
        remarks: "Monthly internet subscription",
        title: "Internet Subscription",
        transactionCategory: "internet",
        transactionDate: "2023-10-02T00:00:00.000Z",
        transactionType: "expense",
        walletId: 1
    },
    {
        amount: 10000000,
        createdAt: "2023-10-03T00:00:00.000Z",
        id: 3,
        remarks: "October salary",
        source: "Company payroll",
        title: "Salary for October",
        transactionCategory: "salary",
        transactionDate: "2023-10-03T00:00:00.000Z",
        transactionType: "income",
        walletId: 1
    },
    {
        amount: 150000,
        createdAt: "2023-10-04T00:00:00.000Z",
        id: 4,
        remarks: "Lunch and dinner",
        title: "Daily Meals",
        transactionCategory: "food",
        transactionDate: "2023-10-04T00:00:00.000Z",
        transactionType: "expense",
        walletId: 1
    },
    {
        amount: 75000,
        createdAt: "2023-10-05T00:00:00.000Z",
        id: 5,
        remarks: "Bus and train fares",
        title: "Public Transportation",
        transactionCategory: "transportation",
        transactionDate: "2023-10-05T00:00:00.000Z",
        transactionType: "expense",
        walletId: 1
    },
    {
        amount: 450000,
        createdAt: "2023-10-06T00:00:00.000Z",
        id: 6,
        remarks: "Monthly cinema and streaming subscriptions",
        title: "Entertainment",
        transactionCategory: "entertainment",
        transactionDate: "2023-10-06T00:00:00.000Z",
        transactionType: "expense",
        walletId: 2
    },
    {
        amount: 1250000,
        createdAt: "2023-10-07T00:00:00.000Z",
        id: 7,
        remarks: "Monthly groceries",
        title: "Shopping",
        transactionCategory: "shopping",
        transactionDate: "2023-10-07T00:00:00.000Z",
        transactionType: "expense",
        walletId: 2
    },
    {
        amount: 200000,
        createdAt: "2023-10-08T00:00:00.000Z",
        id: 8,
        remarks: "Interest payment",
        source: "Mutual fund",
        title: "Investment Dividend",
        transactionCategory: "investment",
        transactionDate: "2023-10-08T00:00:00.000Z",
        transactionType: "income",
        walletId: 2
    },
    {
        amount: 100000,
        createdAt: "2023-10-09T00:00:00.000Z",
        id: 9,
        remarks: "Weekend activities",
        title: "Weekend Fun",
        transactionCategory: "fun",
        transactionDate: "2023-10-09T00:00:00.000Z",
        transactionType: "expense",
        walletId: 2
    },
    {
        amount: 500000,
        createdAt: "2023-10-10T00:00:00.000Z",
        id: 10,
        remarks: "Freelance project payment",
        source: "Freelance client",
        title: "Freelance Income",
        transactionCategory: "others",
        transactionDate: "2023-10-10T00:00:00.000Z",
        transactionType: "income",
        walletId: 2
    }
]