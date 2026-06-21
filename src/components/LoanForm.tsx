import { useState } from 'react'
import type { Loan, LoanCondition } from '../types'

interface LoanFormProps {
  loans: Loan[];
  onAddLoan: (loan: Omit<Loan, 'id'>) => void;
  loanConditions: LoanCondition[];
  defaultProfitRate: number;
}

interface FormData {
  customerName: string;
  fatherName: string;
  customerPosition: string;
  customerPhone: string;
  itemType: string;
  itemDescription: string;
  principalAmount: string;
  profitRate: number;
  installments: string;
  paidAmount: number;
  notes: string;
}

interface CalculationResults {
  totalPrice: string;
  monthlyInstallment: string;
  totalProfit: string;
  remainingAmount: string;
}

const LoanForm = ({ onAddLoan, loanConditions, defaultProfitRate }: LoanFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    customerName: '',
    fatherName: '',
    customerPosition: '',
    customerPhone: '',
    itemType: '',
    itemDescription: '',
    principalAmount: '',
    profitRate: defaultProfitRate,
    installments: '',
    paidAmount: 0,
    notes: ''
  })
  
  const [calculationResults, setCalculationResults] = useState<CalculationResults | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
    
    // د قرضې حساب کول د بدلون وروسته
    setTimeout(() => calculateLoan(), 0)
  }

  // د قرضې د اصل قیمت بدلون سره د شرایطو تطبیق
  const handlePrincipalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const principal = parseFloat(value) || 0
    const condition = loanConditions.find(c => principal >= c.min && principal <= c.max)
    
    if (condition) {
      setFormData(prev => ({
        ...prev,
        principalAmount: value,
        profitRate: condition.profitRate
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        principalAmount: value
      }))
    }
    
    setTimeout(() => calculateLoan(), 0)
  }

  // د قرضه حساب کول
  const calculateLoan = () => {
    const principal = parseFloat(formData.principalAmount) || 0
    const profitRate = formData.profitRate || 0
    const installments = parseInt(formData.installments) || 1
    const paidAmount = formData.paidAmount || 0
    
    if (principal > 0 && installments > 0) {
      const totalProfit = principal * profitRate / 100
      const totalPrice = principal + totalProfit
      const monthlyInstallment = totalPrice / installments
      const remainingAmount = totalPrice - paidAmount
      
      setCalculationResults({
        totalPrice: totalPrice.toFixed(2),
        monthlyInstallment: monthlyInstallment.toFixed(2),
        totalProfit: totalProfit.toFixed(2),
        remainingAmount: remainingAmount.toFixed(2)
      })
    } else {
      setCalculationResults(null)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const principal = parseFloat(formData.principalAmount)
    const condition = loanConditions.find(c => principal >= c.min && principal <= c.max)
    const installments = parseInt(formData.installments)
    
    if (condition && installments > condition.installments) {
      alert(`د ${principal} AFN لپاره د قسطونو اعظمي شمېر ${condition.installments} دی.`)
      return
    }
    
    const totalProfit = principal * formData.profitRate / 100
    const totalPrice = principal + totalProfit
    const monthlyInstallment = totalPrice / installments
    const paidAmount = formData.paidAmount || 0
    const remainingAmount = totalPrice - paidAmount
    
    const newLoan = {
      customerName: formData.customerName,
      fatherName: formData.fatherName,
      customerPosition: formData.customerPosition,
      customerPhone: formData.customerPhone,
      itemType: formData.itemType,
      itemDescription: formData.itemDescription,
      principalAmount: principal,
      profitRate: formData.profitRate,
      installments: installments,
      paidAmount: paidAmount,
      remainingAmount: remainingAmount,
      totalPrice: totalPrice,
      totalProfit: totalProfit,
      monthlyInstallment: monthlyInstallment,
      notes: formData.notes,
      date: new Date().toLocaleDateString('ps-AF')
    }
    
    onAddLoan(newLoan)
    
    // فورم ریسټ کول
    setFormData({
      customerName: '',
      fatherName: '',
      customerPosition: '',
      customerPhone: '',
      itemType: '',
      itemDescription: '',
      principalAmount: '',
      profitRate: defaultProfitRate,
      installments: '',
      paidAmount: 0,
      notes: ''
    })
    setCalculationResults(null)
    
    alert('قرضه په بریالیتوب سره ثبت شوه!')
  }

  const handleReset = () => {
    setFormData({
      customerName: '',
      fatherName: '',
      customerPosition: '',
      customerPhone: '',
      itemType: '',
      itemDescription: '',
      principalAmount: '',
      profitRate: defaultProfitRate,
      installments: '',
      paidAmount: 0,
      notes: ''
    })
    setCalculationResults(null)
  }

  return (
    <div>
      <h2><i className="fas fa-plus-circle"></i> د نوي قرضه ثبت فورم</h2>
      
      <div className="card">
        <form onSubmit={handleSubmit}>
          <h3><i className="fas fa-user"></i> د مشتری معلومات</h3>
          <div className="form-row">
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="customerName">نوم</label>
                <input 
                  type="text" 
                  id="customerName" 
                  name="customerName"
                  value={formData.customerName} 
                  onChange={handleChange} 
                  required 
                  placeholder="د مشتری بشپړ نوم"
                  title="د مشتری بشپړ نوم"
                  aria-label="د مشتری نوم"
                />
              </div>
            </div>
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="fatherName">د پلار نوم</label>
                <input 
                  type="text" 
                  id="fatherName" 
                  name="fatherName"
                  value={formData.fatherName} 
                  onChange={handleChange} 
                  placeholder="د پلار نوم"
                  title="د پلار نوم"
                  aria-label="د پلار نوم"
                />
              </div>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="customerPosition">موقعیت</label>
                <input 
                  type="text" 
                  id="customerPosition" 
                  name="customerPosition"
                  value={formData.customerPosition} 
                  onChange={handleChange} 
                  placeholder="د کار موقعیت"
                  title="د کار موقعیت"
                  aria-label="د کار موقعیت"
                />
              </div>
            </div>
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="customerPhone">د اړیکې شمیره</label>
                <input 
                  type="tel" 
                  id="customerPhone" 
                  name="customerPhone"
                  value={formData.customerPhone} 
                  onChange={handleChange} 
                  placeholder="۰۷۰۰۱۲۳۴۵۶"
                  title="د اړیکې شمیره"
                  aria-label="د اړیکې شمیره"
                />
              </div>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="itemType">د جنس ډول</label>
                <select 
                  id="itemType" 
                  name="itemType"
                  value={formData.itemType} 
                  onChange={handleChange} 
                  required
                  title="د جنس ډول انتخاب کړئ"
                  aria-label="د جنس ډول"
                >
                  <option value="">-- انتخاب کړئ --</option>
                  <option value="موبایل">موبایل</option>
                  <option value="فرنیچر">فرنیچر</option>
                  <option value="کورنی وسایل">کورنی وسایل</option>
                  <option value="ماشین">ماشین</option>
                  <option value="نور">نور</option>
                </select>
              </div>
            </div>
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="itemDescription">د جنس تفصیل</label>
                <input 
                  type="text" 
                  id="itemDescription" 
                  name="itemDescription"
                  value={formData.itemDescription} 
                  onChange={handleChange} 
                  placeholder="د جنس تفصیلات"
                  title="د جنس تفصیلات"
                  aria-label="د جنس تفصیلات"
                />
              </div>
            </div>
          </div>
          
          <h3><i className="fas fa-file-invoice-dollar"></i> د قرضه معلومات</h3>
          <div className="form-row">
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="principalAmount">اصل قیمت (AFN)</label>
                <input 
                  type="number" 
                  id="principalAmount" 
                  name="principalAmount"
                  value={formData.principalAmount} 
                  onChange={handlePrincipalChange} 
                  required 
                  placeholder="لکه ۱۰۰۰۰"
                  title="د جنس اصلي قیمت"
                  aria-label="د جنس اصلي قیمت"
                />
              </div>
            </div>
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="profitRate">ګټه فیصدي (%)</label>
                <input 
                  type="number" 
                  id="profitRate" 
                  name="profitRate"
                  value={formData.profitRate} 
                  onChange={handleChange} 
                  readOnly 
                  title="د ګټې فیصدي"
                  aria-label="د ګټې فیصدي"
                />
              </div>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="installments">قسطونو شمېر</label>
                <input 
                  type="number" 
                  id="installments" 
                  name="installments"
                  value={formData.installments} 
                  onChange={handleChange} 
                  required 
                  placeholder="لکه ۶"
                  title="د قسطونو شمېر"
                  aria-label="د قسطونو شمېر"
                />
              </div>
            </div>
            <div className="form-col">
              <div className="form-group">
                <label htmlFor="paidAmount">تر اوسه ورکړل شوي پیسې (AFN)</label>
                <input 
                  type="number" 
                  id="paidAmount" 
                  name="paidAmount"
                  value={formData.paidAmount} 
                  onChange={handleChange} 
                  placeholder="لکه ۰"
                  title="تر اوسه ورکړل شوي پیسې"
                  aria-label="تر اوسه ورکړل شوي پیسې"
                />
              </div>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="notes">یادښت</label>
            <textarea 
              id="notes" 
              name="notes"
              rows={3} 
              value={formData.notes} 
              onChange={handleChange}
              placeholder="اضافي یادښتونه دلته ولیکئ"
              title="یادښت"
              aria-label="یادښت"
            ></textarea>
          </div>
          
          <button type="submit"><i className="fas fa-save"></i> قرضه ثبت کړئ</button>
          <button type="button" className="secondary" onClick={handleReset}>
            <i className="fas fa-eraser"></i> پاک کړئ
          </button>
        </form>
        
        {calculationResults && (
          <div className="calculation-results">
            <h3><i className="fas fa-calculator"></i> د قرضه حسابونه</h3>
            <div className="form-row">
              <div className="form-col">
                <div className="form-group">
                  <label>ټول قیمت (AFN)</label>
                  <input 
                    type="text" 
                    value={`${calculationResults.totalPrice} AFN`} 
                    readOnly 
                    className="calculation-input"
                    aria-label="ټول قیمت"
                  />
                </div>
              </div>
              <div className="form-col">
                <div className="form-group">
                  <label>میاشتنی قسط (AFN)</label>
                  <input 
                    type="text" 
                    value={`${calculationResults.monthlyInstallment} AFN`} 
                    readOnly 
                    className="calculation-input"
                    aria-label="میاشتنی قسط"
                  />
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-col">
                <div className="form-group">
                  <label>ټوله ګټه (AFN)</label>
                  <input 
                    type="text" 
                    value={`${calculationResults.totalProfit} AFN`} 
                    readOnly 
                    className="calculation-input"
                    aria-label="ټوله ګټه"
                  />
                </div>
              </div>
              <div className="form-col">
                <div className="form-group">
                  <label>پاتې پیسې (AFN)</label>
                  <input 
                    type="text" 
                    value={`${calculationResults.remainingAmount} AFN`} 
                    readOnly 
                    className="calculation-input"
                    aria-label="پاتې پیسې"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LoanForm