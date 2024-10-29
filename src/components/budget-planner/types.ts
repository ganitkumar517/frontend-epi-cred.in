export interface Expense {
    month: any;
    id?: number; 
    category: string;
    title: string;
    amount: number;
    date?: string;
    svg?: string;
  }

  export interface Income {
    month: any;
    id?: number; 
    amount: number;
    title: string;
    date?: string;
    target: number;
    income: number;
  }