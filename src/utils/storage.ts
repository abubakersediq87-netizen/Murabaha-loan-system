import type { Loan } from '../types'

// د ډیټا لوډ کول
export const loadData = <T>(key: string): T => {
  const data = localStorage.getItem(key)
  if (data) {
    return JSON.parse(data)
  }
  // د نمونه ډیټا
  if (key === 'murabahaLoans') {
    return [
      {
        id: 1,
        customerName: "احمد الله",
        fatherName: "عبدالله",
        customerPosition: "دکاندار",
        customerPhone: "0700123456",
        itemType: "موبایل",
        itemDescription: "سامسونګ گلکسی A50",
        principalAmount: 15000,
        profitRate: 12,
        totalPrice: 16800,
        totalProfit: 1800,
        installments: 6,
        monthlyInstallment: 2800,
        paidAmount: 5600,
        remainingAmount: 11200,
        notes: "د قسطونو لومړی دوې میاشتې ورکړل شوې",
        date: new Date().toLocaleDateString('ps-AF')
      },
      {
        id: 2,
        customerName: "محمد نبی",
        fatherName: "عزیز",
        customerPosition: "ښوونکی",
        customerPhone: "0700654321",
        itemType: "فرنیچر",
        itemDescription: "د میز او چوکيټ سټ",
        principalAmount: 35000,
        profitRate: 10,
        totalPrice: 38500,
        totalProfit: 3500,
        installments: 10,
        monthlyInstallment: 3850,
        paidAmount: 7700,
        remainingAmount: 30800,
        notes: "",
        date: new Date().toLocaleDateString('ps-AF')
      }
    ] as T
  }
  if (key === 'murabahaPayments') {
    return [] as T
  }
  if (key === 'murabahaConditions') {
    return [
      { min: 0, max: 10000, installments: 5, profitRate: 12 },
      { min: 10001, max: 20000, installments: 6, profitRate: 12 },
      { min: 20001, max: 30000, installments: 8, profitRate: 12 },
      { min: 30001, max: 50000, installments: 10, profitRate: 10 },
      { min: 50001, max: 999999999, installments: 12, profitRate: 8 }
    ] as T
  }
  if (key === 'murabahaSettings') {
    return {
      companyName: "بدري مرابحه سیستم",
      companyAddress: "",
      companyPhone: "",
      defaultProfitRate: 12
    } as T
  }
  return [] as T
}

// د ډیټا خوندي کول
export const saveData = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data))
}

// د نوي قرضه ID جوړول
export const createNewLoanId = (loans: Loan[]): number => {
  return loans.length > 0 ? Math.max(...loans.map(l => l.id)) + 1 : 1
}