export default 
function Slide3() {
  return (
    <section className="slide" data-slide="3">
      <div className="slide-content">
        <h2 className="slide-title">Problem Statement</h2>
        <div className="problem-grid">
          <div className="problem-card">
            <div className="icon">👥</div>
            <h3>Workforce Shortage</h3>
            <p>
              Aging populations and growing chronic disease burden are
              challenging healthcare delivery models globally.
            </p>
          </div>
          <div className="problem-card">
            <div className="icon">💰</div>
            <h3>Rising Costs</h3>
            <p>
              Healthcare costs continue to rise, requiring innovative solutions
              for sustainable, efficient care delivery.
            </p>
          </div>
          <div className="problem-card">
            <div className="icon">⚖️</div>
            <h3>Access Inequity</h3>
            <p>
              Significant inequities exist in access to quality healthcare,
              particularly in developing regions.
            </p>
          </div>
          <div className="problem-card">
            <div className="icon">🔄</div>
            <h3>System Transformation</h3>
            <p>
              Need to leverage real-world data-driven insights directly into
              patient care at scale.
            </p>
          </div>
        </div>
        <div className="solution-banner">
          <h3>The Solution: AI-Augmented Healthcare Systems</h3>
          <p>
            Artificial intelligence offers transformative potential to address
            these supply-and-demand challenges through intelligent automation
            and data-driven insights.
          </p>
        </div>
      </div>
    </section>
  );
}