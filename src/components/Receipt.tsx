import { useState } from 'react'
import type { Loan } from '../types'

interface ReceiptProps {
  loans: Loan[];
}

const Receipt = ({ loans }: ReceiptProps) => {
  const [selectedLoanId, setSelectedLoanId] = useState<string>('')
  const selectedLoan: Loan | undefined = loans.find((l: Loan) => l.id === parseInt(selectedLoanId))

  const handlePrint = (): void => {
    window.print()
  }

  return (
    <div>
      <h2><i className="fas fa-receipt"></i> د خرڅلاو رسید (Sales Receipt)</h2>
      
      <div className="card">
        <div className="form-group">
          <label htmlFor="receiptLoanSelect">د قرضه انتخاب</label>
          <select 
            id="receiptLoanSelect"
            value={selectedLoanId} 
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedLoanId(e.target.value)}
            title="د قرضه انتخاب"
            aria-label="د قرضه انتخاب"
          >
            <option value="">-- د قرضه انتخاب کړئ --</option>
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
          <div className="receipt">
            <h2 className="receipt-title">
              <i className="fas fa-receipt"></i> د خرڅلاو رسید (Sales Receipt)
            </h2>
            
            <div className="receipt-item">
              <span className="receipt-label">تاریخ:</span>
              <span>{selectedLoan.date}</span>
            </div>
            
            <div className="receipt-message">
              <p>زه (بدري مرابحه سیستم)، یادونه کوم چې لاندی جنس مې په ({selectedLoan.customerName}) خرڅ کړی دی:</p>
            </div>
            
            <div className="receipt-item">
              <span className="receipt-label">جنس نوم:</span>
              <span>{selectedLoan.itemType}</span>
            </div>
            
            <div className="receipt-item">
              <span className="receipt-label">تفصیل:</span>
              <span>{selectedLoan.itemDescription || '---'}</span>
            </div>
            
            <div className="receipt-item">
              <span className="receipt-label">اصل قیمت:</span>
              <span>{selectedLoan.principalAmount.toFixed(2)} افغاني</span>
            </div>
            
            <div className="receipt-item">
              <span className="receipt-label">ګټه:</span>
              <span>{(selectedLoan.totalPrice - selectedLoan.principalAmount).toFixed(2)} افغاني ({selectedLoan.profitRate.toFixed(2)}%)</span>
            </div>
            
            <div className="receipt-item">
              <span className="receipt-label">ټول قیمت:</span>
              <span>{selectedLoan.totalPrice.toFixed(2)} افغاني</span>
            </div>
            
            <div className="receipt-signatures">
              <div className="receipt-item">
                <span className="receipt-label">دکاندار امضاء:</span>
                <span>_________________________</span>
              </div>
              
              <div className="receipt-item">
                <span className="receipt-label">د پیرودونکي امضاء:</span>
                <span>_________________________</span>
              </div>
            </div>
          </div>
          
          <button className="print-btn" onClick={handlePrint}>
            <i className="fas fa-print"></i> رسید چاپ کړئ
          </button>
        </>
      )}
    </div>
  )
}

export default Receipt