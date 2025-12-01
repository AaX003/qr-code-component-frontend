import "../style/App.css";
import { useState } from "react";

// IMAGE
import img from "../assets/image-qr-code.png";

function QrComponent() {

  const [scanned, setScanned] = useState(false);

  return (
    <div className="container">
      <div className="qr-card-container">
          {/* QR CODE IMAGE */}
        <div className="img-wrapper">
          <img src={img} alt="QR Code Image"/>
        </div>

        <h1 className="title">
          Improve your front-end skills 
          by building projects
        </h1>
        <p className="subtitle">
          Scan the QR code to visit
          Frontend Mentor and take
          your coding skills to the
          next level.
        </p>

        <div className="qr-code-btn-wrapper">
          <button className={`${scanned ? "is-scanned" : "not-scanned"}`} onClick={() => setScanned(true)}>
            {scanned ? "Scanned!" : "Did you scan it?"}
          </button>
        </div>

        <div className="attribution">
          Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>. 
          Coded by <a href="https://github.com/AaX003" target="_blank">AXACODES</a>.
      </div>

      </div>
    </div>
  )
}

export default QrComponent
