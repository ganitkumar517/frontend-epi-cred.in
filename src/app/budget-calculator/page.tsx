import React from 'react'
import Budgetplanner from '../../components/budget-planner/page'

const page = () => {
  return (
    <div>
       <head>
                <title>Epicred Student Budget Planner – Manage Your Education Expenses Smartly</title>
                <meta
                    name="description"
                    content="Plan your finances effectively with Epicred's Budget Calculator. Track your expenses and income to create a clear budget plan."
                />
                <meta
                    property="og:title"
                    content="Epicred Student Budget Planner – Manage Your Education Expenses Smartly"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584475/og-images/od71xdhdajyied33livg.png"/>
                <meta
                    property="og:description"
                    content="Plan your finances effectively with Epicred's Budget Calculator. Track your expenses and income to create a clear budget plan."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/budget-calculator" />
            </head>
      <Budgetplanner/>
    </div>
  )
}

export default page
