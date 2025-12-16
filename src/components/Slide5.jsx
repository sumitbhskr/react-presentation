export default function Slide5() {
  return (
    <section className="slide" data-slide="5">
      <div className="slide-content">
        <h2 className="slide-title">Key Findings from the Paper</h2>
        <div className="findings-grid">
          <div className="finding-card">
            <div className="finding-number">01</div>
            <h3>AI Performance</h3>
            <p>
              AI systems are matching or exceeding human expert performance in
              medical image-based diagnoses across multiple specialties.
            </p>
            <div className="example">
              <strong>Example:</strong> Diabetic retinopathy detection - 87%
              sensitivity, 90% specificity (FDA approved)
            </div>
          </div>
          <div className="finding-card">
            <div className="finding-number">02</div>
            <h3>Efficiency Gains</h3>
            <p>
              AI can dramatically reduce time for repetitive tasks, with some
              applications showing up to 90% time reduction.
            </p>
            <div className="example">
              <strong>Example:</strong> InnerEye technology reduces radiotherapy
              planning time by 90%
            </div>
          </div>
          <div className="finding-card">
            <div className="finding-number">03</div>
            <h3>Drug Discovery</h3>
            <p>
              AI breakthroughs like AlphaFold are revolutionizing drug discovery
              by solving complex protein folding challenges.
            </p>
            <div className="example">
              <strong>Example:</strong> AlphaFold solved 50-year-old protein
              structure prediction challenge
            </div>
          </div>
          <div className="finding-card">
            <div className="finding-number">04</div>
            <h3>Implementation Gap</h3>
            <p>
              Despite significant focus, AI adoption in clinical practice
              remains limited, with many products still in design/development
              stage.
            </p>
            <div className="example">
              <strong>Challenge:</strong> Need for human-centered,
              problem-driven approaches
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
