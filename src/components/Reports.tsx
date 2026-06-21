import { useState } from 'react'
import type { Loan, Payment } from '../types'

interface ReportsProps {
  loans: Loan[];
  payments: Payment[];
}

const Reports = ({ loans }: ReportsProps) => {
  const [reportType, setReportType] = useState<string>('daily')
  const [reportDate, setReportDate] = useState<string>(new Date().toISOString().split('T')[0])
  const [showCustomRange, setShowCustomRange] = useState<boolean>(false)
  const [startDate, setStartDate] = useState<string>('')
  const [endDate, setEndDate] = useState<string>('')
  
  const totalLoans: number = loans.length
  const totalAmount: number = loans.reduce((sum: number, loan: Loan) => sum + loan.totalPrice, 0)
  const collectedAmount: number = loans.reduce((sum: number, loan: Loan) => sum + loan.paidAmount, 0)
  const remainingAmount: number = loans.reduce((sum: number, loan: Loan) => sum + loan.remainingAmount, 0)

  const handleReportTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setReportType(value)
    setShowCustomRange(value === 'custom')
  }

  return (
    <div>
      <h2><i className="fas fa-chart-bar"></i> راپورونه</h2>
      
      <div className="stats-grid">
        <div className="stat-card stat-card-primary">
          <i className="fas fa-file-invoice-dollar stat-icon"></i>
          <div className="stat-value">{totalLoans}</div>
          <div className="stat-label">ټول قرضې</div>
        </div>
        
        <div className="stat-card stat-card-success">
          <i className="fas fa-money-bill-wave stat-icon"></i>
          <div className="stat-value">{totalAmount.toFixed(2)} AFN</div>
          <div className="stat-label">ټول پیسې</div>
        </div>
        
        <div className="stat-card stat-card-warning">
          <i className="fas fa-hand-holding-usd stat-icon"></i>
          <div className="stat-value">{collectedAmount.toFixed(2)} AFN</div>
          <div className="stat-label">ترلاسه شوي پیسې</div>
        </div>
        
        <div className="stat-card stat-card-danger">
          <i className="fas fa-credit-card stat-icon"></i>
          <div className="stat-value">{remainingAmount.toFixed(2)} AFN</div>
          <div className="stat-label">پاتې پیسې</div>
        </div>
      </div>
      
      <div className="card">
        <h3><i className="fas fa-cog"></i> د راپور تنظیمات</h3>
        <div className="form-row">
          <div className="form-col">
            <div className="form-group">
              <label htmlFor="reportType">د راپور ډول</label>
              <select 
                id="reportType"
                value={reportType} 
                onChange={handleReportTypeChange}
                title="د راپور ډول انتخاب کړئ"
                aria-label="د راپور ډول"
              >
                <option value="daily">ورځنی راپور</option>
                <option value="monthly">میاشتنی راپور</option>
                <option value="yearly">کلنی راپور</option>
                <option value="custom">دودیز راپور</option>
              </select>
            </div>
          </div>
          <div className="form-col">
            <div className="form-group">
              <label htmlFor="reportDate">نیټه</label>
              <input 
                id="reportDate"
                type="date" 
                value={reportDate} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setReportDate(e.target.value)}
                title="د راپور نیټه"
                aria-label="د راپور نیټه"
              />
            </div>
          </div>
        </div>
        
        {showCustomRange && (
          <div className="form-row">
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="startDate">له نیټې</label>
                <input 
                  id="startDate"
                  type="date" 
                  value={startDate} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)}
                  title="د پیل نیټه"
                  aria-label="د پیل نیټه"
                />
              </div>
            </div>
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="endDate">تر نیټې</label>
                <input 
                  id="endDate"
                  type="date" 
                  value={endDate} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEndDate(e.target.value)}
                  title="د پای نیټه"
                  aria-label="د پای نیټه"
                />
              </div>
            </div>
          </div>
        )}
        
        <button className="success" onClick={() => alert('راپور جوړول...')}>
          <i className="fas fa-chart-bar"></i> راپور جوړ کړئ
        </button>
      </div>
    </div>
  )
}

export default Reports