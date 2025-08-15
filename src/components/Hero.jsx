import { useEffect, useLayoutEffect, useRef, useState } from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3.mp4";
import video4 from "../assets/video4.mp4";
import Logo from "../assets/Logo.png";
import { GiPaperArrow } from "react-icons/gi";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [nextIndex, setNextIndex] = useState(1);
  const videoList = [video1, video2, video3, video4];
  const totalVideos = 4;
  const changeIndex = () => {
    setCurrentIndex((currentIndex + 1) % totalVideos);
    setNextIndex((currentIndex + 2) % totalVideos);
  };
  useLayoutEffect(() => {
    gsap.fromTo(
      "#video-frame",
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        scale: 1,
      },
      {
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        clipPath: "polygon(25% 17%, 28% 0, 82% 100%, 0% 100%)",
        duration: 1,
        scale: 0.8,
        scrollTrigger: {
          trigger: "#video-frame", // العنصر اللي هيشتغل عنده السكروول
          start: "center center", // إمتى يبدأ
          end: "+=800 center", // إمتى ينتهي
          scrub: 0.5, // يخلي الأنيميشن ماشي مع السكرول
        },
      }
    );
  }, []);

  const videoRef = useRef(null);
  const miniVideoRef = useRef(null);

  const runAnim = () => {
    if (!videoRef.current) return;
    gsap.killTweensOf(videoRef.current);
    gsap.fromTo(
      videoRef.current,
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
  };
  useLayoutEffect(() => {
    runAnim(); // يشتغل عند الـ reload وعلى كل تغيير
  }, [currentIndex]);

  // كل مرة يتغير الفيديو
  useEffect(() => {
    gsap.from(videoRef.current, {
      scale: 0.5,
      duration: 1,
    });
  }, [currentIndex]);

  useLayoutEffect(() => {
    gsap.fromTo(
      "#miniVideo",
      {
        scale: 0.5,
      },
      {
        scale: 1.6,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
      }
    );
  }, []);
  return (
    <div className="relative">
      <div
        id="video-frame"
        className="h-dvh w-screen bg-blue-100 flex justify-center items-center relative overflow-hidden"
      >
        {/* الفيديو الخلفي */}
        <div className="h-dvh w-screen z-0">
          <video
            muted
            loop
            autoPlay
            onLoadedData={runAnim}
            src={videoList[currentIndex]}
            className="h-dvh w-full object-cover object-center origin-center"
            ref={videoRef}
          ></video>
        </div>

        {/* الفيديو داخل clip-path */}
        <div
          id="mini-video"
          className="center-center absolute top-0 left-0 w-screen h-dvh z-10"
        >
          <div
            ref={miniVideoRef}
            onClick={changeIndex}
            id="miniVideo"
            className="rounded-2xl border-2 border-zinc-800 cursor-pointer w-[260px] h-[260px] overflow-hidden opacity-0 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-500"
          >
            <video
              muted
              src={videoList[nextIndex]}
              className="w-screen h-dvh object-cover object-center hover:scale-150 origin-center duration-500"
            ></video>
          </div>
          <div className="absolute top-0 left-0 mt-2 w-screen flex justify-center">
            <div className=" flex justify-between items-center w-[96%]">
              <div className="flex gap-2 items-center font-Marcellus bg-transparent rounded-xl h-fit">
                <img className="w-[60px]" src={Logo} alt="logo" />
                <button className="bg-white text-black rounded-2xl p-1 cursor-pointer flex items-center gap-1 hover:scale-[1.1] duration-500 our-btn text-sm">
                  Our Games{" "}
                  <GiPaperArrow className="our-icon duration-500 animate-bounce" />
                </button>
                <button className="bg-white text-black rounded-2xl p-1 cursor-pointer flex items-center gap-1 hover:scale-[1.1] duration-500 our-btn text-sm">
                  Our Store{" "}
                </button>
              </div>
              <nav className="font-Marcellus flex items-center justify-center gap-4">
                <Link
                  to={"/"}
                  className="text-white hover:bg-white hover:text-black p-1 duration-500 rounded-4xl"
                >
                  Basim
                </Link>
                <Link
                  to={"/"}
                  className="text-white hover:bg-white hover:text-black p-1 duration-500 rounded-4xl"
                >
                  Roshan
                </Link>
                <Link
                  to={"/"}
                  className="text-white hover:bg-white hover:text-black p-1 duration-500 rounded-4xl"
                >
                  Nehal
                </Link>
                <Link
                  to={"/"}
                  className="text-white hover:bg-white hover:text-black p-1 duration-500 rounded-4xl"
                >
                  About
                </Link>
                <Link
                  to={"/"}
                  className="text-white hover:bg-white hover:text-black p-1 duration-500 rounded-4xl"
                >
                  Contact
                </Link>
              </nav>
            </div>
            <div className="absolute left-8 mt-14">
              <h1 className="text-blue-100 font-black text-9xl tracking-[-10px]">
                MI<span className="font-Decorative ">R</span>A
                <span className="font-Decorative ">G</span>E
              </h1>
              <p>
                Let's try our Game , <br /> Be member of our Story
              </p>
              <button className="mt-4 px-4 py-2 bg-lime-200 text-black rounded-2xl p-1 cursor-pointer font-Marcellus  flex items-center gap-1 hover:scale-[1.1] duration-500 our-btn text-sm">
                Watch The Trailer
                <GiPaperArrow className="our-icon duration-500 animate-bounce" />
              </button>
            </div>
          </div>
          <h1 className="absolute z-[400] mix-blend-darken right-13 top-[420px] text-blue-100 font-black text-9xl tracking-[-10px]">
            G<span className="font-Decorative ">A</span>M
            <span className="font-Decorative ">E</span>S
          </h1>
        </div>
      </div>
      <h1 className="absolute bg-blacks mix-blend-soft-light right-10 top-[420px] text-black font-black text-9xl tracking-[-10px]">
        G<span className="font-Decorative ">A</span>M
        <span className="font-Decorative ">E</span>S
      </h1>
    </div>
  );
};

export default Hero;
