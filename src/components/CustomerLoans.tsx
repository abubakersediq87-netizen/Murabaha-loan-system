import { useState } from 'react'
import type { Loan } from '../types'

interface CustomerLoansProps {
  loans: Loan[];
}

const CustomerLoans = ({ loans }: CustomerLoansProps) => {
  const [selectedCustomer, setSelectedCustomer] = useState<string>('')
  
  const customers: string[] = [...new Set(loans.map((loan: Loan) => loan.customerName))]
  const customerLoans: Loan[] = loans.filter((loan: Loan) => loan.customerName === selectedCustomer)

  return (
    <div>
      <h2><i className="fas fa-users"></i> د مشتری قرضې</h2>
      
      <div className="card">
        <div className="form-group">
          <label htmlFor="customerSelect">مشتری انتخاب کړئ</label>
          <select 
            id="customerSelect"
            value={selectedCustomer} 
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCustomer(e.target.value)}
            title="د مشتری انتخاب"
            aria-label="د مشتری انتخاب"
          >
            <option value="">-- مشتری انتخاب کړئ --</option>
            {customers.map((customer: string) => (
              <option key={customer} value={customer}>{customer}</option>
            ))}
          </select>
        </div>
      </div>
      
      {selectedCustomer && customerLoans.length > 0 && (
        customerLoans.map((loan: Loan) => (
          <div key={loan.id} className="card">
            <div className="card-header">
              <h3 className="card-title">
                <i className="fas fa-user"></i> {loan.customerName} - د {loan.fatherName || ''} زوی
              </h3>
              <span>{loan.customerPosition || ''}</span>
            </div>
            
            <div className="table-container">
              <table className="customer-loans-table">
                <thead>
                  <tr>
                    <th>قرضه شمیره</th>
                    <th>جنس</th>
                    <th>اصل قیمت (AFN)</th>
                    <th>ګټه %</th>
                    <th>ټول قیمت (AFN)</th>
                    <th>قسط شمیره</th>
                    <th>د تحویلی تاریخ</th>
                    <th>اصلي مبلغ</th>
                    <th>مفاد</th>
                    <th>مجموعه قسط</th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(loan.installments)].map((_, i: number) => {
                    const principalPerInstallment: number = loan.principalAmount / loan.installments
                    const profitPerInstallment: number = (loan.totalPrice - loan.principalAmount) / loan.installments
                    const totalPerInstallment: number = principalPerInstallment + profitPerInstallment
                    
                    // د تاریخ محاسبه
                    const dueDate: Date = new Date()
                    dueDate.setMonth(dueDate.getMonth() + i + 1)
                    const dueDateStr: string = dueDate.toLocaleDateString('ps-AF')
                    
                    return (
                      <tr key={`${loan.id}-${i}`}>
                        <td>{i === 0 ? loan.id : ''}</td>
                        <td>{i === 0 ? loan.itemType : ''}</td>
                        <td>{i === 0 ? loan.principalAmount.toFixed(2) : ''}</td>
                        <td>{i === 0 ? loan.profitRate.toFixed(2) + '%' : ''}</td>
                        <td>{i === 0 ? loan.totalPrice.toFixed(2) : ''}</td>
                        <td>{i + 1}</td>
                        <td>{dueDateStr}</td>
                        <td>{principalPerInstallment.toFixed(2)}</td>
                        <td>{profitPerInstallment.toFixed(2)}</td>
                        <td>{totalPerInstallment.toFixed(2)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
      
      {selectedCustomer && customerLoans.length === 0 && (
        <div className="card empty-customer-message">
          <i className="fas fa-user-slash empty-message-icon"></i>
          <p>د دې مشتری لپاره هیڅ قرضه ثبت نه ده شوې.</p>
        </div>
      )}
    </div>
  )
}

export default CustomerLoans