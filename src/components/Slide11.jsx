export default function Slide11() {
  return (
    <section class="slide" data-slide="11">
      <div class="slide-content">
        <h2 class="slide-title">Models & Algorithms Used</h2>
        <div class="algorithms-content">
          <div class="algo-intro">
            <p class="lead-text">
              AI in healthcare employs various subfields of machine learning,
              each with unique strengths and applications.
            </p>
          </div>
          <div class="algorithms-grid">
            <div class="algo-card">
              <h3>🎓 Supervised Learning</h3>
              <p class="algo-desc">Leverages labeled data for training</p>
              <div class="algo-example">
                <strong>Example:</strong> Using labeled X-ray images of known
                tumors to detect tumors in new images
              </div>
              <div class="algo-apps">
                <span class="app-tag">Image Classification</span>
                <span class="app-tag">Disease Detection</span>
              </div>
            </div>
            <div class="algo-card">
              <h3>🔍 Unsupervised Learning</h3>
              <p class="algo-desc">Extracts patterns from unlabeled data</p>
              <div class="algo-example">
                <strong>Example:</strong> Categorizing patients with similar
                symptoms to identify common causes
              </div>
              <div class="algo-apps">
                <span class="app-tag">Patient Clustering</span>
                <span class="app-tag">Pattern Discovery</span>
              </div>
            </div>
            <div class="algo-card">
              <h3>🎮 Reinforcement Learning</h3>
              <p class="algo-desc">Learns through trial and error</p>
              <div class="algo-example">
                <strong>Note:</strong> Major AI breakthroughs have been based on
                RL
              </div>
              <div class="algo-apps">
                <span class="app-tag">Treatment Optimization</span>
                <span class="app-tag">Strategy Development</span>
              </div>
            </div>
            <div class="algo-card highlight-algo">
              <h3>🧠 Deep Learning</h3>
              <p class="algo-desc">
                Multi-layered networks learning from vast examples
              </p>
              <div class="algo-example">
                <strong>Impact:</strong> Predominant method driving improvements
                in image and speech recognition
              </div>
              <div class="algo-apps">
                <span class="app-tag">Medical Imaging</span>
                <span class="app-tag">NLP</span>
                <span class="app-tag">Diagnostics</span>
              </div>
            </div>
          </div>
          <div class="algo-note">
            <h4>Key Insight</h4>
            <p>
              AI systems are <strong>dynamic and autonomous</strong>, learning
              and adapting as more data becomes available. However, they
              currently function as "signal translators" rather than reasoning
              engines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
