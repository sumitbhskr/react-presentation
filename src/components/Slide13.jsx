export default function Slide13() {
  return (
    <section class="slide" data-slide="13">
      <div class="slide-content">
        <h2 class="slide-title">Experiments & Results</h2>
        <div class="results-container">
          <div class="results-intro">
            <h3>Proven AI Applications in Healthcare</h3>
            <p>
              Multiple studies demonstrate AI's ability to meet or exceed human
              expert performance
            </p>
          </div>
          <div class="results-grid">
            <div class="result-card success">
              <div class="result-header">
                <h4>Diabetic Retinopathy</h4>
                <span class="result-badge">FDA Approved</span>
              </div>
              <div class="result-metrics">
                <div class="metric">
                  <span class="metric-value">87%</span>
                  <span class="metric-label">Sensitivity</span>
                </div>
                <div class="metric">
                  <span class="metric-value">90%</span>
                  <span class="metric-label">Specificity</span>
                </div>
              </div>
              <p class="result-desc">
                IDx-DR system approved for Medicare reimbursement
              </p>
            </div>
            <div class="result-card success">
              <div class="result-header">
                <h4>Radiotherapy Planning</h4>
                <span class="result-badge">Clinical Use</span>
              </div>
              <div class="result-metrics">
                <div class="metric">
                  <span class="metric-value">90%</span>
                  <span class="metric-label">Time Reduction</span>
                </div>
              </div>
              <p class="result-desc">
                InnerEye technology dramatically reduces waiting times for
                cancer treatment
              </p>
            </div>
            <div class="result-card success">
              <div class="result-header">
                <h4>Pneumonia Detection</h4>
                <span class="result-badge">Research</span>
              </div>
              <p class="result-desc">
                CNN trained on chest X-rays outperformed radiologists in
                detecting pneumonia
              </p>
            </div>
            <div class="result-card success">
              <div class="result-header">
                <h4>Skin Cancer Classification</h4>
                <span class="result-badge">Research</span>
              </div>
              <p class="result-desc">
                CNN achieved dermatologist-level accuracy in classifying skin
                lesions
              </p>
            </div>
            <div class="result-card success">
              <div class="result-header">
                <h4>Breast Cancer Detection</h4>
                <span class="result-badge">Research</span>
              </div>
              <p class="result-desc">
                Lymph node metastasis detection performance comparable to
                pathologists
              </p>
            </div>
            <div class="result-card success">
              <div class="result-header">
                <h4>Heart Attack Diagnosis</h4>
                <span class="result-badge">Research</span>
              </div>
              <p class="result-desc">
                Deep learning algorithm performance comparable to cardiologists
              </p>
            </div>
          </div>
          <div class="validation-note">
            <h4>Global Validation</h4>
            <p>
              Studies across USA, Singapore, Thailand, and India demonstrate{" "}
              <strong>
                robust diagnostic performance and cost-effectiveness
              </strong>{" "}
              across diverse populations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
