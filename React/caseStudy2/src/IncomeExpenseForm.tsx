import React, {useState} from 'react';
import type {Currency, IncomeEntry, ExpenseEntry} from './types';

interface Props {
    type: 'income' | 'expense';
    onSubmit: (entry: IncomeEntry | ExpenseEntry) => void;
}

const IncomeExpenseForm = ({type, onSubmit}: Props) => {
    const [amount, setAmount] = useState<string>('');
    const [currency, setCurrency] = useState<Currency>('USD');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const entry = {
            id: crypto.randomUUID(),
            amount: Number(amount),
            currency,
            date: new Date(),
        };
        onSubmit(entry);
        setAmount('');
    };
    return (
        <form onSubmit={handleSubmit}>
            <h3>Add {type}</h3>
            <input 
            type="number"
            value={amount}
            required
            onChange={e => setAmount(e.target.value)}
            />
            <select 
            value={currency}
            onChange={e => setCurrency(e.target.value as Currency)}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
            </select>
            <button type='submit'>Add {type}</button>
        </form>
    )
}

export default IncomeExpenseForm;
