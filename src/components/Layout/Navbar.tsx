import React from "react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap, { Power2 } from "gsap";
import { CSSRulePlugin } from "gsap/CSSRulePlugin";
function Navbar() {
  gsap.registerPlugin(CSSRulePlugin);
  const pathSvg = useRef<SVGPathElement | null>(null);
  const menu = useRef<HTMLDivElement | null>(null);
  const toggleBtnOutline1 = useRef<HTMLDivElement | null>(null);
  const toggleBtnOutline2 = useRef<HTMLDivElement | null>(null);
  const hamburger = useRef<HTMLDivElement | null>(null);
  const Logo = useRef<HTMLImageElement | null>(null);
  const navTitle = useRef<HTMLParagraphElement | null>(null);
  const navSubTitle = useRef<HTMLParagraphElement | null>(null);
  const hamburgerSpan = useRef<HTMLDivElement | null>(null);
  const hamburgerBefore = useRef<HTMLSpanElement | null>(null);
  const menuItems1 = useRef<HTMLAnchorElement | null>(null);
  const menuItems2 = useRef<HTMLAnchorElement | null>(null);
  const menuItems3 = useRef<HTMLAnchorElement | null>(null);
  const menuItems4 = useRef<HTMLAnchorElement | null>(null);
  const menuItems5 = useRef<HTMLAnchorElement | null>(null);
  const toggleBtn = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    let spanBefore = CSSRulePlugin.getRule(".hamburger span::before");

    let tl = gsap.timeline({ paused: true });
    gsap.set(spanBefore, { backgroundColor: "#3b82f6" });
    gsap.set(pathSvg.current, { y: "-10vh" });
    gsap.set(spanBefore, { backgroundColor: "#f1f5f9" });
    gsap.set(menu.current, { visibility: "hidden" });
    function revealMenu() {
      revealMenuItems();

      if (toggleBtn.current) {
        toggleBtn.current.onclick = (e) => {
          e.preventDefault();
          hamburgerSpan.current?.classList.toggle("active");
          hamburgerBefore.current?.classList.toggle("active");
          tl.reversed(!tl.reversed());
        };
      }
    }
    revealMenu();
    function revealMenuItems() {
      const start = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
      const end = "M0 1005S175 995 500 995s500 5 500 5V0H0Z";

      const power2 = "power2.inOut";
      const power4 = "power4.inOut";
      // tl.to(Logo.current, 0.25, {opacity: 0, ease: power4});

      // tl.to(Logo.current, 0.25, {opacity: 1, ease: power4})
      tl.to(Logo.current, 0.1, {
        onComplete: () => {
          if (Logo.current) Logo.current.src = "../..//Images/Logo2.svg";
        },
        onReverseComplete: () => {
          if (Logo.current) Logo.current.src = "../..//Images/Logo.svg";
        },
      });
      tl.to(hamburger.current, 1.25, {
        marginTop: "-5px",
        x: -40,
        y: 40,
        ease: power2,
      });
      tl.to(
        [hamburgerSpan.current],
        1,
        { background: "#3b82f6", ease: power4 },
        "<"
      );
      tl.to(
        hamburgerBefore.current,
        1,
        { background: "#3b82f6", ease: power4 },
        "<"
      );
      
      tl.to(navTitle.current, 1, { color: "#3b82f6", ease: power4 }, "<");
      tl.to(navSubTitle.current, 1, { color: "#93c5fd", ease: power4 }, "<");
      tl.to(
        [toggleBtnOutline1.current, toggleBtnOutline2.current],
        1.25,
        {
          x: -40,
          y: 40,
          width: "140px",
          height: "140px",
          border: "1px solid #3b82f6",
          ease: power4,
        },
        "<"
      );
    
      // tl.to(pathSvg.current, 0.8, { attr: {d: start}, ease: Power2.easeIn}, "<").to(pathSvg.current, 0.8, { attr: {d: end}, ease: Power2.easeOut}, "-0.5");
      // tl.to(menu.current, 1, {visibility: 'visible'}, "-=0.5");
      tl.to(
        pathSvg.current,
        0.8,
        { attr: { d: start }, ease: "power2.easeIn" },
        "<"
      )
        .to(
          pathSvg.current,
          0.8,
          { attr: { d: end }, ease: "power2.easeOut" },
          "-=0.5"
        )
        .to(menu.current, 1, { visibility: "visible" }, "-=0.5");
      tl.to(
        [
          menuItems1.current,
          menuItems2.current,
          menuItems3.current,
          menuItems4.current,
          menuItems5.current,
        ],
        1,
        { top: 2, ease: "power3.out", stagger: { amount: 0.5 } },
        "-=1"
      ).reverse();
    }
  }, []);
  return (
    <div>
      <nav className="z-50 absolute top-0 w-screen ">
        <div className="fixed flex items-center mt-8 mx-6 z-50">
          <img
            ref={Logo}
            src="../..//Images/Logo.svg"
            className="h-16 fill-slate-500 z-50 "
          />
          <div className="z-50">
            <p
              ref={navTitle}
              className="text-lg font-bold text-slate-50 font-myfont leading-tight z-50"
            >
              Jayesh Padwal
            </p>
            <p
              ref={navSubTitle}
              className="font-myfont text-sm text-slate-300 z-50"
            >
              Full-Stack Developer
            </p>
          </div>
        </div>
        <div>
          <div
            ref={toggleBtn}
            id="toggle-button"
            className="btn fixed top-0 right-0 w-24 h-24 z-50 flex justify-center items-center mx-8 my-4 cursor-pointer"
          >
            <div
              style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
              ref={toggleBtnOutline1}
              className="btn-outline btn-outline1 absolute w-24 h-24 border border-slate-50 animate-morph z-50"
            ></div>
            <div
              style={{ borderRadius: "53% 47% 43% 57% / 51% 39% 61% 49%" }}
              ref={toggleBtnOutline2}
              className="btn-outline btn-outline2 absolute w-24 h-24 border border-slate-50 z-50"
            ></div>
            <div ref={hamburger} className="hamburger relative w-9 h-9 z-50">
              <span
                ref={hamburgerBefore}
                className="absolute top-1/2 w-7 -right-1 inline-block h-0.5 bg-slate-50 rounded-2xl -translate-y-1.5 transition-transform duration-300 [&.active]:-rotate-45 [&.active]:top-6 [&.active]:w-10"
              ></span>
              <span
                ref={hamburgerSpan}
                className="absolute top-1/2 w-10 h-0.5 bg-slate-50 -translate-y-1/2 rounded-2xl transition-transform duration-300 [&.active]:rotate-45"
              ></span>
            </div>
          </div>
        </div>

        <div
          ref={menu}
          className="menu fixed flex top-0 z-40 h-screen w-screen bg-transparent left-0"
        >
          <div className="primary-menu h-full flex flex-3 flex-col justify-center items-center">
            <div className="menu-container w-[70%] h-[50%] flex flex-col justify-between">
              <div className="wrapper text-blue-500 w-full h-full flex flex-col justify-between items-center">
                <div className='menu-item relative ml-30 after:absolute after:top-[70px] after:content-[""] after:w-[150%] after:h-[200%] after:bg-slate-50 my-0 mx-auto '>
                  <a
                    ref={menuItems1}
                    href="#"
                    className="relative top-16 uppercase text-3xl font-semibold"
                  >
                    <span className="font-myfont text-2xl mr-1.5">I </span>{" "}
                    <span className="font-myfont text-7xl ml-7 mr-1.5">
                      Index
                    </span>{" "}
                  </a>
                  <div className="menu-item-revealer"></div>
                </div>

                <div className='menu-item mt-5 ml-20 relative after:absolute after:top-[70px] after:content-[""] after:w-[150%] after:h-[200%] after:bg-slate-50 my-0 mx-auto '>
                  <a
                    ref={menuItems2}
                    href="#"
                    className="relative top-16 uppercase text-3xl font-semibold"
                  >
                    <span className="font-myfont text-2xl mr-1.5">II </span>{" "}
                    <span className="font-myfont text-7xl ml-7 mr-1.5">
                      {" "}
                      About
                    </span>{" "}
                  </a>
                  <div className="menu-item-revealer"></div>
                </div>

                <div className='menu-item mt-5 ml-30 relative after:absolute after:top-[70px] after:content-[""] after:w-[150%] after:h-[200%] after:bg-slate-50 my-0 mx-auto '>
                  <a
                    ref={menuItems3}
                    href="#"
                    className="relative top-16 uppercase text-3xl font-semibold"
                  >
                    <span className="font-myfont text-2xl mr-1.5">III </span>{" "}
                    <span className="font-myfont text-7xl ml-7 mr-1.5">
                      Project
                    </span>{" "}
                  </a>
                  <div className="menu-item-revealer"></div>
                </div>

                <div className='menu-item mt-5 ml-20 relative after:absolute after:top-[70px] after:content-[""] after:w-[150%] after:h-[200%] after:bg-slate-50 my-0 mx-auto '>
                  <a
                    ref={menuItems4}
                    href="#"
                    className="relative top-16 uppercase text-3xl font-semibold"
                  >
                    <span className="font-myfont text-2xl mr-1.5">IV </span>{" "}
                    <span className="font-myfont text-7xl ml-7 mr-1.5">
                      Experience
                    </span>{" "}
                  </a>
                  <div className="menu-item-revealer"></div>
                </div>
                <div className='menu-item  mt-5 ml-30 relative after:absolute after:top-[70px] after:content-[""] after:w-[150%] after:h-[200%] after:bg-slate-50 my-0 mx-auto '>
                  <a
                    ref={menuItems5}
                    href="#"
                    className="relative top-16 uppercase text-3xl font-semibold"
                  >
                    <span className="font-myfont text-2xl mr-1.5">V </span>{" "}
                    <span className="font-myfont text-7xl ml-7 mr-1.5">
                      {" "}
                      Contact
                    </span>{" "}
                  </a>
                  <div className="menu-item-revealer"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="overlay fixed w-full h-screen left-0 top-0 pointer-events-none z-30">
          <svg viewBox="0 0 1000 1000">
            <path
              ref={pathSvg}
              className="fill-slate-50 z-30"
              d="M0 2S175 1 500 1s500 1 500 1V0H0Z"
            ></path>
          </svg>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
