export type Currency = 'USD' | 'EUR' | 'GBP';

interface BaseEntry {
    id: string;
    amount: number;
    currency: Currency;
    date: Date;
}

export interface IncomeEntry extends BaseEntry {}
export interface ExpenseEntry extends BaseEntry {}

export interface BudgetState {
  incomes: IncomeEntry[];
  expenses: ExpenseEntry[];
  baseCurrency: Currency;
  rates: Record<Currency, number>;
}

export type BudgetAction = | {type : 'ADD_INCOME'; payload: IncomeEntry} | {type: 'ADD_EXPENSE'; payload: ExpenseEntry} | {type: 'CHANGE_CURRENCY'; payload: Currency};
