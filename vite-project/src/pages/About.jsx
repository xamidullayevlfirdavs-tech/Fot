function About() {
  return (
    <div className="container section">
      <span className="section-kicker">BIZ HAQIMIZDA</span>
      <h1 className="page-title">FOTMOB — Professional futbol madaniyati</h1>
      <p className="page-lead">
        FOTMOB 2024-yilda O'zbekistondagi futbol ishqibozlari va professional o'yinchilar uchun
        sifatli, original sport jihozlarini yetkazib berish maqsadida tashkil etilgan.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <strong>5 000+</strong>
          <span className="muted">Mamnun mijozlar</span>
        </div>
        <div className="stat-card">
          <strong>100%</strong>
          <span className="muted">Original kafolat</span>
        </div>
        <div className="stat-card">
          <strong>24 soat</strong>
          <span className="muted">Tezkor yetkazib berish</span>
        </div>
      </div>
    </div>
  );
}

export default About;