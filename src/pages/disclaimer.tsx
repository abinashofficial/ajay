import React, { useState, useEffect } from "react";

const DisclaimerModal: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("disclaimerAccepted");
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    // localStorage.setItem("disclaimerAccepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="disclaimer-overlay">
      <div className="disclaimer-box">
        <h2>Disclaimer</h2>

        <p>
The Bar Council of India does not permit advertisement or solicitation by advocates in any form or manner. By accessing this website, www.agdvocates.com, you acknowledge and confirm that you are seeking information relating to AG Advocates of your own accord and that there has been no form of solicitation, advertisement or inducement by AG Advocates or its members. The content of this website is for informational purposes only and should not be interpreted as soliciting or advertisement. No material/information provided on this website should be construed as legal advice. AG Advocates shall not be liable for consequences of any action taken by relying on the material/information provided on this website. The contents of this website are the intellectual property of AG Advocates.
        </p>



        <button onClick={handleAccept} className="accept-btn">
          I Accept & Proceed
        </button>
      </div>
    </div>
  );
};
export default DisclaimerModal;
