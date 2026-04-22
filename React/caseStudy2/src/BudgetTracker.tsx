import React, { useReducer } from 'react';
import { budgetReducer } from './reducer';
import type{ BudgetState, IncomeEntry, ExpenseEntry, Currency } from './types';
import IncomeExpenseForm from './IncomeExpenseForm';
import CurrencySelector from './CurrencySelector';

interface Props {
    conversionRates: Record<Currency, number>;
}

const initialState: BudgetState = {
    incomes: [],
    expenses: [],
    baseCurrency: 'USD',
    rates: {
    USD: 1,
    EUR: 1.1,
    GBP: 1.3,
  },
};

const BudgetTracker = ({conversionRates}: Props) => {
    const [state, dispatch] = useReducer(budgetReducer, initialState);
    const convert = (amount: number, currency: Currency): number => {
        const fromRate = conversionRates[currency];
        const toRate = conversionRates[state.baseCurrency];
        return amount * (fromRate / toRate);
};

    const totalIncome = state.incomes.reduce(
        (sum, i) => sum + convert(i.amount, i.currency),0
    );
    const totalExpenses = state.expenses.reduce(
        (sum, e) => sum + convert(e.amount, e.currency), 0
    );

    return(
        <div>
            <h2>Secure Budget Tracker</h2>
            <CurrencySelector
                value={state.baseCurrency}
                onChange={c => dispatch({type: 'CHANGE_CURRENCY', payload: c})}
            />
            <p>Net Balance: {(totalIncome - totalExpenses).toFixed(2)} {state.baseCurrency}</p>
            <IncomeExpenseForm
                type = 'income'
                onSubmit = {entry => dispatch ({ type: 'ADD_INCOME', payload: entry as IncomeEntry})}
            />
            <IncomeExpenseForm
                type = 'expense'
                onSubmit = {entry => dispatch ({ type: 'ADD_EXPENSE', payload: entry as ExpenseEntry})}
            />
        </div>
    );
};

export default BudgetTracker;