import React from 'react';
import BudgetTracker from "./BudgetTracker"

function App() {

  return (
    <>
      <BudgetTracker
        conversionRates = {{
          USD: 1,
          EUR: 1.1,
          GBP: 1.3,
        }}
      />
    </>
  )
}

export default App
