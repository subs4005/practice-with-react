import React, { useEffect } from "react";
import gsap from "gsap";

function frontpage() {
  useEffect(() => {
    gsap.to(".scaling", {
      y: 150,
      opacity: 1,
      duration: 1,
      // ease: 'power3.out',
      // scaling: 1,
      stagger: 0.2, // Adds a delay between animations
      // repeat: -1,
      // yoyo: true,
      scale: 1,
    });
  }, []);

  return (
    <>
      <div
        className="page1  w-full text-9xl  font-extrabold
       text-white text-center flex justify-items-start items-center
        flex-col leading-8 pb-20 relative bg-green-950"
      >
        <h1 className="scaling scale-0 flex items-center  justify-center relative top-0 ">
          <span className="">MEAT</span>
          <span className="">-</span>
          <span className="">FREE</span>
        </h1>
        <div className="">
          <img
            className="absolute top-20"
            src="https://eat-curious.com/wp-content/themes/eat-curious/img/squiggle1.svg"
            alt=""
          />
          <img
            className="absolute left-1/3 top-1/3"
            src="https://eat-curious.com/wp-content/themes/eat-curious/img/squiggle3.svg"
            alt=""
          />
          <img
            className="absolute right-1/3 top-1/3"
            src="https://eat-curious.com/wp-content/themes/eat-curious/img/squiggle2.svg"
            alt=""
          />
        </div>
        <img
          className="scaling scale-0 h-96 w-96 z-20 "
          src="https://eat-curious.com/wp-content/uploads/2023/07/Afro-Fusion-Spice-Bowl-1024x1024.png"
          alt="image"
        />
        <h1 className="scaling scale-0 uppercase z-30 -mt-6">your mind</h1>
      </div>
      <div className="footer h-16 w-full  uppercase fixed font-extrabold text-green-950 bottom-0 flex items-center justify-center ">
        <div className="moving-text">
          <div className="text-con">
            <h1>100% Plant Based</h1>
            <h1>Free From 14 Main Allergens</h1>
            <h1>Packed With Flavour</h1>
          </div>
          <div className="text-con">
            <h1>100% Plant Based</h1>
            <h1>Free From 14 Main Allergens</h1>
            <h1>Packed With Flavour</h1>
          </div>
          <div className="text-con">
            <h1>100% Plant Based</h1>
            <h1>Free From 14 Main Allergens</h1>
            <h1>Packed With Flavour</h1>
          </div>
        </div>
      </div>
    </>
  );
}
export default frontpage;
