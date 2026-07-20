import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Home from "./Home";

// Register plugins
gsap.registerPlugin(useGSAP, ScrollTrigger);

const Agence = () => {
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]


  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        markers: true,
        start: "top 18%",
        end: "top -70%",
        pin: true,
        onUpdate:(elem) =>{
          let imageIndex;
          if(elem.progress<1){
            imageIndex = Math.floor(elem.progress * imageArray.length)
          }
          else{
            imageIndex  = imageArray.length - 1
          }
         imageRef.current.src = imageArray[imageIndex]
        }
      }
    })
  })

  return (
    <div className="parent  h-[700vh]">
      <div className="py-20">
        <div
          ref={imageDivRef}
          className="absolute overflow-hidden  lg:rounded-3xl rounded-xl  left-70"
        >
          <img
            ref={imageRef}
            className="h-56"
            src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
            alt="Profile"
          />
        </div>
      </div>

      <div className="relative">
        <div>
          <h1 className="text-[20vw] text-center uppercase leading-[17vw]">
            Soixan7e
            <br />
            Douze
          </h1>
        </div>

        <div className="font-semibold absolute left-175">
          <p className="text-xl">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            Notre curiosité
            <br />
            nourrit notre créativité. On
            <br />
            reste humbles et on dit non aux
            <br />
            gros egos, même le vôtre. Une
            <br />
            marque est vivante. Elle a des valeurs,
            <br />
            une personnalité, une histoire. Si on oublie ça,
            <br />
            on peut faire de bons chiffres à court terme,
            <br />
            mais on la tue à long terme.
            <br />
            C’est pour ça qu’on s’engage à donner de la perspective,
            <br />
            pour bâtir des marques influentes.
          </p>
        </div>
      </div>
      
    </div>
    
  );
};

export default App;