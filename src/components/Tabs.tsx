interface TabsProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}

const tabs = [
  { id: 'dashboard', label: 'ډشبورډ', icon: 'fa-tachometer-alt' },
  { id: 'loan-form', label: 'نوي قرضه ثبت', icon: 'fa-plus-circle' },
  { id: 'loan-list', label: 'د قرضو لیسټ', icon: 'fa-list' },
  { id: 'customer-loans', label: 'د مشتری قرضې', icon: 'fa-users' },
  { id: 'installments', label: 'د قسطونو مدیریت', icon: 'fa-calendar-alt' },
  { id: 'reports', label: 'راپورونه', icon: 'fa-chart-bar' },
  { id: 'conditions', label: 'شرایط', icon: 'fa-file-contract' },
  { id: 'settings', label: 'تنظیمات', icon: 'fa-cog' },
  { id: 'contract', label: 'قرارداد', icon: 'fa-file-signature' },
  { id: 'receipt', label: 'رسید', icon: 'fa-receipt' }
]

const Tabs = ({ activeTab, setActiveTab }: TabsProps) => {
  return (
    <div className="tabs-container">
      {tabs.map(tab => (
        <div
          key={tab.id}
          className={`tab-item ${activeTab === tab.id ? 'tab-item-active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <i className={`fas ${tab.icon}`}></i>
          {tab.label}
        </div>
      ))}
    </div>
  )
}

export default Tabs