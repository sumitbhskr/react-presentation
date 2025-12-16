
export default 
function Slide2() {
  return (
    <>
      <section className="slide" data-slide="2">
        <div className="slide-content">
          <h2 className="slide-title">Introduction</h2>
          <div className="content-grid">
            <div className="content-box highlight-box">
              <h3>The Healthcare Challenge</h3>
              <p>
                Healthcare systems worldwide face significant challenges in
                achieving the <strong>quadruple aim</strong>:
              </p>
              <ul className="feature-list">
                <li>Improve population health</li>
                <li>Enhance patient experience</li>
                <li>Improve caregiver experience</li>
                <li>Reduce rising costs of care</li>
              </ul>
            </div>
            <div className="content-box">
              <h3>Current Context</h3>
              <p>
                Against the backdrop of the global pandemic, healthcare systems
                are challenged to both <strong>'perform'</strong> and{" "}
                <strong>'transform'</strong> at scale.
              </p>
              <div className="stat-highlight">
                <span className="stat-number">250,000</span>
                <span className="stat-label">
                  NHS staff shortage by 2030 (UK)
                </span>
              </div>
              <div className="stat-highlight">
                <span className="stat-number">18M</span>
                <span className="stat-label">
                  Global healthcare worker deficit by 2030
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}