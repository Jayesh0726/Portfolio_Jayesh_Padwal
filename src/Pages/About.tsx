import { useRef } from "react";
import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { useGSAP } from "@gsap/react";

// gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const aboutme = aboutRef.current;

    function textAnimation(text: HTMLElement | null) {
      if (!text) return;

      let char = new SplitType(text, { types: "chars,words" });

      gsap.from(char.chars, {
        scrollTrigger: {
          trigger: text,
          start: "top 70%",
          end: "bottom 75%",
          scrub: true,
        },
        opacity: 0.3,
        stagger: 0.1,
      });
    }

    textAnimation(aboutme);
  }, [aboutRef]);
  
  return (
    <>
    <div className="w-[100vw] h-[90vh] bg-gradient-to-b from-slate-950 via-slate-950 to-[#010101] relative text-white overflow-x-hidden">
          <div className="mx-40 my-3 flex items-center justify-start gap-2 w-1/4">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <div className="font-mark-regular text-lg pl-2 uppercase font-medium">
              About Me
            </div>
          </div>
          
          <div
            className="lighteffect overflow-x-hidden h-32 w-32 rounded-full bg-blue-500 absolute left-[38%] top-[70%] translate-x-[-50%] translate-y-[-50%] blur-[90px]"
          ></div>

          <div
          ref={aboutRef}
            className="aboutMe mx-40 mt-20 text-8xl leading-[5.3rem] font-mark-bold tracking-tighter pt-8"
          >
            I'm a
            <span className="text-blue-500">full-stack developer</span> passionate
            about transforming ideas into interactive digital experiences. With
            a year of diving into tech, I blend artistry with code to create
            beautiful and functional web applications.
          </div>
        </div>

    </>
  )
}


