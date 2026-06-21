export interface Loan {
  id: number;
  customerName: string;
  fatherName: string;
  customerPosition: string;
  customerPhone: string;
  itemType: string;
  itemDescription: string;
  principalAmount: number;
  profitRate: number;
  totalPrice: number;
  totalProfit: number;
  installments: number;
  monthlyInstallment: number;
  paidAmount: number;
  remainingAmount: number;
  notes: string;
  date: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  paidInstallments?: number;
  remainingInstallments?: number;
}

export interface Payment {
  id: number;
  loanId: number;
  installmentNumber: number;
  amount: number;
  date: string;
  notes?: string;
}

export interface LoanCondition {
  min: number;
  max: number;
  installments: number;
  profitRate: number;
}

export interface SystemSettings {
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  defaultProfitRate: number;
}