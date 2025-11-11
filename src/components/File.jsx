import React from "react";
import "../App.css";
import Slider from "react-slick";

// Import slick carousel styles (required for it to display properly)
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import img1 from "./assets/s1.jpg";
import img2 from "./assets/s2.jpg";
import img3 from "./assets/s3.jpg";
import img4 from "./assets/s4.jpg";
import img5 from "./assets/s5.jpg";

function File() {
  const settings = {
    centerMode: true,
    centerPadding: "30px",
    dots: true,
    infinite: true, // changed to true for smooth looping
    speed: 500,
    slidesToShow: 3, // adjusted for better layout
    slidesToScroll: 1, // scroll one at a time for better UX
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          centerPadding: "10px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: "0px",
        },
      },
    ],
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-400 to-orange-300">
      <div className="slider-container w-[90%] max-w-[800px]">
        <Slider {...settings}>
          {[img1, img2, img3, img4, img5].map((img, index) => (
            <div
              key={index}
              className="border-2 border-white/50 rounded-xl overflow-hidden shadow-lg"
            >
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-[250px] object-cover"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default File;
