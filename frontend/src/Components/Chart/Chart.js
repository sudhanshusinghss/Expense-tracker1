import React, { useMemo } from 'react'
import {
    Chart as ChartJs,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js'
import moment from 'moment'
import { Line } from 'react-chartjs-2'
import styled from 'styled-components'
import { useGlobalContext } from '../../context/globalContext'

ChartJs.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
)

function Chart() {
    const { incomes, expenses } = useGlobalContext()

    const { labels, incomeData, expenseData } = useMemo(() => {
        const incomeByDate = {}
        const expenseByDate = {}
        const allDateKeys = new Set()

        incomes.forEach((inc) => {
            if (!inc.date) return
            const key = moment(inc.date).format('YYYY-MM-DD')
            allDateKeys.add(key)
            incomeByDate[key] = (incomeByDate[key] || 0) + (Number(inc.amount) || 0)
        })

        expenses.forEach((exp) => {
            if (!exp.date) return
            const key = moment(exp.date).format('YYYY-MM-DD')
            allDateKeys.add(key)
            expenseByDate[key] = (expenseByDate[key] || 0) + (Number(exp.amount) || 0)
        })

        const sortedDates = Array.from(allDateKeys).sort((a, b) => a.localeCompare(b))

        let runningIncome = 0
        let runningExpense = 0

        const incomeSeries = sortedDates.map((key) => {
            runningIncome += incomeByDate[key] || 0
            return runningIncome
        })

        const expenseSeries = sortedDates.map((key) => {
            runningExpense += expenseByDate[key] || 0
            return runningExpense
        })

        return {
            labels: sortedDates.map((key) => moment(key, 'YYYY-MM-DD').format('DD/MM/YYYY')),
            incomeData: incomeSeries,
            expenseData: expenseSeries,
        }
    }, [incomes, expenses])

    const data = {
        labels,
        datasets: [
            {
                label: 'Income',
                data: incomeData,
                backgroundColor: 'green',
                borderColor: 'green',
                tension: 0,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
            {
                label: 'Expenses',
                data: expenseData,
                backgroundColor: 'red',
                borderColor: 'red',
                tension: 0,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
        ],
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    }

    return (
        <ChartStyled>
            <Line data={data} options={options} />
        </ChartStyled>
    )
}

const ChartStyled = styled.div`
    background: #FCF6F9;
    border: 2px solid #FFFFFF;
    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
    padding: 1rem;
    border-radius: 20px;
    height: 100%;
`;

export default Chart
