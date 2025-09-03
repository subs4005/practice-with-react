import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function navbar() {
  const navbarRef = useRef(null);
  useEffect(() => {
    // Hide navbar on scroll down, show on scroll up
    ScrollTrigger.create({
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (self.direction === -1) {
          // Scrolling up
          gsap.to(navbarRef.current, {
            y: 0,
            duration: 0.3,
            ease: "power3.out",
          });
        } else {
          // Scrolling down
          gsap.to(navbarRef.current, {
            y: -100,
            duration: 0.3,
            ease: "power3.out",
          });
        }
      },
    });
  }, []);

  return (
    <>
      <div
        ref={navbarRef}
        className="navbar text-white font-sans  text-lg font-bold 
      h-20  w-full flex items-center justify-around fixed"
      >
        <h1>ABOUT</h1>
        <h1>PRODUCTS</h1>
        <h1 className="md:font-serif text-4xl text-center leading-8">
          Eat <br /> Curious
        </h1>
        <h1>RECIPES</h1>
        <h1 className="text-green-900 bg-pink-500 px-2 py-2 w-32 rounded-md flex items-center truncate gap-4">
          <span className="move">CONTACT US</span>
          <span className="move">CONTACT US</span>
        </h1>
      </div>
    </>
  );
}
export default navbar;
