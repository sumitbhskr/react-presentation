import { useState } from "react";
import Slide1 from "./components/Slide1";
import Slide2 from "./components/Slide2";
import Slide3 from "./components/Slide3";
import Slide4 from "./components/Slide4";
import Slide5 from "./components/Slide5";
import Slide6 from "./components/Slide6";
import Slide7 from "./components/Slide7";
import Slide8 from "./components/Slide8";
import Slide9 from "./components/Slide9";
import Slide10 from "./components/Slide10";
import Slide11 from "./components/Slide11";
import Slide12 from "./components/Slide12";
import Slide13 from "./components/Slide13";
import Slide14 from "./components/Slide14";
import Slide15 from "./components/Slide15";
import Slide16 from "./components/Slide16";
import Slide17 from "./components/Slide17";
import Slide18 from "./components/Slide18";
import Slide19 from "./components/Slide19";
import "./styles.css";

function App() {
  const [curSlide, setCurSlide] = useState(1);

  const nextSlide = () => {
    setCurSlide((cur) => {
      if (curSlide >= 19) return 1;
      return cur + 1;
    });
  };
  const previousSlide = () => {
    setCurSlide((cur) => {
      if (curSlide === 1) return 19;
      return cur - 1;
    });
  };

  return (
    <>
      <div className="progress-bar"></div>

      <nav className="navigation">
        <button
          className="nav-btn prev-btn"
          onClick={previousSlide}
          // disabled={curSlide === 1}
        >
          ←
        </button>
        <span className="slide-counter">
          <span id="current">{curSlide}</span> / <span id="total">19</span>
        </span>
        <button
          className="nav-btn next-btn"
          onClick={nextSlide}
          // disabled={curSlide === 19}
        >
          →
        </button>
        {/* <button
            className="nav-btn fullscreen-btn"
            onClick="toggleFullscreen()"
            title="Fullscreen (F key)"
          >
            ⛶
          </button> */}
      </nav>

      {/* <div id="fullscreen-prompt" className="fullscreen-prompt">
          <div className="prompt-content">
            <h2>🎯 Presentation Mode</h2>
            <p>For the best experience, view this presentation in fullscreen.</p>
            <button className="prompt-btn" onclick="enterFullscreenAndClose()">
              Enter Fullscreen
            </button>
            <button className="prompt-btn-secondary" onclick="closePrompt()">
              Continue Anyway
            </button>
          </div>
        </div> */}

      <div className="slides-container">
        {curSlide === 1 && <Slide1 />}
        {curSlide === 2 && <Slide2 />}
        {curSlide === 3 && <Slide3 />}
        {curSlide === 4 && <Slide4 />}
        {curSlide === 5 && <Slide5 />}
        {curSlide === 6 && <Slide6 />}
        {curSlide === 7 && <Slide7 />}
        {curSlide === 8 && <Slide8 />}
        {curSlide === 9 && <Slide9 />}
        {curSlide === 10 && <Slide10 />}
        {curSlide === 11 && <Slide11 />}
        {curSlide === 12 && <Slide12 />}
        {curSlide === 13 && <Slide13 />}
        {curSlide === 14 && <Slide14 />}
        {curSlide === 15 && <Slide15 />}
        {curSlide === 16 && <Slide16 />}
        {curSlide === 17 && <Slide17 />}
        {curSlide === 18 && <Slide18 />}
        {curSlide === 19 && <Slide19 />}
      </div>
    </>
  );
}

export default App;
