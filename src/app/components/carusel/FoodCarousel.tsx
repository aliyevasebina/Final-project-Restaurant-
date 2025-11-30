
// "use client";
// import React, { useEffect, useRef } from "react";
// import Image from "next/image";
// import "./foodCarousel.css";

// const FoodCarousel = () => {
//   const trackRef = useRef(null);

//   const images = [
//   "/assets/images/menu/pizza.jpg",
//   "/assets/images/menu/burger.jpg",
//   "/assets/images/menu/sushi.jpg",
//   "/assets/images/menu/dinner.jpg",
//   "/assets/images/menu/burger.jpg",
// ];



//   useEffect(() => {
//     const track = trackRef.current;

//     const animation = track.animate(
//       [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
//       {
//         duration: 12000,
//         iterations: Infinity,
//         easing: "linear",
//       }
//     );

//     return () => animation.cancel();
//   }, []);

//   return (
//     <>
//       <div className="heading">
//         <p className="subtitle">Delivery Service</p>
//         <h1 className="title">Order Online</h1>
//       </div>

//       <div className="carousel">
//         <div className="track" ref={trackRef}>
//           {[...images, ...images].map((src, index) => (
//             <div className="slide" key={index}>
//               <Image
//                 src={src}
//                 alt={`food-${index}`}
//                 fill
//                 style={{ objectFit: "cover", borderRadius: "6px" }}
//                 priority={true}
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default FoodCarousel;




"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import "./foodCarousel.css";

interface MenuItem {
  id?: string;
  name?: string;
  title?: string;
  newPrice?: number;
  image?: string;
}

interface FoodCarouselProps {
  items?: MenuItem[];
}

const FoodCarousel = ({ items = [] }: FoodCarouselProps) => {
  const trackRef = useRef<HTMLDivElement>(null);

  // Default fallback şəkillər
  const images = items.length
    ? items.map((item) => item.image || "/assets/images/menu/no-image.png")
    : [
        "/assets/images/menu/pizza.jpg",
        "/assets/images/menu/burger.jpg",
        "/assets/images/menu/sushi.jpg",
        "/assets/images/menu/diner.jpg",
      ];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const animation = track.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-50%)" },
      ],
      {
        duration: 12000,
        iterations: Infinity,
        easing: "linear",
      }
    );

    return () => animation.cancel();
  }, []);

  return (
    <section className="food-carousel-section">
      <div className="heading">
        <p className="subtitle">Delivery Service</p>
        <h1 className="title">Order Online</h1>
      </div>

      <div className="carousel">
        <div className="track" ref={trackRef}>
          {[...images, ...images].map((src, index) => (
            <div className="slide" key={index}>
              <Image
                src={src}
                alt={items[index % items.length]?.name || `food-${index}`}
                fill
                style={{ objectFit: "cover", borderRadius: "6px" }}
                priority
              />
              <div className="overlay">
                <h3>{items[index % items.length]?.name || "Food Item"}</h3>
                <p>{items[index % items.length]?.title || "Delicious food"}</p>
                <span>{items[index % items.length]?.newPrice || "10$"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodCarousel;
