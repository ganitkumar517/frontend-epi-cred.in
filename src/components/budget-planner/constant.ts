

const parseMonthYear = (monthYear: string): { year: string, month: string } => {
    const [month, year] = monthYear.split(' ');
    return {
        year,
        month: month.toLowerCase(), // Convert month to lowercase for consistency
    };
};


export const getExpensesByMonthAndYear = (
    data: any,
    monthYear: string
) => {

    const { year, month } = parseMonthYear(monthYear);
    const yearData = data?.years[year];

    if (!yearData) return [];

    const monthData = yearData?.months[month?.toLowerCase()];
    if (!monthData) return [];

    const expensesWithCategory = Object.entries(monthData.expenses).flatMap(
        ([category, expenses]: any) =>
            expenses.map((expense: any) => ({ ...expense, category }))
    );

    return expensesWithCategory;
};

// Function to get all income for a specific year and month
export const getIncomeByMonthAndYear = (
    data: any,
    monthYear: string
) => {
    const { year, month } = parseMonthYear(monthYear);

    const yearData = data?.years[year];
    if (!yearData) return [];

    const monthData = yearData?.months[month.toLowerCase()];
    if (!monthData) return [];

    // Extract and return all income
    const incomeWithCategory = Object.entries(monthData.income).flatMap(
        ([category, incomes]: any) =>
            incomes.map((income: any) => ({ ...income, category }))
    );

    return incomeWithCategory;
};
// constants.ts

export const getMonthOptions = (budgetData: any): string[] => {
    const years = budgetData?.years;  // Extract the years object from budget data
    const monthOptions: string[] = [];
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.toLocaleString('default', { month: 'long' }).toLowerCase();
    if (years) {
        // Loop through the years
        Object.keys(years).forEach((year) => {
            const months = years[year]?.months;  // Extract the months for each year

            if (months) {
                // Loop through the months for each year
                Object.keys(months).forEach((month) => {
                    // Format the option text as "Month Year"
                    monthOptions.push(`${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`);
                });
            }
        });
    } else {
        monthOptions.push(`${currentMonth.charAt(0).toUpperCase() + currentMonth.slice(1)} ${currentYear}`);

    }

    return monthOptions;
};

export const categories = [
    { name: "Housing", svg: "/category/housing.svg" },
    { name: "Transportation", svg: "/category/transportation.svg" },
    { name: "Food", svg: "/category/food.svg" },
    { name: "Health Care", svg: "/category/healthcare.svg" },
    { name: "Personal Care", svg: "/category/personalcare.svg" },
    { name: "Entertainment", svg: "/category/entertainment.svg" },
    { name: "Shopping", svg: "/category/shopping.svg" },
    { name: "Education", svg: "/category/education.svg" },
    { name: "Debt Payments", svg: "/category/debt-payment.svg" },
    { name: "Savings", svg: "/category/settings.svg" },
    { name: "Insurance", svg: "/category/insurance.svg" },
    { name: "Gift and Donation", svg: "/category/gift.svg" },
    { name: "Pets", svg: "/category/pets.svg" },
    { name: "Travel", svg: "/category/travel.svg" },
    { name: "Childcare", svg: "/category/childcare.svg" },
    { name: "Professional Expenses", svg: "/category/professional.svg" },
    { name: "Taxes", svg: "/category/taxes.svg" },
    { name: "Others", svg: "/category/others.svg" },
];

export const getBalancesByMonthAndYear = (data: any, monthYear: string) => {
    const { year, month } = parseMonthYear(monthYear);

    const yearData = data?.years[year];
    if (!yearData) return { totalBalance: 0, prevMonthBalance: 0 };

    const monthData = yearData?.months[month.toLowerCase()];
    if (!monthData) return { totalBalance: 0, prevMonthBalance: 0 };

    const { totalBalance, prevMonthBalance } = monthData;

    return { totalBalance, prevMonthBalance };
};
