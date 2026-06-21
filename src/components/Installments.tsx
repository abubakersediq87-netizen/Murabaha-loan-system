import { useState } from 'react'
import type { Loan, Payment } from '../types'

interface InstallmentsProps {
  loans: Loan[];
  payments: Payment[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
}

interface Installment {
  number: number;
  dueDate: string;
  dueDateStr: string;
  principalAmount: string;
  profitAmount: string;
  totalAmount: string;
  status: string;
  statusText: string;
  statusClass: string;
  paymentDate: string;
}

const Installments = ({ loans, payments, onAddPayment }: InstallmentsProps) => {
  const [selectedLoanId, setSelectedLoanId] = useState<string>('')
  const [amount, setAmount] = useState<string>('')
  const [paymentDate, setPaymentDate] = useState<string>(new Date().toISOString().split('T')[0])
  
  const selectedLoan: Loan | undefined = loans.find((l: Loan) => l.id === parseInt(selectedLoanId))
  
  // د قسطونو تولید
  const generateInstallments = (loan: Loan): Installment[] => {
    const installmentsList: Installment[] = []
    const principalPerInstallment: number = loan.principalAmount / loan.installments
    const profitPerInstallment: number = (loan.totalPrice - loan.principalAmount) / loan.installments
    const totalPerInstallment: number = principalPerInstallment + profitPerInstallment
    
    const today: Date = new Date()
    today.setHours(0, 0, 0, 0)
    
    for (let i = 1; i <= loan.installments; i++) {
      const dueDate: Date = new Date()
      dueDate.setMonth(dueDate.getMonth() + i)
      dueDate.setHours(0, 0, 0, 0)
      
      const isPaid: boolean = payments.some((p: Payment) => p.loanId === loan.id && p.installmentNumber === i)
      const paymentRecord: Payment | undefined = payments.find((p: Payment) => p.loanId === loan.id && p.installmentNumber === i)
      
      let status: string = 'pending'
      let statusText: string = 'نګرانی'
      let statusClass: string = 'status-pending'
      
      if (isPaid) {
        status = 'paid'
        statusText = 'ورکړل شوی'
        statusClass = 'status-paid'
      } else if (dueDate < today) {
        status = 'overdue'
        statusText = 'تاخیر'
        statusClass = 'status-overdue'
      }
      
      installmentsList.push({
        number: i,
        dueDate: dueDate.toISOString().split('T')[0],
        dueDateStr: dueDate.toLocaleDateString('ps-AF'),
        principalAmount: principalPerInstallment.toFixed(2),
        profitAmount: profitPerInstallment.toFixed(2),
        totalAmount: totalPerInstallment.toFixed(2),
        status,
        statusText,
        statusClass,
        paymentDate: paymentRecord?.date || ''
      })
    }
    
    return installmentsList
  }

  const handleAddPayment = (): void => {
    if (!selectedLoanId || !amount || !paymentDate) {
      alert('لطفاً ټول معلومات ډک کړئ')
      return
    }
    
    if (!selectedLoan) {
      alert('قرضه ونه موندل شوه')
      return
    }
    
    // د کوم قسط تادیه کیږي معلومول
    const installments: Installment[] = generateInstallments(selectedLoan)
    const nextInstallment: Installment | undefined = installments.find((inst: Installment) => inst.status === 'pending')
    
    if (!nextInstallment) {
      alert('ټول قسطونه ورکړل شوي دي')
      return
    }
    
    const paymentAmount: number = parseFloat(amount)
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      alert('لطفاً سمه اندازه داخل کړئ')
      return
    }
    
    onAddPayment({
      loanId: parseInt(selectedLoanId),
      installmentNumber: nextInstallment.number,
      amount: paymentAmount,
      date: paymentDate
    })
    
    setAmount('')
    setPaymentDate(new Date().toISOString().split('T')[0])
    alert('قسط په بریالیتوب سره ثبت شو!')
  }

  return (
    <div>
      <h2><i className="fas fa-calendar-alt"></i> د قسطونو مدیریت</h2>
      
      <div className="card">
        <div className="form-group">
          <label htmlFor="loanSelect">قرضه انتخاب کړئ</label>
          <select 
            id="loanSelect"
            value={selectedLoanId} 
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedLoanId(e.target.value)}
            title="د قرضه انتخاب"
            aria-label="د قرضه انتخاب"
          >
            <option value="">-- قرضه انتخاب کړئ --</option>
            {loans.map((loan: Loan) => (
              <option key={loan.id} value={loan.id}>
                {loan.id} - {loan.customerName} ({loan.itemType})
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {selectedLoan && (
        <>
          <div className="card">
            <h3><i className="fas fa-table"></i> د قسطونو جدول</h3>
            <div className="table-container">
              <table className="installments-table">
                <thead>
                  <tr>
                    <th>قسط شمیره</th>
                    <th>نیټه</th>
                    <th>اصلي مبلغ</th>
                    <th>ګټه</th>
                    <th>ټول مبلغ</th>
                    <th>حالت</th>
                    <th>د ورکړې نیټه</th>
                  </tr>
                </thead>
                <tbody>
                  {generateInstallments(selectedLoan).map((inst: Installment) => (
                    <tr key={inst.number}>
                      <td>{inst.number}</td>
                      <td>{inst.dueDateStr}</td>
                      <td>{inst.principalAmount}</td>
                      <td>{inst.profitAmount}</td>
                      <td>{inst.totalAmount}</td>
                      <td><span className={`status-badge ${inst.statusClass}`}>{inst.statusText}</span></td>
                      <td>{inst.paymentDate || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="card">
            <h3><i className="fas fa-plus-circle"></i> نوي قسط ثبتول</h3>
            <div className="form-row">
              <div className="form-col">
                <div className="form-group">
                  <label htmlFor="paymentAmount">مبلغ (AFN)</label>
                  <input 
                    id="paymentAmount"
                    type="number" 
                    value={amount} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
                    placeholder={selectedLoan.monthlyInstallment.toFixed(2)}
                    title="د قسط اندازه"
                    aria-label="د قسط اندازه"
                  />
                </div>
              </div>
              <div className="form-col">
                <div className="form-group">
                  <label htmlFor="paymentDateInput">د ورکړې نیټه</label>
                  <input 
                    id="paymentDateInput"
                    type="date" 
                    value={paymentDate} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentDate(e.target.value)}
                    title="د ورکړې نیټه"
                    aria-label="د ورکړې نیټه"
                  />
                </div>
              </div>
            </div>
            <button onClick={handleAddPayment}><i className="fas fa-plus"></i> قسط ثبت کړئ</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Installments