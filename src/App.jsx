import React from "react";
import "./App.css";
import Slider from "react-slick";


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img1 from "../src/assets/s1.jpg"
import img2 from "../src/assets/s2.jpg"
import img3 from "../src/assets/s3.jpg"
import img4 from "../src/assets/s4.jpg"
import img5 from "../src/assets/s5.jpg"



function App() {

  
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <>
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-400 to-orange-300 ">

      <div className="slider-container w-[90%] max-w-[800px]">
      <Slider {...settings}>
        <div className="border-2 border-white/50 rounded-xl overflow-hidden shadow-lg">
          <img src={img1} alt="" className="w-full h-[250px] object-cover" />
        </div>
        <div className="border-2 border-white/50 rounded-xl overflow-hidden shadow-lg">
          <img src={img2} alt="" className="w-full h-[250px] object-cover" />
        </div>
        <div className="border-2 border-white/50 rounded-xl overflow-hidden shadow-lg">
          <img src={img3} alt="" className="w-full h-[250px] object-cover" />
        </div>
        <div className="border-2 border-white/50 rounded-xl overflow-hidden shadow-lg">
          <img src={img4} alt="" className="w-full h-[250px] object-cover" />
        </div>
        <div className="border-2 border-white/50 rounded-xl overflow-hidden shadow-lg">
          <img src={img5} alt="" className="w-full h-[250px] object-cover" />
        </div>
        
        
      </Slider>
     </div>
     </div>
    </>
  );
}

export default App;

