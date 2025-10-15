import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
function Project() {
  // const frames: { currentIndex: number; maxIndex: number } = {
  //     currentIndex: 0,
  //     maxIndex: 72,
  //   };
  //   let preImageCounter: number = 0;
  // const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // const images: HTMLImageElement[] = [];
  // const canvas = canvasRef.current;
  // if (!canvas) return; // guard
  // const ctx = canvas.getContext("2d");
  // if (!ctx) return;

  // useGSAP(() => {

  //   const preLoader = () => {
  //     for (let i = 1; i <= frames.maxIndex; i++) {
  //       const img = new Image();
  //       const ImageUrl: string = `../../Frames/frame_${i
  //         .toString()
  //         .padStart(4, "0")}.jpg`;
  //       img.src = ImageUrl;
  //       console.log(img);
  //       preImageCounter++;
  //       img.onload = () => {
  //         if (preImageCounter === frames.maxIndex) {
  //           loadImage(frames.currentIndex);
  //           scrollAnimation();
  //         }
  //       };
  //       images.push(img);
  //     }
  //   };

  //   const loadImage = (index: number) => {
  //     if (index >= 1 && index <= frames.maxIndex) {
  //       const img: HTMLImageElement = images[index];
  //       if (!img) return;
  //       canvas.width = window.innerWidth;
  //       canvas.height = window.innerHeight;

  //       const scaleX = canvas.width / img.width;
  //       const scaleY = canvas.height / img.height;
  //       const scale = Math.max(scaleX, scaleY);

  //       const newHeight = img.height * scale;
  //       const newWidth = img.width * scale;

  //       const offSetX = (canvas.width - newWidth) / 2;
  //       const offSetY = (canvas.height - newHeight) / 2;

  //       ctx?.clearRect(0, 0, canvas.width, canvas.height);
  //       ctx.imageSmoothingEnabled = true;
  //       ctx.imageSmoothingQuality = "high";
  //       ctx?.drawImage(img, offSetX, offSetY, newWidth, newHeight);
  //       frames.currentIndex = index;
  //     }
  //   };

  //   function scrollAnimation() {
  //     let tl = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: "#Project",
  //         start: "top top",
  //         end: "bottom bottom",
  //         scrub: true,
  //         pin: true,
  //       },
  //     });

  //     tl.to(frames, {
  //       currentIndex: frames.maxIndex,
  //       onUpdate: () => {
  //         loadImage(Math.floor(frames.currentIndex));
  //       },
  //     });
  //   }
  //   preLoader();
  // }, []);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const projectRef = useRef<HTMLDivElement | null>(null);
  // Move frames ref outside useGSAP
  const frames = useRef({ currentIndex: 0, maxIndex: 72 });

  useGSAP(() => {
    let currentFrame = 0;
    const maxFrames = 72;
    let preImageCounter = 0;
    const images: HTMLImageElement[] = [];
    let allImagesLoaded: boolean = false;
    let scrollTl: gsap.core.Timeline | null = null;

    const preLoader = () => {
      // Fixed: Only initialize array once, don't use push
      for (let i = 0; i < maxFrames; i++) {
        const img = new Image();
        img.src = `../../Frames1/frame_${(i + 1)
          .toString()
          .padStart(4, "0")}.jpg`;

        img.onload = () => {
          preImageCounter++;
          console.log(`Loaded frame ${preImageCounter}/${maxFrames}`);

          if (preImageCounter === maxFrames) {
            console.log("All frames loaded:", images.length);
            allImagesLoaded = true;
            loadImage(0); // Load first frame

            // Small delay to ensure everything is ready
            setTimeout(() => {
              scrollAnimation();
            }, 100);
          }
        };

        img.onerror = (error) => {
          console.error(`Failed to load frame ${i + 1}:`, error);
          preImageCounter++;
          if (preImageCounter === maxFrames) {
            allImagesLoaded = true;
            setTimeout(() => {
              scrollAnimation();
            }, 100);
          }
        };

        // Fixed: Set the image at the correct index, don't push
        images[i] = img;
      }
    };

    const loadImage = (index: number) => {
      // Guard clause: ensure all images are loaded and index is valid
      if (!allImagesLoaded || index < 0 || index >= images.length) {
        console.log(
          `Cannot load image: allLoaded=${allImagesLoaded}, index=${index}, length=${images.length}`
        );
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) {
        console.log("Canvas not available");
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = images[index];
      // Additional check: ensure the specific image is loaded
      if (!img || !img.complete || img.naturalWidth === 0) {
        console.log(
          `Image ${index} not ready: exists=${!!img}, complete=${
            img?.complete
          }, width=${img?.naturalWidth}`
        );
        return;
      }

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const scaleX = canvas.width / img.width;
      const scaleY = canvas.height / img.height;
      const scale = Math.max(scaleX, scaleY);

      const newHeight = img.height * scale;
      const newWidth = img.width * scale;

      const offSetX = (canvas.width - newWidth) / 2;
      const offSetY = (canvas.height - newHeight) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, offSetX, offSetY, newWidth, newHeight);

      console.log(`Successfully rendered frame ${index}`);
    };

    function scrollAnimation() {
      if (!allImagesLoaded) {
        console.log("Images not loaded yet, skipping animation setup");
        return;
      }

      if (!projectRef.current) {
        console.error("Project ref not available");
        return;
      }

      console.log("Setting up scroll animation");

      // Kill any existing timeline
      if (scrollTl) {
        scrollTl.kill();
      }

      scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: projectRef.current,
          start: "top top", // Add end point
          end: "bottom bottom",
          scrub: 2, // Smooth scrubbing
          // pin: true, // Re-enable pin if needed
          anticipatePin: 1,
          refreshPriority: -1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            console.log("ScrollTrigger progress:", self.progress);
          },
        },
      });

      // Simplified approach: animate a dummy object and calculate frame in onUpdate
      scrollTl.to(
        { progress: 0 },
        {
          progress: 1,
          duration: 1,
          ease: "none",
          onUpdate: function () {
            const progress = this.progress();
            currentFrame = Math.round(progress * (maxFrames - 1));
            console.log(
              "Animation - Frame:",
              currentFrame,
              "Progress:",
              progress
            );

            if (currentFrame >= 0 && currentFrame < images.length) {
              loadImage(currentFrame);
            }
          },
        }
      );

      // Refresh ScrollTrigger
      ScrollTrigger.refresh();
    }

    preLoader();

    // Cleanup
    return () => {
      if (scrollTl) {
        scrollTl.kill();
      }
    };
  }, []);

  return (
    <div className="bg-[#010101] relative">
      <div className="mx-40 my-3 flex items-center justify-start gap-2 w-1/4">
        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
        <div className="font-mark-regular text-lg pl-2 uppercase text-white font-medium">
          Projects
        </div>
      </div>
      <div className="absolute top-0 left-0 w-full h-full z-20">
        <div className="h-screen w-full flex items-center mt-[18vh] justify-between">
          <div className="text"> text</div>
          <div
            style={{
              clipPath:
                "polygon(13.7% 100%, 100% 100%, 100% 29.29%, 100% 0%, 8.02% 0%, 4.01% 5.16%, 0% 10.33%, 0% 29.29%, 0% 70.71%, 8.02% 70.71%, 13.7% 77.43%, 13.7% 86.22%)",
            }}
            className="bg-amber-200 h-[80vh] w-[35vw] z-20"
          >
            ds
          </div>
        </div>
        <div className="h-screen w-screen flex items-center mt-[28vh] justify-between">
          <div
            style={{
              clipPath:
                "polygon(91.96% 100%, 97.95% 96.56%, 100% 89.96%, 100% 29.29%, 92.03% 29.29%, 87.87% 18.23%, 87.9% 0.12%, 0.04% 0%, 0% 29.29%, 0.04% 100%, 29.29% 100%)",
            }}
            className="bg-amber-200 h-[80vh] w-[35vw] z-20"
          >
            ds
          </div>
          <div className="text text-amber-50">text</div>
        </div>
        <div className="h-screen w-full flex items-center mt-[28vh] justify-between">
          <div className="text"> text</div>
          <div
            style={{
              clipPath:
                "polygon(13.7% 100%, 100% 100%, 100% 29.29%, 100% 0%, 8.02% 0%, 4.01% 5.16%, 0% 10.33%, 0% 29.29%, 0% 70.71%, 8.02% 70.71%, 13.7% 77.43%, 13.7% 86.22%)",
            }}
            className="bg-amber-200 h-[80vh] w-[35vw] z-20"
          >
            ds
          </div>
        </div>
        <div className="h-screen w-screen flex items-center mt-[28vh] justify-between">
          <div
            style={{
              clipPath:
                "polygon(91.96% 100%, 97.95% 96.56%, 100% 89.96%, 100% 29.29%, 92.03% 29.29%, 87.87% 18.23%, 87.9% 0.12%, 0.04% 0%, 0% 29.29%, 0.04% 100%, 29.29% 100%)",
            }}
            className="bg-amber-200 h-[80vh] w-[35vw] z-20"
          >
            ds
          </div>
          <div className="text text-amber-50">text</div>
        </div>
      </div>
      <div
        ref={projectRef}
        id="Project"
        className="projectsection relative w-screen h-[500vh] text-white"
      >
        <div className="sticky top-0 w-screen h-screen bg-gray-400">
          <canvas
            ref={canvasRef}
            className="w-full h-full overflow-x-hidden"
          ></canvas>
        </div>
      </div>
    </div>
  );
}

export default Project;
