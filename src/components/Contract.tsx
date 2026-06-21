import { useState } from 'react'
import type { Loan } from '../types'

interface ContractProps {
  loans: Loan[];
}

const Contract = ({ loans }: ContractProps) => {
  const [selectedLoanId, setSelectedLoanId] = useState<string>('')
  const [isEditing, setIsEditing] = useState<boolean>(false)
  
  const selectedLoan: Loan | undefined = loans.find((l: Loan) => l.id === parseInt(selectedLoanId))
  const [sellerAddress, setSellerAddress] = useState<string>('_________________________')
  const [sellerPhone, setSellerPhone] = useState<string>('_________________________')
  const [managerName, setManagerName] = useState<string>('_________________________')
  const [customerPosition, setCustomerPosition] = useState<string>('_________________________')
  const [customerAddress, setCustomerAddress] = useState<string>('_________________________')
  const [customerPhone, setCustomerPhone] = useState<string>('_________________________')
  const [installmentDate, setInstallmentDate] = useState<string>('_________________________')
  const [sellerSignature, setSellerSignature] = useState<string>('_________________________')
  const [customerSignature, setCustomerSignature] = useState<string>('_________________________')
  const [guarantor1, setGuarantor1] = useState<string>('_________________________')
  const [guarantor2, setGuarantor2] = useState<string>('_________________________')

  const handlePrint = (): void => {
    window.print()
  }

  return (
    <div>
      <h2><i className="fas fa-file-signature"></i> د مرابحه قرارداد</h2>
      
      <div className="card">
        <div className="form-group">
          <label htmlFor="contractLoanSelect">د قرضه انتخاب</label>
          <select 
            id="contractLoanSelect"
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
      
      <div className="edit-controls">
        <button onClick={() => setIsEditing(!isEditing)}>
          <i className="fas fa-edit"></i> {isEditing ? 'سمول پای ته ورساوه' : 'د قرارداد سمول'}
        </button>
      </div>
      
      {selectedLoan && (
        <div className="contract">
          <h2 className="contract-title">
            <i className="fas fa-file-contract"></i> د مرابحه قرارداد (Murabaha Agreement)
          </h2>
          
          <div className="contract-section">
            <p><strong>د تړون نېټه:</strong> {selectedLoan.date}</p>
            <p><strong>د تړون شمېره:</strong> MUR-{selectedLoan.id}</p>
          </div>
          
          <div className="contract-section">
            <h3><i className="fas fa-store"></i> د پلورونکي (بانک/مالی موسسه) معلومات:</h3>
            <p><strong>نوم:</strong> بدري مرابحه سیستم</p>
            
            <div className="form-field">
              <label htmlFor="sellerAddress">پسته:</label>
              {isEditing ? (
                <input 
                  id="sellerAddress"
                  type="text" 
                  value={sellerAddress} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSellerAddress(e.target.value)}
                  title="د پلورونکي پته"
                  aria-label="د پلورونکي پته"
                  placeholder="د پلورونکي پته"
                />
              ) : <p>{sellerAddress}</p>}
            </div>
            
            <div className="form-field">
              <label htmlFor="sellerPhone">ټلیفون:</label>
              {isEditing ? (
                <input 
                  id="sellerPhone"
                  type="text" 
                  value={sellerPhone} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSellerPhone(e.target.value)}
                  title="د پلورونکي تلیفون"
                  aria-label="د پلورونکي تلیفون"
                  placeholder="د پلورونکي تلیفون"
                />
              ) : <p>{sellerPhone}</p>}
            </div>
            
            <div className="form-field">
              <label htmlFor="managerName">د مدیر نوم:</label>
              {isEditing ? (
                <input 
                  id="managerName"
                  type="text" 
                  value={managerName} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setManagerName(e.target.value)}
                  title="د مدیر نوم"
                  aria-label="د مدیر نوم"
                  placeholder="د مدیر نوم"
                />
              ) : <p>{managerName}</p>}
            </div>
          </div>
          
          <div className="contract-section">
            <h3><i className="fas fa-user"></i> د پیرودونکي معلومات:</h3>
            <p><strong>نوم:</strong> {selectedLoan.customerName}</p>
            <p><strong>د پلار نوم:</strong> {selectedLoan.fatherName || '---'}</p>
            
            <div className="form-field">
              <label htmlFor="customerPosition">موقعیت:</label>
              {isEditing ? (
                <input 
                  id="customerPosition"
                  type="text" 
                  value={customerPosition} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomerPosition(e.target.value)}
                  title="د پیرودونکي موقعیت"
                  aria-label="د پیرودونکي موقعیت"
                  placeholder="د پیرودونکي موقعیت"
                />
              ) : <p>{customerPosition}</p>}
            </div>
            
            <div className="form-field">
              <label htmlFor="customerAddress">پسته:</label>
              {isEditing ? (
                <input 
                  id="customerAddress"
                  type="text" 
                  value={customerAddress} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomerAddress(e.target.value)}
                  title="د پیرودونکي پته"
                  aria-label="د پیرودونکي پته"
                  placeholder="د پیرودونکي پته"
                />
              ) : <p>{customerAddress}</p>}
            </div>
            
            <div className="form-field">
              <label htmlFor="customerPhone">ټلیفون:</label>
              {isEditing ? (
                <input 
                  id="customerPhone"
                  type="text" 
                  value={customerPhone} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomerPhone(e.target.value)}
                  title="د پیرودونکي تلیفون"
                  aria-label="د پیرودونکي تلیفون"
                  placeholder="د پیرودونکي تلیفون"
                />
              ) : <p>{customerPhone}</p>}
            </div>
          </div>
          
          <div className="contract-section">
            <h3><i className="fas fa-box"></i> د مال نوم او تفصیل</h3>
            <p><strong>نوم:</strong> {selectedLoan.itemType}</p>
            <p><strong>تفصیل:</strong> {selectedLoan.itemDescription || '---'}</p>
          </div>
          
          <div className="contract-section">
            <h3><i className="fas fa-money-bill-wave"></i> د اخیستلو قیمت (اصل قیمت)</h3>
            <p><strong>د مال اصلي قیمت:</strong> {selectedLoan.principalAmount.toFixed(2)} افغاني</p>
          </div>
          
          <div className="contract-section">
            <h3><i className="fas fa-chart-line"></i> د ګټې اندازه</h3>
            <p><strong>فیصدي:</strong> {selectedLoan.profitRate.toFixed(2)}%</p>
            <p><strong>مجموعي ګټه:</strong> {(selectedLoan.totalPrice - selectedLoan.principalAmount).toFixed(2)} افغاني</p>
          </div>
          
          <div className="contract-section">
            <h3><i className="fas fa-calendar-alt"></i> د قسطونو شمېر او مهالویش</h3>
            <p><strong>د قسطونو شمېر:</strong> {selectedLoan.installments}</p>
            <p><strong>د هر قسط اندازه:</strong> {selectedLoan.monthlyInstallment.toFixed(2)} افغاني</p>
            
            <div className="form-field">
              <label htmlFor="installmentDate">د قسطونو د ورکړې نيټي:</label>
              {isEditing ? (
                <input 
                  id="installmentDate"
                  type="text" 
                  value={installmentDate} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInstallmentDate(e.target.value)}
                  title="د قسطونو د ورکړې نیټه"
                  aria-label="د قسطونو د ورکړې نیټه"
                  placeholder="د قسطونو د ورکړې نیټه"
                />
              ) : <p>{installmentDate}</p>}
            </div>
          </div>
          
          <div className="contract-section">
            <h3><i className="fas fa-handshake"></i> اقرار لیک</h3>
            <p>زه ({selectedLoan.customerName})، د ({selectedLoan.fatherName || '---'}) زوی، په دې تصدیق کوم چې ما د پلانکي موسسه / کس څخه پورته یاد شوی مال په معلوم مقدار اخیستی دی او په ټاکل شویو قسطونو کې به یې په خپل وخت ادا کوم. که ما د دې قرارداد لیکلي اصولو او شرایطو خلاف عمل وکړ، نو د اسلامي شریعت مطابق ټولې پایلې منلو ته تیار یم.</p>
          </div>
          
          <div className="signature-area">
            <div className="signature-box">
              <p>د پلورونکي/بانک/مالی موسسه لاسلیک</p>
              {isEditing ? (
                <input 
                  type="text" 
                  value={sellerSignature} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSellerSignature(e.target.value)}
                  title="د پلورونکي لاسلیک"
                  aria-label="د پلورونکي لاسلیک"
                  placeholder="د پلورونکي لاسلیک"
                />
              ) : <p>{sellerSignature}</p>}
            </div>
            <div className="signature-box">
              <p>د پیرودونکي لاسلیک</p>
              {isEditing ? (
                <input 
                  type="text" 
                  value={customerSignature} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomerSignature(e.target.value)}
                  title="د پیرودونکي لاسلیک"
                  aria-label="د پیرودونکي لاسلیک"
                  placeholder="د پیرودونکي لاسلیک"
                />
              ) : <p>{customerSignature}</p>}
            </div>
          </div>
          
          <div className="signature-area">
            <div className="signature-box">
              <p>لومړی ضامن</p>
              {isEditing ? (
                <input 
                  type="text" 
                  value={guarantor1} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGuarantor1(e.target.value)}
                  title="لومړی ضامن"
                  aria-label="لومړی ضامن"
                  placeholder="لومړی ضامن"
                />
              ) : <p>{guarantor1}</p>}
            </div>
            <div className="signature-box">
              <p>دویم ضامن</p>
              {isEditing ? (
                <input 
                  type="text" 
                  value={guarantor2} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGuarantor2(e.target.value)}
                  title="دویم ضامن"
                  aria-label="دویم ضامن"
                  placeholder="دویم ضامن"
                />
              ) : <p>{guarantor2}</p>}
            </div>
          </div>
          
          <p className="contract-footer"><strong>نیټه:</strong> {selectedLoan.date}</p>
        </div>
      )}
      
      {selectedLoan && (
        <button className="print-btn" onClick={handlePrint}>
          <i className="fas fa-print"></i> قرارداد چاپ کړئ
        </button>
      )}
    </div>
  )
}

export default Contract