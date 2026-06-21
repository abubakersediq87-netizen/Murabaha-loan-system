import { useState } from 'react'
import type { LoanCondition, SystemSettings } from '../types'

interface SettingsProps {
  loanConditions: LoanCondition[];
  setLoanConditions: (conditions: LoanCondition[]) => void;
  systemSettings: SystemSettings;
  setSystemSettings: (settings: SystemSettings) => void;
}

const Settings = ({ loanConditions, setLoanConditions, systemSettings, setSystemSettings }: SettingsProps) => {
  const [companyName, setCompanyName] = useState<string>(systemSettings.companyName)
  const [companyAddress, setCompanyAddress] = useState<string>(systemSettings.companyAddress)
  const [companyPhone, setCompanyPhone] = useState<string>(systemSettings.companyPhone)
  const [defaultProfitRate, setDefaultProfitRate] = useState<number>(systemSettings.defaultProfitRate)
  const [conditions, setConditions] = useState<LoanCondition[]>(loanConditions)

  const handleSaveSettings = (): void => {
    setSystemSettings({
      companyName,
      companyAddress,
      companyPhone,
      defaultProfitRate
    })
    setLoanConditions(conditions)
    alert('تنظیمات په بریالیتوب سره خوندي شول!')
  }

  const addCondition = (): void => {
    setConditions([...conditions, { min: 0, max: 0, installments: 1, profitRate: defaultProfitRate }])
  }

  const updateCondition = (index: number, field: keyof LoanCondition, value: string): void => {
    const newConditions = [...conditions]
    newConditions[index][field] = parseFloat(value)
    setConditions(newConditions)
  }

  const removeCondition = (index: number): void => {
    const newConditions = conditions.filter((_: LoanCondition, i: number) => i !== index)
    setConditions(newConditions)
  }

  return (
    <div>
      <h2><i className="fas fa-cog"></i> د شرایطو مدیریت</h2>
      
      <div className="card">
        <h3><i className="fas fa-sliders-h"></i> د قرضو شرایط تنظیم</h3>
        <div className="table-container">
          <table className="settings-table">
            <thead>
              <tr>
                <th>لږترلږه (AFN)</th>
                <th>زیاتره (AFN)</th>
                <th>د قسطونو شمېر</th>
                <th>ګټه فیصدي</th>
                <th>عمل</th>
              </tr>
            </thead>
            <tbody>
              {conditions.map((condition: LoanCondition, index: number) => (
                <tr key={index}>
                  <td>
                    <input 
                      type="number" 
                      value={condition.min} 
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCondition(index, 'min', e.target.value)}
                      title="لږترلږه اندازه"
                      aria-label="لږترلږه اندازه"
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      value={condition.max} 
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCondition(index, 'max', e.target.value)}
                      title="زیاته اندازه"
                      aria-label="زیاته اندازه"
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      value={condition.installments} 
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCondition(index, 'installments', e.target.value)}
                      title="د قسطونو شمېر"
                      aria-label="د قسطونو شمېر"
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      value={condition.profitRate} 
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCondition(index, 'profitRate', e.target.value)}
                      title="ګټه فیصدي"
                      aria-label="ګټه فیصدي"
                    />
                  </td>
                  <td>
                    <button className="danger" onClick={() => removeCondition(index)}>
                      <i className="fas fa-trash"></i> ړنګول
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="secondary" onClick={addCondition}>
          <i className="fas fa-plus"></i> نوی شرط اضافه کړئ
        </button>
      </div>
      
      <div className="card">
        <h3><i className="fas fa-building"></i> د سیستم تنظیمات</h3>
        <div className="form-row">
          <div className="form-col">
            <div className="form-group">
              <label htmlFor="companyName">د شرکت نوم</label>
              <input 
                id="companyName"
                type="text" 
                value={companyName} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCompanyName(e.target.value)}
                title="د شرکت نوم"
                aria-label="د شرکت نوم"
              />
            </div>
          </div>
          <div className="form-col">
            <div className="form-group">
              <label htmlFor="companyAddress">د شرکت پته</label>
              <input 
                id="companyAddress"
                type="text" 
                value={companyAddress} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCompanyAddress(e.target.value)}
                title="د شرکت پته"
                aria-label="د شرکت پته"
              />
            </div>
          </div>
        </div>
        <div className="form-row">
          <div className="form-col">
            <div className="form-group">
              <label htmlFor="companyPhone">د شرکت تلیفون</label>
              <input 
                id="companyPhone"
                type="text" 
                value={companyPhone} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCompanyPhone(e.target.value)}
                title="د شرکت تلیفون"
                aria-label="د شرکت تلیفون"
              />
            </div>
          </div>
          <div className="form-col">
            <div className="form-group">
              <label htmlFor="defaultProfitRate">اصلي ګټه فیصدي</label>
              <input 
                id="defaultProfitRate"
                type="number" 
                value={defaultProfitRate} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDefaultProfitRate(parseFloat(e.target.value))}
                title="اصلي ګټه فیصدي"
                aria-label="اصلي ګټه فیصدي"
              />
            </div>
          </div>
        </div>
      </div>
      
      <button onClick={handleSaveSettings}>
        <i className="fas fa-save"></i> تنظیمات خوندي کړئ
      </button>
    </div>
  )
}

export default Settings