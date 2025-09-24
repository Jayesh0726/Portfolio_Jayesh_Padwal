import React from 'react'
import gsap, { Power1, Power2, Power4 } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';
import * as THREE from "three";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";


const componentsOfLeft1 = [
  { name: "Node.js", image: "./Images/Node.js_logo.svg" },
  { name: "Tailwindcss", image: "./Images/tailwind-css-2.svg" },
  { name: "Express.js", image: "./Images/Express.svg" },
  { name: "MongoDb", image: "./Images/mongodb-original.svg" },
];
const componentsOfLeft2 = [
  { name: "React.js", image: "./Images/React-icon.svg" },
  { name: "Next.js", image: "./Images/Next.js.jfif" },
  { name: "Socket.io", image: "./Images/socket.io.jfif" },
  { name: "Java", image: "./Images/java.png" },
];
const componentsOfRight1 = [
  { name: "Docker", image: "./Images/docker.jfif" },
  { name: "Kafka", image: "./Images/kafka.jfif" },
  { name: "Postman", image: "./Images/postman.jfif" },
  { name: "Redis", image: "./Images/redis.png" },
];
const componentsOfRight2 = [
  { name: "Git", image: "./Images/Git.svg" },
  { name: "Javascript", image: "./Images/jsLogo.png" },
  { name: "Gsap", image: "./Images/gsap.png" },
  { name: "Typescript", image: "./Images/TypeScript.jpeg" },
];

const renderSkillRow = (components: { name: string; image: string; }[], repeat = 3) => {
  const repeated = Array(repeat).fill(components).flat();
  return repeated.map((component, idx) => (
    <div key={idx} className="flex items-center gap-5">
      <div className="w-[3.8rem] h-[3.8rem] overflow-hidden rounded-full bg-slate-100 p-2 flex justify-center items-center">
        <img className="object-cover object-center" src={component.image} alt={`${component.name}-icon`} />
      </div>
      <h1>{component.name}</h1>
    </div>
  ));
};
gsap.registerPlugin(ScrollTrigger);
function Home() {
  const homeRef = useRef<HTMLDivElement>(null);
  const threePlaneRef = useRef<HTMLDivElement>(null);
  // gsap.registerPlugin(ScrollTrigger, useGSAP);
  // const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const world = {
  geoPlane: {
    width: 400,
    height: 400,
    widthSegments: 50,
    heightSegments: 50,
  },
};

function generatePlane() {
  plane.geometry.dispose();

  plane.geometry = new THREE.PlaneGeometry(
    world.geoPlane.width,
    world.geoPlane.height,
    world.geoPlane.widthSegments,
    world.geoPlane.heightSegments
  );

  const positionAttr = plane.geometry.attributes.position as THREE.BufferAttribute | undefined;
  if (!positionAttr) return;

  const array = positionAttr.array as Float32Array;
  const randomValues: number[] = [];
  // iterate in steps of 3 (x, y, z) and ensure indices are in-bounds
  for (let i = 0; i < array.length; i += 3) {
    // ensure we have a complete triplet available
    if (i + 2 >= array.length) break;

    const x = array[i] ?? 0;
    const y = array[i + 1] ?? 0;
    const z = array[i + 2] ?? 0;

    array[i] = x + (Math.random() - 0.5) * 3;
    array[i + 1] = y + (Math.random() - 0.5) * 3;
    array[i + 2] = z + (Math.random() - 0.5) * 5;

    // push a random value for each channel so randomValues matches array length
    randomValues.push(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2);
  }

  // store custom properties using a loose cast to avoid type errors
  (positionAttr as any).randomsValues = randomValues;
  (positionAttr as any).originalposition = positionAttr.array;

  const colors: number[] = [];
  for (let i = 0; i < positionAttr.count; i++) {
    colors.push(0, 0.07, 1);
  }

  plane.geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(new Float32Array(colors), 3)
  );
}
const raycaster = new THREE.Raycaster();
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  innerWidth / innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(devicePixelRatio);

const container = document.querySelector("#threePlane");
if (container instanceof HTMLElement) {
  container.appendChild(renderer.domElement);
} else {
  console.warn('Element with id "threePlane" not found - renderer DOM element not appended.');
}

camera.position.z = 50;

const geometry = new THREE.PlaneGeometry(
  world.geoPlane.width,
  world.geoPlane.height,
  world.geoPlane.widthSegments,
  world.geoPlane.heightSegments
);
const material = new THREE.MeshPhongMaterial({
  side: THREE.DoubleSide,
  flatShading: true,
  vertexColors: true,
});
const plane = new THREE.Mesh(geometry, material);
scene.add(plane);

generatePlane();

const Light = new THREE.DirectionalLight(0xffffff, 1);
Light.position.set(0, 1, 1);
scene.add(Light);

const backLight = new THREE.DirectionalLight(0xffffff, 1);
backLight.position.set(0, 0, -1);
scene.add(backLight);

const mouse = new THREE.Vector2(0, 0);
let frame = 0;

// update normalized mouse coordinates on move
window.addEventListener("mousemove", (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);

  // update raycaster from camera using normalized mouse
  raycaster.setFromCamera(mouse, camera);
  frame += 0.01;

  const positionAttr = plane.geometry.attributes.position as any | undefined;
  if (positionAttr && positionAttr.array) {
    const array = positionAttr.array as Float32Array;
    const originalposition = positionAttr.originalposition as Float32Array | undefined;
    const randomsValues = positionAttr.randomsValues as number[] | undefined;

    // ensure the additional custom properties exist before using them
    if (originalposition && randomsValues) {
      for (let i = 0; i < array.length; i += 3) {
        const origX = originalposition[i] ?? 0;
        const origY = originalposition[i + 1] ?? 0;
        const randX = randomsValues[i] ?? 0;
        const randY = randomsValues[i + 1] ?? 0;

        array[i] = origX + Math.cos(frame + randX) * 0.01;
        array[i + 1] = origY + Math.sin(frame + randY) * 0.01;
      }

      positionAttr.needsUpdate = true;
    }
  }

  const intersects = raycaster.intersectObject(plane);
  if (intersects.length > 0) {
    const intersection = intersects[0]!;
    // ensure the intersected object is treated as a Mesh so we can access geometry
    const mesh = intersection.object as THREE.Mesh;
    const geometry = mesh.geometry as THREE.BufferGeometry;
    const color = geometry?.attributes?.color as THREE.BufferAttribute | undefined;
    const face = intersection.face;
    if (!color || !face) {
      // required data missing, skip color update
    } else {
      // vertex 1
      color.setX(face.a, 0);
      color.setY(face.a, 0.278);
      color.setZ(face.a, 1);

      // vertex 2
      color.setX(face.b, 0);
      color.setY(face.b, 0.278);
      color.setZ(face.b, 1);

      // vertex 3
      color.setX(face.c, 0);
      color.setY(face.c, 0.278);
      color.setZ(face.c, 1);

      color.needsUpdate = true;

      const initialColor = {
        r: 0,
        g: 0.07,
        b: 1,
      };

      const hoverColor = {
        r: 0,
        g: 0.278,
        b: 1,
      };
      gsap.to(hoverColor, {
        r: initialColor.r,
        g: initialColor.g,
        b: initialColor.b,
        duration: 1,
        onUpdate: () => {
          // vertex 1
          color.setX(face.a, hoverColor.r);
          color.setY(face.a, hoverColor.g);
          color.setZ(face.a, hoverColor.b);

          // vertex 2
          color.setX(face.b, hoverColor.r);
          color.setY(face.b, hoverColor.g);
          color.setZ(face.b, hoverColor.b);

          // vertex 3
          color.setX(face.c, hoverColor.r);
          color.setY(face.c, hoverColor.g);
          color.setZ(face.c, hoverColor.b);

          color.needsUpdate = true;
        },
      });
    }
  }
}

animate();
gsap.set(threePlaneRef.current, { 
  clipPath: "circle(100% at 50% 50%)" 
});
gsap.set(".technicalSkills", { scale: 5 });
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: homeRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 2,
      pin: true,
    },
  });

  tl.to(
    threePlaneRef.current,
    {
       clipPath: "circle(0% at 50% 50%)",
      ease: "power2.out",
    },
    "a"
)
.to(
  ".technicalSkills",
  {
    scale: 1,
    ease: "power2.out",
  },
  "a"
)
.to(
  ".leftSlides",
  {
    xPercent: -10,
    stagger: 0.03,
    ease: "power4.out",
  },
  "b"
)
.to(
  ".rightSlides",
  {
    xPercent: 10,
    stagger: 0.03,
    ease: "power4.out",
  },
  "b"
);
}, []);


return (
    <div className='h-full w-[100vw] relative overflow-x-hidden'>
      <div ref={homeRef} id="Home" className="home w-[100vw] h-[100vh] relative">
        {/* Sticky only for .home section */}
        <div className="w-full sticky top-0 left-0">
          <div
            style={{
              clipPath: "circle(0% at 50% 50%)",
            } as React.CSSProperties & { [key: string]: string }}
            ref={threePlaneRef}
            id="threePlane"
            className="z-30 absolute top-0 left-0 w-screen h-screen m-0 p-0 overflow-hidden"
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center ">
              <div className="Name text-white text-2xl font-semibold tracking-widest left-20 top-96 uppercase font-myfont mb-7">
                Jayesh Padwal
              </div>
              <div className="text-slate-50 w-full font-mark-bold text-[10rem] leading-[8rem] font-extrabold uppercase">
                <div>Building</div>
                <div className="text-blue-500">Tomorrow's</div>
                <div className="text-blue-500">Web</div>
                <div>Today</div>
              </div>
            </div>
          </div>
          {/* Skills Section */}
          <div className="skills w-screen bg-slate-950 h-screen relative overflow-x-hidden">
            <div className="absolute left-1/2 -translate-x-1/2 top-32 font-mark-regular text-3xl tracking-widest uppercase font-extralight text-slate-200">
              Skills
            </div>
            <div className="technicalSkills absolute scale-[1] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-x-hidden">
              <div className="py-4 leftSlides1 leftSlides -translate-x-1/2 w-full font-mark-bold text-8xl flex items-center gap-5 text-slate-50 uppercase">
                {renderSkillRow(componentsOfLeft1)}
              </div>
              <div className="py-4 rightSlides1 rightSlides -translate-x-2/3 w-full font-mark-bold text-8xl flex items-center gap-5 text-slate-50 uppercase">
                {renderSkillRow(componentsOfRight1)}
              </div>
              <div className="py-4 leftSlides2 leftSlides -translate-x-1/4 w-full font-mark-bold text-8xl flex items-center gap-5 text-slate-50 uppercase">
                {renderSkillRow(componentsOfLeft2)}
              </div>
              <div className="py-4 rightSlides2 rightSlides -translate-x-3/4 w-full font-mark-bold text-8xl flex items-center gap-5 text-slate-50 uppercase">
                {renderSkillRow(componentsOfRight2)}
              </div>
            </div>
          </div>
        </div>
      </div>
    
    </div>
  )
}

export default Home
