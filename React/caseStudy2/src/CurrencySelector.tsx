import React from 'react';
import type { Currency } from "./types";


interface Props{
    value: Currency;
    onChange: (currency: Currency) => void;
}

const CurrencySelector = ({value, onChange}: Props) => (
    <select value = {value} onChange={e => onChange(e.target.value as Currency)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
    </select>
);

export default CurrencySelector;