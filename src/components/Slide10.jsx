export default function Slide10() {
  return (
    <section class="slide" data-slide="10">
      <div class="slide-content">
        <h2 class="slide-title">Dataset Description</h2>
        <div class="dataset-overview">
          <div class="dataset-intro">
            <h3>Multimodal Healthcare Data</h3>
            <p class="lead-text">
              AI systems leverage increasingly available multimodal data sources
              for comprehensive analysis.
            </p>
          </div>
          <div class="dataset-types">
            <div class="dataset-card">
              <h4>📊 Clinical Data</h4>
              <ul>
                <li>Electronic health records</li>
                <li>Patient medical history</li>
                <li>Treatment outcomes</li>
                <li>Longitudinal data</li>
              </ul>
            </div>
            <div class="dataset-card">
              <h4>🖼️ Imaging Data</h4>
              <ul>
                <li>X-rays (chest, dental)</li>
                <li>Retinal fundus photographs</li>
                <li>CT and MRI scans</li>
                <li>Pathology slides</li>
              </ul>
            </div>
            <div class="dataset-card">
              <h4>🧬 Genomic Data</h4>
              <ul>
                <li>DNA sequences</li>
                <li>Proteomic profiles</li>
                <li>Metabolomic data</li>
                <li>Phenotypic information</li>
              </ul>
            </div>
            <div class="dataset-card">
              <h4>📱 Behavioral Data</h4>
              <ul>
                <li>Wearable device data</li>
                <li>IoT health monitoring</li>
                <li>Patient-reported outcomes</li>
                <li>Activity patterns</li>
              </ul>
            </div>
          </div>
          <div class="dataset-challenges">
            <h3>Key Characteristics & Challenges</h3>
            <div class="challenge-grid">
              <div class="challenge-item">
                <span class="challenge-icon">⚠️</span>
                <p>
                  Data is often <strong>siloed and inconsistent</strong>
                </p>
              </div>
              <div class="challenge-item">
                <span class="challenge-icon">🔒</span>
                <p>
                  Highly <strong>sensitive</strong> requiring robust privacy
                  protection
                </p>
              </div>
              <div class="challenge-item">
                <span class="challenge-icon">🎯</span>
                <p>
                  Not always <strong>optimized for ML</strong> development
                </p>
              </div>
              <div class="challenge-item">
                <span class="challenge-icon">📈</span>
                <p>
                  Cloud computing enables <strong>large-scale analysis</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
