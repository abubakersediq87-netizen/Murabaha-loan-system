import { useState, useMemo } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title, PointElement, LineElement, Filler } from 'chart.js'
import { Doughnut, Bar, Line } from 'react-chartjs-2'
import type { Loan, Payment } from '../types'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title, PointElement, LineElement, Filler)

interface DashboardProps {
  loans: Loan[];
  payments: Payment[];
}

const Dashboard = ({ loans, payments }: DashboardProps) => {
  const [trendPeriod, setTrendPeriod] = useState<number>(6)

  // احصایې - د useMemo سره محاسبه کړئ ترڅو د useEffect اخطارونه حل شي
  const stats = useMemo(() => {
    const totalLoans = loans.length
    const activeLoans = loans.filter(loan => loan.remainingAmount > 0).length
    const totalProfit = loans.reduce((sum, loan) => sum + loan.totalProfit, 0)
    const yearlyProfit = loans.reduce((sum, loan) => sum + loan.totalProfit, 0)
    const monthlyProfit = yearlyProfit / 12
    const totalPaid = loans.reduce((sum, loan) => sum + loan.paidAmount, 0)
    const totalRemaining = loans.reduce((sum, loan) => sum + loan.remainingAmount, 0)
    
    // د نږدې او تیرو شویو قسطونو شمېرل
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const nextWeek = new Date()
    nextWeek.setDate(today.getDate() + 7)
    nextWeek.setHours(23, 59, 59, 999)
    
    let dueSoon = 0
    let overdue = 0
    
    loans.forEach(loan => {
      if (loan.remainingAmount > 0 && loan.startDate) {
        const startDate = new Date(loan.startDate)
        startDate.setHours(0, 0, 0, 0)
        
        for (let i = 1; i <= loan.installments; i++) {
          const dueDate = new Date(startDate)
          dueDate.setMonth(startDate.getMonth() + i)
          dueDate.setHours(0, 0, 0, 0)
          
          const isPaid = payments.some(p => p.loanId === loan.id && p.installmentNumber === i)
          if (!isPaid) {
            if (dueDate < today) {
              overdue++
            } else if (dueDate <= nextWeek) {
              dueSoon++
            }
          }
        }
      }
    })
    
    return {
      totalLoans,
      activeLoans,
      totalProfit,
      monthlyProfit,
      remainingAmount: totalRemaining,
      paidAmount: totalPaid,
      dueSoon,
      overdue
    }
  }, [loans, payments])

  // د قرضو د ډولونو لپاره ډاټا
  const getLoanTypesData = useMemo(() => {
    const loanTypes: { [key: string]: number } = {}
    loans.forEach(loan => {
      loanTypes[loan.itemType] = (loanTypes[loan.itemType] || 0) + 1
    })
    return {
      labels: Object.keys(loanTypes),
      datasets: [{
        data: Object.values(loanTypes),
        backgroundColor: ['#2c7be5', '#00a854', '#f6c343', '#e63757', '#6c757d', '#8e44ad', '#16a085', '#f39c12', '#d35400', '#7f8c8d'],
        borderWidth: 0
      }]
    }
  }, [loans])

  // د میاشتني عاید لپاره ډاټا
  const getMonthlyProfitData = useMemo(() => {
    const monthlyProfit: { [key: string]: number } = {}
    const last6Months: string[] = []
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date()
      date.setMonth(date.getMonth() - i)
      const monthKey = `${date.getFullYear()}/${date.getMonth() + 1}`
      last6Months.push(monthKey)
      monthlyProfit[monthKey] = 0
    }
    
    payments.forEach(payment => {
      const date = new Date(payment.date)
      const monthKey = `${date.getFullYear()}/${date.getMonth() + 1}`
      if (monthlyProfit[monthKey] !== undefined) {
        monthlyProfit[monthKey] += payment.amount
      }
    })
    
    return {
      labels: last6Months,
      datasets: [{
        label: 'عاید (AFN)',
        data: last6Months.map(month => monthlyProfit[month]),
        backgroundColor: '#00a854',
        borderRadius: 5
      }]
    }
  }, [payments])

  // د رجحان ډاټا
  const getTrendData = useMemo(() => {
    const monthlyLoans: { [key: string]: number } = {}
    const monthlyIncome: { [key: string]: number } = {}
    const lastMonths: string[] = []
    
    for (let i = trendPeriod - 1; i >= 0; i--) {
      const date = new Date()
      date.setMonth(date.getMonth() - i)
      const monthKey = `${date.getFullYear()}/${date.getMonth() + 1}`
      lastMonths.push(monthKey)
      monthlyLoans[monthKey] = 0
      monthlyIncome[monthKey] = 0
    }
    
    loans.forEach(loan => {
      const date = new Date(loan.date)
      const monthKey = `${date.getFullYear()}/${date.getMonth() + 1}`
      if (monthlyLoans[monthKey] !== undefined) {
        monthlyLoans[monthKey]++
      }
    })
    
    payments.forEach(payment => {
      const date = new Date(payment.date)
      const monthKey = `${date.getFullYear()}/${date.getMonth() + 1}`
      if (monthlyIncome[monthKey] !== undefined) {
        monthlyIncome[monthKey] += payment.amount
      }
    })
    
    return {
      labels: lastMonths,
      datasets: [
        {
          label: 'نوي قرضې',
          data: lastMonths.map(month => monthlyLoans[month]),
          borderColor: '#2c7be5',
          backgroundColor: 'rgba(44, 123, 229, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'عاید (AFN)',
          data: lastMonths.map(month => monthlyIncome[month]),
          borderColor: '#00a854',
          backgroundColor: 'rgba(0, 168, 84, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    }
  }, [loans, payments, trendPeriod])

  // د اعلاناتو لیست
  const getNotifications = useMemo(() => {
    const notifications: Array<{
      id: string;
      icon: string;
      title: string;
      description: string;
      type: string;
    }> = []
    
    // د تیرو شویو قسطونو اعلان
    if (stats.overdue > 0) {
      notifications.push({
        id: 'overdue',
        icon: 'fa-exclamation-triangle',
        title: `${stats.overdue} قسطونه نورې تېرې شوې دي`,
        description: 'د قسطونو د تادیې لپاره فوري اقدام وکړئ',
        type: 'danger'
      })
    }
    
    // د نږدې قسطونو اعلان
    if (stats.dueSoon > 0) {
      notifications.push({
        id: 'due-soon',
        icon: 'fa-clock',
        title: `${stats.dueSoon} قسطونه به ژر وخت تېر شي`,
        description: 'د قسطونو د وخت تېرېدو څخه د مخنیوي لپاره مشتریانو ته یادونه ورکړئ',
        type: 'warning'
      })
    }
    
    // د فعالو قرضو اعلان
    if (stats.activeLoans > 5) {
      notifications.push({
        id: 'active-loans',
        icon: 'fa-chart-line',
        title: `${stats.activeLoans} فعاله قرضې`,
        description: 'د قرضو د مدیریت لپاره منظم تعقیب ضروری دی',
        type: 'info'
      })
    }
    
    // د بریالیتوب اعلان
    if (notifications.length === 0) {
      notifications.push({
        id: 'success',
        icon: 'fa-check-circle',
        title: 'ټول قسطونه په وخت تادیې شوي دي',
        description: 'اوسمهال هیڅ ستونزه نشته',
        type: 'success'
      })
    }
    
    return notifications
  }, [stats])

  // د پروګرس فیصدي محاسبه
  const paidPercent = stats.totalLoans > 0 
    ? Math.round((stats.paidAmount / (stats.paidAmount + stats.remainingAmount)) * 100) 
    : 0

  return (
    <div className="dashboard">
      <h2><i className="fas fa-tachometer-alt"></i> سیستم ډشبورډ</h2>
      
      {/* د معلوماتو کارتونه */}
      <div className="info-cards">
        <div className="info-card">
          <div className="icon"><i className="fas fa-file-invoice-dollar"></i></div>
          <h3>ټول قرضې</h3>
          <div className="value">{stats.totalLoans}</div>
          <div className="sub-value">{stats.activeLoans} فعاله</div>
        </div>
        
        <div className="info-card success">
          <div className="icon"><i className="fas fa-chart-line"></i></div>
          <h3>ټول عاید</h3>
          <div className="value">{stats.totalProfit.toFixed(2)} AFN</div>
          <div className="sub-value">{stats.monthlyProfit.toFixed(2)} میاشتنی</div>
        </div>
        
        <div className="info-card">
          <div className="icon"><i className="fas fa-money-bill-wave"></i></div>
          <h3>پاتې پیسې</h3>
          <div className="value">{stats.remainingAmount.toFixed(2)} AFN</div>
          <div className="sub-value">{stats.paidAmount.toFixed(2)} تادیه شوي</div>
        </div>
        
        {stats.dueSoon > 0 && (
          <div className="info-card warning">
            <div className="icon"><i className="fas fa-clock"></i></div>
            <h3>نږدې قسطونه</h3>
            <div className="value">{stats.dueSoon}</div>
            <div className="sub-value">دا اونۍ</div>
          </div>
        )}
        
        {stats.overdue > 0 && (
          <div className="info-card danger">
            <div className="icon"><i className="fas fa-exclamation-triangle"></i></div>
            <h3>نورې تېرې شوې</h3>
            <div className="value">{stats.overdue}</div>
            <div className="sub-value">قسطونه</div>
          </div>
        )}
      </div>
      
      {/* د خبرتیاوو برخه */}
      {getNotifications.map(notification => (
        <div key={notification.id} className={`alert-card ${notification.type}`}>
          <i className={`fas ${notification.icon}`}></i>
          <div>
            <div className="notification-title">{notification.title}</div>
            <div className="notification-desc">{notification.description}</div>
          </div>
        </div>
      ))}
      
      {/* د ډشبورډ گرډ */}
      <div className="dashboard-grid">
        <div className="dashboard-main">
          {/* د رجحان ګراف */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title"><i className="fas fa-chart-line"></i> د قرضو او عاید رجحان</h3>
              <div className="chart-controls">
                <select 
                  value={trendPeriod} 
                  onChange={(e) => setTrendPeriod(Number(e.target.value))}
                  title="د رجحان موده انتخاب کړئ"
                  aria-label="د رجحان موده"
                >
                  <option value="3">وروستۍ 3 میاشتې</option>
                  <option value="6">وروستۍ 6 میاشتې</option>
                  <option value="12">وروستۍ 12 میاشتې</option>
                </select>
              </div>
            </div>
            <div className="chart-container">
              <Line data={getTrendData} options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } }
              }} />
            </div>
          </div>
          
          <div className="form-row">
            {/* د قرضو وېش ګراف */}
            <div className="form-col">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title"><i className="fas fa-chart-pie"></i> د قرضو وېش په ډول</h3>
                </div>
                <div className="chart-container">
                  <Doughnut data={getLoanTypesData} options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom' } }
                  }} />
                </div>
              </div>
            </div>
            
            {/* د میاشتني عاید ګراف */}
            <div className="form-col">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title"><i className="fas fa-chart-bar"></i> د میاشتني عاید</h3>
                </div>
                <div className="chart-container">
                  <Bar data={getMonthlyProfitData} options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: { y: { beginAtZero: true } }
                  }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="dashboard-sidebar">
          {/* د اعلاناتو کارت */}
          <div className="sidebar-card">
            <h3><i className="fas fa-bell"></i> اعلانات</h3>
            <ul className="notification-list">
              {getNotifications.map(notification => (
                <li key={notification.id} className="notification-item">
                  <div className={`notification-icon ${notification.type}`}>
                    <i className={`fas ${notification.icon}`}></i>
                  </div>
                  <div className="notification-content">
                    <div className="notification-title">{notification.title}</div>
                    <div className="notification-desc">{notification.description}</div>
                    <div className="notification-time">اوس</div>
                  </div>
                </li>
              ))}
              
              {loans.length > 0 && (
                <li className="notification-item">
                  <div className="notification-icon info">
                    <i className="fas fa-info-circle"></i>
                  </div>
                  <div className="notification-content">
                    <div className="notification-title">نوی قرضه ثبت شو</div>
                    <div className="notification-desc">
                      {loans[loans.length - 1].customerName} - {loans[loans.length - 1].itemType}
                    </div>
                    <div className="notification-time">{loans[loans.length - 1].date}</div>
                  </div>
                </li>
              )}
            </ul>
          </div>
          
          {/* د قرضو حالت کارت */}
          <div className="sidebar-card">
            <h3><i className="fas fa-tasks"></i> د قرضو حالت</h3>
            
            <div className="progress-container">
              <div className="progress-label">
                <span>تادیه شوي قسطونه</span>
                <span>{paidPercent}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${paidPercent}%` }}></div>
              </div>
            </div>
          </div>
          
          {/* د ګټورو لارښوونو کارت */}
          <div className="sidebar-card">
            <h3><i className="fas fa-lightbulb"></i> ګټورې لارښوونې</h3>
            <ul className="conditions-list">
              <li>د قسطونو د وخت تېرېدو څخه د مخنیوي لپاره مشتریانو ته یادونه ورکړئ.</li>
              <li>د نوي قرضې ثبتولو وړاندې د مشتری مالي وضعیت وڅیړئ.</li>
              <li>د قرارداد او رسید چاپ کړئ او یو کاپی یې مشتری ته ورکړئ.</li>
              <li>په منظم ډول د سیستم ډیټا صادر کړئ ترڅو د معلوماتو له لاسه ورکولو څخه مخنیوی شي.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard