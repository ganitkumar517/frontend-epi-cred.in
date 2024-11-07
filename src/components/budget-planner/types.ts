export interface Expense {
  month: any;
  id?: number;
  category: string;
  title: string;
  date?: string;
  svg?: string;
  targetAmount: number
  expense: number,
  amount: number,
}

export interface Income {
  month: any;
  id?: number;
  title: string;
  date?: string;
  targetAmount: number;
  income: number;
  amount: number,
  category: string,
}