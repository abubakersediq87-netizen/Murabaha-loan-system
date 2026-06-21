const Conditions = () => {
  const conditions = [
    { min: 0, max: 10000, installments: 5, profitRate: 12 },
    { min: 10001, max: 20000, installments: 6, profitRate: 12 },
    { min: 20001, max: 30000, installments: 8, profitRate: 12 },
    { min: 30001, max: 50000, installments: 10, profitRate: 10 },
    { min: 50001, max: 999999999, installments: 12, profitRate: 8 }
  ]

  return (
    <div>
      <h2><i className="fas fa-file-contract"></i> د مرابحه قرضه شرایط</h2>
      
      <div className="card">
        <div className="contract-section">
          <h3><i className="fas fa-gavel"></i> عمومي شرطونه</h3>
          <ul className="conditions-list">
            <li>د مرابحه معاملې لپاره فیصدي د قرضې د اندازې په اساس ټاکل کېږي.</li>
            <li>د قسطونو اعظمي شمېر د پور په اندازه پورې اړه لري.</li>
            <li>د قسطونو مدت کمېدای شي (مشتري کولای شي ژر پرېکړه وکړي)، خو د ټاکل شوي حد نه زیاتېدای نه شي.</li>
            <li>که مشتری غواړي ژر پور خلاص کړي، اجازه لري چې د ټاکل شوي اعظمي وخت نه مخکې ټول قسطونه ورکړي.</li>
          </ul>
        </div>
        
        <div className="contract-section">
          <h3><i className="fas fa-money-check-alt"></i> د قسطونو وېش د پور پر اندازه</h3>
          
          {conditions.map((condition, index) => (
            <div key={index} className="condition-item">
              <h4>
                {index === 0 && 'له 0 – تر 10,000 افغانیو پورې'}
                {index === 1 && 'له 10,001 – تر 20,000 افغانیو پورې'}
                {index === 2 && 'له 20,001 – تر 30,000 افغانیو پورې'}
                {index === 3 && 'له 30,001 – تر 50,000 افغانیو پورې'}
                {index === 4 && 'له 50,001 افغانیو څخه پورته'}
              </h4>
              <ul className="conditions-list sub-list">
                <li>د قسطونو شمېر: 1 تر {condition.installments} قسطونو پورې</li>
                <li>فیصدي: {condition.profitRate}%</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Conditions