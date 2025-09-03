import React, { useRef, useEffect } from "react";
import gsap from "gsap";

function MyComponent() {
  const boxesRef = useRef([]);

  useEffect(() => {
    gsap.to(boxesRef.current, {
      x: 100,
      duration: 2,
      ease: "power3.out",
      stagger: 0.2, // Adds a delay between animations
    });
  }, []);

  return (
    <div>
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (boxesRef.current[i] = el)} // Store each ref in the array
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: "tomato",
            margin: "10px",
          }}
        >
          Box {i + 1}
        </div>
      ))}
    </div>
  );
}

export default MyComponent;
