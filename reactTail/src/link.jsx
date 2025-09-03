import React, { useEffect } from "react";

const FontAwesomeLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
    document.head.appendChild(link);

    return () => {
      // Cleanup the link on unmount
      document.head.removeChild(link);
    };
  }, []);

  return null; // This component doesn't render anything visible
};

export default FontAwesomeLoader;
