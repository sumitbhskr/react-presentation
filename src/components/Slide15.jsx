export default function Slide15() {
  return (
    <section class="slide" data-slide="15">
      <div class="slide-content">
        <h2 class="slide-title">Challenges & Limitations</h2>
        <div class="challenges-grid">
          <div class="challenge-card">
            <div class="challenge-icon-large">🔧</div>
            <h3>Technical Challenges</h3>
            <ul class="challenge-list">
              <li>Data quality, access, and standardization</li>
              <li>Siloed and inconsistent healthcare data</li>
              <li>Integration with existing IT infrastructure</li>
              <li>AI lacks clinical intuition and "common sense"</li>
            </ul>
          </div>
          <div class="challenge-card">
            <div class="challenge-icon-large">🏥</div>
            <h3>Clinical & Operational</h3>
            <ul class="challenge-list">
              <li>Limited real-world adoption despite research</li>
              <li>Gap between lab performance and clinical utility</li>
              <li>Risk of disrupting clinical workflows</li>
              <li>Workforce adaptation and training needs</li>
            </ul>
          </div>
          <div class="challenge-card">
            <div class="challenge-icon-large">⚖️</div>
            <h3>Ethical & Regulatory</h3>
            <ul class="challenge-list">
              <li>Data privacy and security concerns</li>
              <li>Algorithmic bias and health equity</li>
              <li>Safety concerns and liability questions</li>
              <li>Regulatory uncertainty and evolving frameworks</li>
            </ul>
          </div>
          <div class="challenge-card">
            <div class="challenge-icon-large">💰</div>
            <h3>Economic Barriers</h3>
            <ul class="challenge-list">
              <li>High implementation costs</li>
              <li>Uncertain ROI timeline</li>
              <li>Reimbursement model gaps</li>
              <li>Difficulty quantifying economic value</li>
            </ul>
          </div>
        </div>
        <div class="critical-insight">
          <h3>Critical Insight</h3>
          <p>
            "Far too often there are attempts to force square pegs into round
            holes—finding healthcare problems to apply AI solutions to{" "}
            <strong>without due consideration to local context</strong>{" "}
            (clinical workflows, user needs, trust, safety, and ethical
            implications)."
          </p>
        </div>
      </div>
    </section>
  );
}
