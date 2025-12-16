export default function Slide4() {
  return (
    <section className="slide" data-slide="4">
      <div className="slide-content">
        <h2 className="slide-title">Research Paper Overview</h2>
        <div className="overview-container">
          <div className="overview-section">
            <h3>📋 Paper Structure</h3>
            <ul className="styled-list">
              <li>Recent breakthroughs in AI healthcare applications</li>
              <li>Roadmap for building effective, reliable AI systems</li>
              <li>Future directions for AI-augmented healthcare</li>
            </ul>
          </div>
          <div className="overview-section">
            <h3>🎯 Key Focus Areas</h3>
            <div className="focus-tags">
              <span className="tag">Connected Care</span>
              <span className="tag">Precision Diagnostics</span>
              <span className="tag">Precision Therapeutics</span>
              <span className="tag">Precision Medicine</span>
            </div>
          </div>
          <div className="overview-section full-width">
            <h3>💡 Core Thesis</h3>
            <blockquote className="paper-quote">
              "AI is a powerful and disruptive area of computer science, with
              the potential to fundamentally transform the practice of medicine
              and the delivery of healthcare."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
