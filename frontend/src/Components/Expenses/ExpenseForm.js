import React, { useState } from 'react'
import styled from 'styled-components'
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css";
import { useGlobalContext } from '../../context/globalContext';
import Button from '../Button/Button';
import { plus } from '../../utils/Icons';

const EXPENSE_TYPES = [
    { value: 'education', label: 'Education' },
    { value: 'groceries', label: 'Groceries' },
    { value: 'health', label: 'Health' },
    { value: 'subscriptions', label: 'Subscriptions' },
    { value: 'takeaways', label: 'Takeaways' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'travelling', label: 'Travelling' },
    { value: 'other', label: 'Other' },
]

function ExpenseForm() {
    const {addExpense, error, setError} = useGlobalContext()
    const [inputState, setInputState] = useState({
        title: '',
        amount: '',
        date: '',
        category: '',
        description: '',
    })

    const { amount, date, category, description } = inputState;

    const handleInput = name => e => {
        setInputState({...inputState, [name]: e.target.value})
        setError('')
    }

    const handleTypeChange = e => {
        const value = e.target.value
        const selected = EXPENSE_TYPES.find((item) => item.value === value)
        setInputState({
            ...inputState,
            category: value,
            title: selected ? selected.label : '',
        })
        setError('')
    }

    const handleSubmit = async e => {
        e.preventDefault()
        const ok = await addExpense(inputState)
        if (ok) {
            setInputState({
                title: '',
                amount: '',
                date: '',
                category: '',
                description: '',
            })
        }
    }

    return (
        <ExpenseFormStyled onSubmit={handleSubmit}>
            {error && <p className='error'>{error}</p>}
            <div className="selects input-control">
                <select required value={category} name="category" id="category" onChange={handleTypeChange}>
                    <option value="" disabled>Expense Type</option>
                    {EXPENSE_TYPES.map((item) => (
                        <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                </select>
            </div>
            <div className="input-control">
                <input
                    value={amount}
                    type="text"
                    name={'amount'}
                    placeholder={'Amount'}
                    onChange={handleInput('amount')}
                />
            </div>
            <div className="input-control">
                <DatePicker
                    id='date'
                    placeholderText='Enter A Date'
                    selected={date}
                    dateFormat="dd/MM/yyyy"
                    onChange={(selectedDate) => {
                        setInputState({...inputState, date: selectedDate})
                        setError('')
                    }}
                />
            </div>
            <div className="input-control">
                <textarea
                    name="description"
                    value={description}
                    placeholder='Add A Reference (Optional)'
                    id="description"
                    cols="30"
                    rows="3"
                    onChange={handleInput('description')}
                ></textarea>
            </div>
            <div className="submit-btn">
                <Button
                    name={'Add Expense'}
                    icon={plus}
                    bPad={'.8rem 1.6rem'}
                    bRad={'30px'}
                    bg={'var(--color-accent)'}
                    color={'#fff'}
                />
            </div>
        </ExpenseFormStyled>
    )
}

const ExpenseFormStyled = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    input, textarea, select{
        width: 100%;
        font-family: inherit;
        font-size: inherit;
        outline: none;
        border: none;
        padding: .65rem 1rem;
        border-radius: 8px;
        border: 2px solid #fff;
        background: #FCF6F9;
        resize: none;
        box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
        color: rgba(34, 34, 96, 0.9);
        &::placeholder{
            color: rgba(34, 34, 96, 0.4);
        }
    }
    .react-datepicker-wrapper{
        width: 100%;
    }
    .input-control{
        input{
            width: 100%;
        }
    }

    .selects{
        display: flex;
        select{
            color: rgba(34, 34, 96, 0.7);
            &:focus, &:active{
                color: rgba(34, 34, 96, 1);
            }
        }
    }

    .submit-btn{
        display: flex;
        justify-content: center;
        button{
            box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
            &:hover{
                background: var(--color-green) !important;
            }
        }
    }
`;
export default ExpenseForm
