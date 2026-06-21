import { useState } from 'react'
import type { Loan } from '../types'

interface LoanListProps {
  loans: Loan[];
  onEditLoan: (loan: Loan) => void;
  onDeleteLoan: (loanId: number) => void;
}

const LoanList = ({ loans, onEditLoan, onDeleteLoan }: LoanListProps) => {
  const [searchTerm, setSearchTerm] = useState<string>('')
  
  const filteredLoans = loans.filter((loan: Loan) => 
    loan.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loan.itemType.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getLoanStatus = (loan: Loan): { text: string; class: string } => {
    if (loan.remainingAmount <= 0) {
      return { text: 'پای ته رسیدلی', class: 'status-paid' }
    }
    return { text: 'فعال', class: 'status-pending' }
  }

  return (
    <div>
      <h2><i className="fas fa-list"></i> د قرضو لیسټ</h2>
      
      <div className="search-container">
        <input 
          type="text" 
          placeholder="د قرضه یا مشتری په نوم لټون..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <i className="fas fa-search"></i>
      </div>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>شمېره</th>
              <th>نوم</th>
              <th>د پلار نوم</th>
              <th>جنس</th>
              <th>اصل قیمت (AFN)</th>
              <th>ګټه %</th>
              <th>ټول قیمت (AFN)</th>
              <th>قسطونو شمېر</th>
              <th>میاشتنی قسط (AFN)</th>
              <th>ورکړل شوي (AFN)</th>
              <th>پاتې پیسې (AFN)</th>
              <th>حالت</th>
              <th>عمل</th>
            </tr>
          </thead>
          <tbody>
            {filteredLoans.length === 0 ? (
              <tr>
                <td colSpan={13} className="empty-table-message">
                  <i className="fas fa-inbox empty-table-icon"></i>
                  هیڅ قرضه ثبت نه ده شوې
                </td>
              </tr>
            ) : (
              filteredLoans.map((loan: Loan) => {
                const status = getLoanStatus(loan)
                return (
                  <tr key={loan.id}>
                    <td>{loan.id}</td>
                    <td>{loan.customerName}</td>
                    <td>{loan.fatherName || '-'}</td>
                    <td>{loan.itemType}</td>
                    <td>{loan.principalAmount.toFixed(2)}</td>
                    <td>{loan.profitRate.toFixed(2)}%</td>
                    <td>{loan.totalPrice.toFixed(2)}</td>
                    <td>{loan.installments}</td>
                    <td>{loan.monthlyInstallment.toFixed(2)}</td>
                    <td>{loan.paidAmount.toFixed(2)}</td>
                    <td>{loan.remainingAmount.toFixed(2)}</td>
                    <td><span className={`status-badge ${status.class}`}>{status.text}</span></td>
                    <td>
                      <button className="secondary" onClick={() => onEditLoan(loan)}>
                        <i className="fas fa-edit"></i> سمول
                      </button>
                      <button className="danger" onClick={() => onDeleteLoan(loan.id)}>
                        <i className="fas fa-trash"></i> ړنګول
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default LoanList