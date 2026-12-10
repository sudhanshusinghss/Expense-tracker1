import React, { useEffect, useMemo, useState } from 'react'
import moment from 'moment'
import styled from 'styled-components'
import { useGlobalContext } from '../../context/globalContext'
import { InnerLayout } from '../../styles/Layouts'
import { plus, rupee } from '../../utils/Icons'
import IncomeItem from '../IncomeItem/IncomeItem'

function Transactions({ setActive }) {
    const { incomes, expenses, getIncomes, getExpenses, deleteIncome, deleteExpense } = useGlobalContext()
    const [selectedMonth, setSelectedMonth] = useState('')
    const [typeFilter, setTypeFilter] = useState('all')

    useEffect(() => {
        getIncomes()
        getExpenses()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const allTransactions = useMemo(() => {
        const combined = [
            ...incomes.map((item) => ({ ...item, type: item.type || 'income' })),
            ...expenses.map((item) => ({ ...item, type: item.type || 'expense' })),
        ]
        return combined.sort((a, b) => new Date(b.date) - new Date(a.date))
    }, [incomes, expenses])

    const availableMonths = useMemo(() => {
        const months = new Set()
        allTransactions.forEach((item) => {
            if (item.date) {
                months.add(moment(item.date).format('YYYY-MM'))
            }
        })
        return Array.from(months).sort((a, b) => b.localeCompare(a))
    }, [allTransactions])

    const monthFiltered = useMemo(() => {
        if (!selectedMonth) return allTransactions
        return allTransactions.filter(
            (item) => item.date && moment(item.date).format('YYYY-MM') === selectedMonth
        )
    }, [allTransactions, selectedMonth])

    const filteredTransactions = useMemo(() => {
        if (typeFilter === 'all') return monthFiltered
        return monthFiltered.filter((item) => item.type === typeFilter)
    }, [monthFiltered, typeFilter])

    const filteredIncomeTotal = useMemo(
        () => monthFiltered.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
        [monthFiltered]
    )

    const filteredExpenseTotal = useMemo(
        () => monthFiltered.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
        [monthFiltered]
    )

    return (
        <TransactionsStyled>
            <InnerLayout>
                <div className="header-row">
                    <h1>View Transactions</h1>
                    <div className="action-buttons">
                        <button
                            type="button"
                            className="add-btn income-btn"
                            onClick={() => setActive && setActive(3)}
                        >
                            {plus} Add Income
                        </button>
                        <button
                            type="button"
                            className="add-btn expense-btn"
                            onClick={() => setActive && setActive(4)}
                        >
                            {plus} Add Expense
                        </button>
                    </div>
                </div>
                <div className="filters-row">
                    <div className="filters">
                        <div className="type-tabs">
                            <button
                                type="button"
                                className={typeFilter === 'all' ? 'active' : ''}
                                onClick={() => setTypeFilter('all')}
                            >
                                All
                            </button>
                            <button
                                type="button"
                                className={typeFilter === 'income' ? 'active' : ''}
                                onClick={() => setTypeFilter('income')}
                            >
                                Incomes
                            </button>
                            <button
                                type="button"
                                className={typeFilter === 'expense' ? 'active' : ''}
                                onClick={() => setTypeFilter('expense')}
                            >
                                Expenses
                            </button>
                        </div>
                        <div className="month-filter">
                            <select
                                aria-label="Filter by month"
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                            >
                                <option value="">All Months</option>
                                {availableMonths.map((month) => (
                                    <option key={month} value={month}>
                                        {moment(month, 'YYYY-MM').format('MMMM YYYY')}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="month"
                                aria-label="Pick month"
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                            />
                            {selectedMonth && (
                                <button
                                    type="button"
                                    className="reset-btn"
                                    onClick={() => setSelectedMonth('')}
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="summary-row">
                    <div className="summary-card income">
                        <span>Income</span>
                        <strong>{rupee} {filteredIncomeTotal}</strong>
                    </div>
                    <div className="summary-card expense">
                        <span>Expense</span>
                        <strong>{rupee} {filteredExpenseTotal}</strong>
                    </div>
                    <div className="summary-card balance">
                        <span>Balance</span>
                        <strong>{rupee} {filteredIncomeTotal - filteredExpenseTotal}</strong>
                    </div>
                </div>

                <div className="transactions-list">
                    {filteredTransactions.length === 0 ? (
                        <div className="empty-state">
                            No transactions found{selectedMonth ? ` for ${moment(selectedMonth, 'YYYY-MM').format('MMMM YYYY')}` : ''}.
                        </div>
                    ) : (
                        filteredTransactions.map((item) => {
                            const { _id, title, amount, date, category, description, type } = item
                            const isExpense = type === 'expense'
                            return (
                                <IncomeItem
                                    key={`${type}-${_id}`}
                                    id={_id}
                                    title={title}
                                    description={description}
                                    amount={amount}
                                    date={date}
                                    type={type}
                                    category={category}
                                    indicatorColor={isExpense ? 'var(--color-delete)' : 'var(--color-green)'}
                                    deleteItem={isExpense ? deleteExpense : deleteIncome}
                                />
                            )
                        })
                    )}
                </div>
            </InnerLayout>
        </TransactionsStyled>
    )
}

const TransactionsStyled = styled.div`
    display: flex;
    overflow: auto;
    width: 100%;

    .header-row{
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
    }

    .action-buttons{
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        .add-btn{
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            border: 2px solid #FFFFFF;
            border-radius: 30px;
            padding: 0.65rem 1.25rem;
            font-family: inherit;
            font-size: 0.95rem;
            font-weight: 700;
            color: #FFFFFF;
            cursor: pointer;
            box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.08);
            transition: transform 0.15s ease, opacity 0.2s ease;
            &:hover{
                opacity: 0.9;
                transform: translateY(-1px);
            }
        }
        .income-btn{
            background: var(--color-green);
        }
        .expense-btn{
            background: var(--color-accent);
        }
    }

    .filters-row{
        margin-bottom: 1.25rem;
    }

    .filters{
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.75rem;
    }

    .type-tabs{
        display: flex;
        gap: 0.4rem;
        background: #FCF6F9;
        border: 2px solid #FFFFFF;
        border-radius: 16px;
        padding: 0.25rem;
        box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
        button{
            border: none;
            background: transparent;
            font-family: inherit;
            font-size: 0.95rem;
            font-weight: 600;
            color: rgba(34, 34, 96, 0.6);
            padding: 0.45rem 0.9rem;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.2s ease;
            &.active{
                background: var(--primary-color);
                color: #FFFFFF;
            }
        }
    }

    .month-filter{
        display: flex;
        align-items: center;
        gap: 0.5rem;
        select, input{
            font-family: inherit;
            font-size: 0.95rem;
            padding: 0.5rem 0.85rem;
            border-radius: 12px;
            border: 2px solid #FFFFFF;
            background: #FCF6F9;
            box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
            color: var(--primary-color);
            outline: none;
        }
        .reset-btn{
            border: 2px solid #FFFFFF;
            background: var(--color-accent);
            color: #FFFFFF;
            font-family: inherit;
            font-size: 0.9rem;
            font-weight: 600;
            padding: 0.5rem 0.9rem;
            border-radius: 12px;
            cursor: pointer;
        }
    }

    .summary-row{
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
        margin-bottom: 1.5rem;
        .summary-card{
            background: #FCF6F9;
            border: 2px solid #FFFFFF;
            box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
            border-radius: 18px;
            padding: 0.9rem 1.25rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            span{
                font-weight: 600;
                font-size: 1rem;
            }
            strong{
                font-size: 1.35rem;
                white-space: nowrap;
            }
            &.income strong{
                color: var(--color-green);
            }
            &.expense strong{
                color: var(--color-delete);
            }
            &.balance strong{
                color: var(--primary-color);
            }
        }
    }

    .transactions-list{
        display: flex;
        flex-direction: column;
    }

    .empty-state{
        background: #FCF6F9;
        border: 2px solid #FFFFFF;
        box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
        border-radius: 20px;
        padding: 2rem;
        text-align: center;
        color: rgba(34, 34, 96, 0.7);
        font-weight: 600;
    }
`;

export default Transactions
