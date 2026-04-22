import type { BudgetState, BudgetAction } from "./types";
export const budgetReducer = (
    state: BudgetState,
    action: BudgetAction
): BudgetState => {
    switch(action.type){
        case 'ADD_INCOME':
            return {
                ...state,
                incomes: [...state.incomes, action.payload],
            };
        case 'ADD_EXPENSE': {
            const rate = state.rates;

            const totalIncomeUSD = state.incomes.reduce(
                (sum, i) => sum + i.amount * rate[i.currency],
                0
            );

            const totalExpenseUSD = state.expenses.reduce(
                (sum, e) => sum + e.amount * rate[e.currency],
                0
            );

            const newExpenseUSD =
                action.payload.amount * rate[action.payload.currency];

            if (totalExpenseUSD + newExpenseUSD > totalIncomeUSD) {
                alert('Expense exceeds available balance!');
                return state;
            }

            return {
                ...state,
                expenses: [...state.expenses, action.payload],
            };
}

        case 'CHANGE_CURRENCY':
            return{
                ...state, 
                baseCurrency: action.payload,
            };
        default:
            return state;
    }
};