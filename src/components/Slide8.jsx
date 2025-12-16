export default function Slide8(){
    return(
         <section class="slide" data-slide="8">
            <div class="slide-content">
                <h2 class="slide-title">System Architecture Framework</h2>
                <div class="architecture-diagram">
                    <div class="phase-container">
                        <div class="phase phase-1">
                            <div class="phase-header">Phase 1</div>
                            <h3>Design & Develop</h3>
                            <ul>
                                <li>Identify the right problem</li>
                                <li>Stakeholder engagement</li>
                                <li>Understand context & workflows</li>
                                <li>Ethical implications</li>
                                <li>Experimentation</li>
                            </ul>
                        </div>
                        <div class="arrow">→</div>
                        <div class="phase phase-2">
                            <div class="phase-header">Phase 2</div>
                            <h3>Evaluate & Validate</h3>
                            <ul>
                                <li>Statistical validity</li>
                                <li>Failure modes analysis</li>
                                <li>Clinical utility testing</li>
                                <li>Economic utility assessment</li>
                            </ul>
                        </div>
                    </div>
                    <div class="phase-container">
                        <div class="phase phase-3">
                            <div class="phase-header">Phase 3</div>
                            <h3>Diffuse & Scale</h3>
                            <ul>
                                <li>Development modality</li>
                                <li>Regulatory approvals</li>
                                <li>Model updates</li>
                                <li>Reimbursement & payment</li>
                            </ul>
                        </div>
                        <div class="arrow">→</div>
                        <div class="phase phase-4">
                            <div class="phase-header">Phase 4</div>
                            <h3>Monitor & Maintain</h3>
                            <ul>
                                <li>Post-market surveillance</li>
                                <li>Safety monitoring</li>
                                <li>Prospective performance</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="architecture-note">
                    <p><strong>Key Principle:</strong> This is an iterative, human-centered approach adapted from Wiens et al., Care, and Sendak frameworks.</p>
                </div>
            </div>
        </section>
    )
}