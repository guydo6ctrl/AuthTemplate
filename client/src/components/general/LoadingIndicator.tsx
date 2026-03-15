import type { ReactNode } from "react";
import "../../styles/LoadingIndicator.css";

const LoadingIndicator = (): ReactNode => {
  return (
    <div className="loading-container">
      <div className="loader"></div>
    </div>
  );
};

export default LoadingIndicator;
