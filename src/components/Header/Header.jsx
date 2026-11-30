import React from "react";
import { AllImages } from "../../utils/images";

const Header = () => {
  return (
    <div className="header">
      <span>Brindavan</span>
      <img src={AllImages.userIcon} alt="user" />
    </div>
  );
};

export default Header;
