import { useState, useEffect } from 'react'
import './App.css'

// اجزاء
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Header from './components/Header'
import Tabs from './components/Tabs'
import LoanForm from './components/LoanForm'
import LoanList from './components/LoanList'
import CustomerLoans from './components/CustomerLoans'
import Installments from './components/Installments'
import Reports from './components/Reports'
import Conditions from './components/Conditions'
import Settings from './components/Settings'
import Contract from './components/Contract'
import Receipt from './components/Receipt'

// د ډیټا مدیریت
import { loadData, saveData, createNewLoanId } from './utils/storage'

// د Type انٹرفیسونه
interface Loan {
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

interface Payment {
  id: number;
  loanId: number;
  installmentNumber: number;
  amount: number;
  date: string;
  notes?: string;
}

interface LoanCondition {
  min: number;
  max: number;
  installments: number;
  profitRate: number;
}

interface SystemSettings {
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  defaultProfitRate: number;
}
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('murabahaLoggedIn') === 'true'
  })

  // د ابتدايي حالت ارزښتونه د loadData څخه مستقیم
  const initialLoans = loadData<Loan[]>('murabahaLoans')
  const initialPayments = loadData<Payment[]>('murabahaPayments')
  const initialConditions = loadData<LoanCondition[]>('murabahaConditions')
  const initialSettings = loadData<SystemSettings>('murabahaSettings')
  
  const [loans, setLoans] = useState<Loan[]>(initialLoans)
  const [payments, setPayments] = useState<Payment[]>(initialPayments)
  const [activeTab, setActiveTab] = useState<string>('dashboard') // default یې dashboard ته بدل شو
  const [loanConditions, setLoanConditions] = useState<LoanCondition[]>(
    initialConditions.length > 0 ? initialConditions : [
      { min: 0, max: 10000, installments: 5, profitRate: 12 },
      { min: 10001, max: 20000, installments: 6, profitRate: 12 },
      { min: 20001, max: 30000, installments: 8, profitRate: 12 },
      { min: 30001, max: 50000, installments: 10, profitRate: 10 },
      { min: 50001, max: 999999999, installments: 12, profitRate: 8 }
    ]
  )
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(
    initialSettings || {
      companyName: "بدري مرابحه سیستم",
      companyAddress: "",
      companyPhone: "",
      defaultProfitRate: 12
    }
  )



  // د ډیټا خوندي کول - کله چې حالت بدلون ومومي
  useEffect(() => {
    if (loans.length > 0) saveData('murabahaLoans', loans)
  }, [loans])

  useEffect(() => {
    if (payments.length > 0) saveData('murabahaPayments', payments)
  }, [payments])

  useEffect(() => {
    saveData('murabahaConditions', loanConditions)
  }, [loanConditions])

  useEffect(() => {
    saveData('murabahaSettings', systemSettings)
  }, [systemSettings])

  const handleLogin = async (username: string, password: string): Promise<boolean> => {
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('murabahaLoggedIn', 'true')
      setIsLoggedIn(true)
      return true
    }
    return false
  }

  const handleLogout = () => {
    localStorage.setItem('murabahaLoggedIn', 'false')
    setIsLoggedIn(false)
  }

  const handleAddLoan = (newLoan: Omit<Loan, 'id'>) => {
    const loanWithId: Loan = { 
      ...newLoan, 
      id: createNewLoanId(loans),
      status: 'active',
      paidInstallments: 0,
      remainingInstallments: newLoan.installments
    }
    setLoans(prevLoans => [...prevLoans, loanWithId])
  }

  const handleUpdateLoan = (updatedLoan: Loan) => {
    setLoans(prevLoans => 
      prevLoans.map(loan => loan.id === updatedLoan.id ? updatedLoan : loan)
    )
  }

  const handleDeleteLoan = (loanId: number) => {
    if (window.confirm('آیا تاسو ډاډه یئ چې دا قرضه ړنګول غواړئ؟')) {
      setLoans(prevLoans => prevLoans.filter(loan => loan.id !== loanId))
      // د قرضې سره تړلې تادیات هم ړنګول
      setPayments(prevPayments => prevPayments.filter(payment => payment.loanId !== loanId))
    }
  }

  const handleAddPayment = (payment: Omit<Payment, 'id'>) => {
    const newPayment: Payment = { ...payment, id: Date.now() }
    setPayments(prevPayments => [...prevPayments, newPayment])
    
    // د قرضه تازه کول
    const loan = loans.find(l => l.id === payment.loanId)
    if (loan) {
      const updatedLoan: Loan = {
        ...loan,
        paidAmount: loan.paidAmount + payment.amount,
        remainingAmount: loan.totalPrice - (loan.paidAmount + payment.amount),
        paidInstallments: (loan.paidInstallments || 0) + 1,
        remainingInstallments: (loan.remainingInstallments || loan.installments) - 1
      }
      // که ټول قسطونه تادیه شوي وي
      if (updatedLoan.remainingAmount <= 0) {
        updatedLoan.status = 'completed'
      }
      setLoans(prevLoans => 
        prevLoans.map(l => l.id === payment.loanId ? updatedLoan : l)
      )
    }
  }

  // که لاګن نه وي، د لاګن سکرین ښکاره کړئ
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  // د کمپوننټونو لپاره پروپسونه
  const loanFormProps = {
    loans,
    onAddLoan: handleAddLoan,
    loanConditions,
    defaultProfitRate: systemSettings.defaultProfitRate
  }

  const loanListProps = {
    loans,
    onEditLoan: handleUpdateLoan,
    onDeleteLoan: handleDeleteLoan
  }

  const customerLoansProps = { loans }

  const installmentsProps = {
    loans,
    payments,
    onAddPayment: handleAddPayment
  }

  const reportsProps = { loans, payments }

  const conditionsProps = {}

  const settingsProps = {
    loanConditions,
    setLoanConditions,
    systemSettings,
    setSystemSettings
  }

  const contractProps = { loans }

  const receiptProps = { loans }

  const dashboardProps = { loans, payments }

  return (
    <div className="container">
      <Header onLogout={handleLogout} />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="tab-content">
        {activeTab === 'dashboard' && <Dashboard {...dashboardProps} />}
        {activeTab === 'loan-form' && <LoanForm {...loanFormProps} />}
        {activeTab === 'loan-list' && <LoanList {...loanListProps} />}
        {activeTab === 'customer-loans' && <CustomerLoans {...customerLoansProps} />}
        {activeTab === 'installments' && <Installments {...installmentsProps} />}
        {activeTab === 'reports' && <Reports {...reportsProps} />}
        {activeTab === 'conditions' && <Conditions {...conditionsProps} />}
        {activeTab === 'settings' && <Settings {...settingsProps} />}
        {activeTab === 'contract' && <Contract {...contractProps} />}
        {activeTab === 'receipt' && <Receipt {...receiptProps} />}
      </div>
    </div>
  )
}

export default App