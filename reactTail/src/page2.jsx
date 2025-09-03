import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function page2() {
  useEffect(() => {
    gsap.set(".page3animate", { opacity: 0 });
    gsap.to(".page3animate", {
      opacity: 1,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".page3animate", // Start animation when this element enters the viewport
        start: "top 80%", // Start the animation when the element reaches 80% of the viewport height
        end: "bottom 20%", // End when it reaches 20% from the bottom
        scroller: "body", // Set the scroller element
        toggleActions: "play none none reverse", // Play animation on enter, reverse on leave
      },
      // scrollTrigger: {
      //   scroller: "body",
      //   markers: true,
      // },
    });
  });

  return (
    <>
      {/* page 2 */}
      <div className="page2 text-green-950  h-screen w-full relative  flex items-center gap-24">
        <div className="h-full w-1/2 flex items-center justify-center flex-col  text-green-950 gap-3">
          <p className=" w-full text-5xl font-sans ml-20 pl-28 font-extrabold leading-10 uppercase">
            Curious...by name, by <br />
            nature
          </p>
          <p className="  w-1/2 mr-20 text-xl  font-medium leading-7">
            It’s what inspires us to whip up, throw together, tear, shake, and
            break the rules – on a mission to redefine food for a new
            generation.
          </p>
        </div>
        {/* <img src="" alt="" /> */}
        <img
          className=" pr-16 h-80 w-2/5  "
          src="https://eat-curious.com/wp-content/uploads/2022/12/home-3.svg"
          alt="image"
        />
      </div>
      {/* page 2 par 1 */}
      <div className="page2_1 h-screen w-full sticky bottom-0 flex items-center justify-around pr-36">
        <img
          className="pr-16 h-3/5 w-3/5 "
          src="https://eat-curious.com/wp-content/uploads/2022/12/home-5.svg"
          alt="image"
        />
        <div className="h-full w-1/2 flex items-center justify-center flex-col text-green-950  relative">
          <p className="w-full text-4xl  font-extrabold leading-10 uppercase absolute ">
            Inspiring good through <br /> tasty goodness
          </p>
          <p className="w-4/5 text-xl font-thin leading-7 absolute left-0 bottom-56">
            We’re here to inspire discovery and tempt everyone to <br /> eat
            more plants. Because we care about the future –<br /> yours, ours
            and the planet’s.
          </p>
        </div>
      </div>
      {/* page2 part 2 */}
      <div className="page2_2 h-screen w-full bg-green-300 sticky bottom-0 flex items-center justify-center">
        <div className="h-full w-1/2 flex items-center justify-center flex-col text-green-950  relative ">
          <p className="w-full h-24 text-4xl font-black leading-10 uppercase absolute ">
            Powered by positivity
          </p>
          <p className="w-4/5 text-xl font-thin leading-7 absolute left-0 bottom-72">
            We’re not crusading or going up against an industry.
            <br /> We’re for; for flavour, for fun, for what’s possible.
          </p>
        </div>
        <img
          className="pr-16 h-4/5 w-2/5 "
          src="https://eat-curious.com/wp-content/uploads/2022/12/home-7.svg"
          alt="image"
        />
      </div>
      {/* page2 part 3 */}
      <div className="page2_3 h-screen w-full sticky  bottom-0 bg-green-950 flex items-center justify-center">
        <img
          className="pr-16 h-3/5 w-3/5 "
          src="https://eat-curious.com/wp-content/uploads/2022/12/home-4.svg"
          alt="image"
        />
        <div className="h-full w-1/2 flex items-center justify-center flex-col text-white  relative">
          <p className="w-full text-4xl  font-extrabold leading-10 uppercase absolute ">
            Flavoursome food for everyone
          </p>
          <p className="w-full text-xl font-thin leading-7 absolute left-0 bottom-64">
            Our curious creations are made for vegans and meat-eaters alike.
            <br /> Because meat-free doesn’t mean flavour free.
          </p>
        </div>
      </div>
      {/* page 3 */}
      <div className=" px-10 py-10 h-screen w-full bg-white flex items-center text-green-950  flex-col">
        <h1 className="page3animate text-center text-4xl font-serif font-extrabold uppercase  ">
          Features & <br />
          Benefits
        </h1>
        <div className=" w-full h-3/4 flex items-center justify-center gap-2 ">
          <div className="page3animate w-3/12 bg-transparent h-4/5 px-3 py-5 flex items-center justify-center flex-col">
            <img
              className=""
              src="https://eat-curious.com/wp-content/uploads/2022/12/home-9.png"
              alt="img"
            />
            <h1 className="text-3xl uppercase mt-16 font-normal">
              Plant based
            </h1>
            <p className="leading-6 text-center text-xl font-normal mt-2">
              Plant-protein yumminess, suitable for everyone.
            </p>
          </div>
          <div className="page3animate w-3/12 bg-transparent h-4/5 px-3 py-5 flex items-center justify-center flex-col">
            <img
              className=""
              src="https://eat-curious.com/wp-content/uploads/2022/12/home-11.png"
              alt="img"
            />
            <h1 className="text-3xl uppercase mt-16 font-normal">
              Real ingredients
            </h1>
            <p className="leading-6 text-center text-xl font-normal mt-2">
              If we don’t know exactly what an ingredient is, we don’t include
              it.{" "}
            </p>
          </div>
          <div className="page3animate w-3/12 bg-transparent h-4/5 px-3 py-5 flex items-center justify-center flex-col">
            <img
              className=""
              src="https://eat-curious.com/wp-content/uploads/2022/12/home-12.png"
              alt="img"
            />
            <h1 className="text-3xl uppercase mt-16 font-normal">
              unreal texture
            </h1>
            <p className="leading-6 text-center text-xl font-normal mt-2">
              It’s not meat. No really, it’s not!{" "}
            </p>
          </div>
          <div className="page3animate w-3/12 bg-transparent h-4/5 px-3 py-5 flex items-center justify-center flex-col">
            <img
              className=""
              src="https://eat-curious.com/wp-content/uploads/2022/12/home-10.png"
              alt="img"
            />
            <h1 className="text-3xl uppercase mt-16 font-normal">
              Bland is banned
            </h1>
            <p className="leading-6 text-center text-xl font-normal mt-2">
              Foodies unite, because here flavour rules.{" "}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export default page2;
