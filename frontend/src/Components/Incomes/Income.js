import React from 'react'
import styled from 'styled-components'
import { InnerLayout } from '../../styles/Layouts';
import Form from '../Form/Form';

function Income() {
    return (
        <IncomeStyled>
            <InnerLayout>
                <div className="center-wrap">
                    <h1>Add Income</h1>
                    <div className="form-container">
                        <Form />
                    </div>
                </div>
            </InnerLayout>
        </IncomeStyled>
    )
}

const IncomeStyled = styled.div`
    display: flex;
    overflow: auto;
    width: 100%;
    height: 100%;
    .center-wrap{
        min-height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        h1{
            text-align: center;
            margin-bottom: 1.5rem;
        }
    }
    .form-container{
        width: 100%;
        max-width: 520px;
    }
`;

export default Income
