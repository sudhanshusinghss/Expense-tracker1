import React, { useEffect } from 'react'
import styled from 'styled-components'
import { useGlobalContext } from '../../context/globalContext';
import { InnerLayout } from '../../styles/Layouts';
import { rupee } from '../../utils/Icons';
import Chart from '../Chart/Chart';

function Dashboard() {
    const { totalExpenses, totalIncome, totalBalance, getIncomes, getExpenses } = useGlobalContext()

    useEffect(() => {
        getIncomes()
        getExpenses()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <DashboardStyled>
            <InnerLayout>
                <h1>All Transactions</h1>
                <div className="stats-con">
                    <div className="amount-con">
                        <div className="income">
                            <h2>Total Income</h2>
                            <p>
                                {rupee} {totalIncome()}
                            </p>
                        </div>
                        <div className="expense">
                            <h2>Total Expense</h2>
                            <p>
                                {rupee} {totalExpenses()}
                            </p>
                        </div>
                        <div className="balance">
                            <h2>Total Balance</h2>
                            <p>
                                {rupee} {totalBalance()}
                            </p>
                        </div>
                    </div>
                    <div className="chart-con">
                        <Chart />
                    </div>
                </div>
            </InnerLayout>
        </DashboardStyled>
    )
}

const DashboardStyled = styled.div`
    height: 100%;
    overflow-y: auto;
    > div {
        height: 100%;
        padding: 1.25rem 1.5rem;
        display: flex;
        flex-direction: column;
    }
    .stats-con{
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        margin-top: 0.75rem;
        .amount-con{
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1.25rem;
            .income, .expense, .balance{
                background: #FCF6F9;
                border: 2px solid #FFFFFF;
                box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
                border-radius: 20px;
                padding: 1rem 1.25rem;
                display: flex;
                flex-direction: column;
                justify-content: center;
                gap: 0.35rem;
                h2{
                    font-size: clamp(1rem, 1.3vw, 1.3rem);
                }
                p{
                    font-size: clamp(1.6rem, 2.2vw, 2.3rem);
                    font-weight: 700;
                    white-space: nowrap;
                }
            }

            .expense{
                p{
                    color: var(--color-delete);
                    opacity: 0.8;
                }
            }

            .balance{
                p{
                    color: var(--color-green);
                    opacity: 0.8;
                }
            }
        }
        .chart-con{
            width: 100%;
            flex: 1;
            min-height: 260px;
        }
    }
`;

export default Dashboard
