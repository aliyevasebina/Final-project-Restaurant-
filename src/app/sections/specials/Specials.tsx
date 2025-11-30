// "use client"; 


// import React, { useState, useEffect } from "react";
// import "./specials.css";
// import SectionTitle from "@/app/components/sectionTitle/SectionTitle";
// import { specialsFilters } from "@/app/data/data";
// import Preloader from "@/app/components/preloader/Preloader";
// import SpecialsItem from "@/app/components/specialsItem/SpecialsItem";

// export default function Specials() {
//   const [data, setData] = useState<any[]>([]);
//   const [items, setItems] = useState<any[]>([]);

//   const getSpecialsData = () => {
//     fetch("http://localhost:3000/api/specials")
//       .then((res) => res.json())
//       .then((data) => setData(data))
//       .catch((e) => console.log(e.message));
//   };

//   useEffect(() => {
//     getSpecialsData();
//   }, []);

//   useEffect(() => {
//     setItems(data);
//   }, [data]);

//   const handleSpecialChange = (id: number) => {
//     const updatedItems = items.map((item) => {
//       return {
//         ...item,
//         active: item.id === id,
//       };
//     });

//     setItems(updatedItems);
//   };

//   return (
//     <section id="specials" className="specials">
//       <div className="container" data-aos="fade-up">
//         <SectionTitle title="Specials" subtitle="Check Our Specials" />

//         <div
//           className="row"
//           data-aos="fade-up"
//           data-aos-delay="100"
//         >
//           <div className="col-lg-3">
//             <ul className="nav nav-tabs flex-column">
//               {specialsFilters.map((filter) => (
//                 <li className="nav-item" key={filter.id}>
//                   <a
//                     className={`nav-link ${
//                       filter.active ? "active show" : ""
//                     }`}
//                     onClick={() => handleSpecialChange(filter.id)}
//                   >
//                     {filter.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="col-lg-9 mt-4 mt-lg-0">
//             <div className="tab-content">
//               {items.length > 0 ? (
//                 items.map((item) => (
//                   <SpecialsItem key={item.id} item={item} />
//                 ))
//               ) : (
//                 <Preloader />
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import React, { useState, useEffect } from "react";
import "./specials.css";
import SpecialsItem from "@/app/components/specialsItem/SpecialsItem";
import Preloader from "@/app/components/preloader/Preloader";

export default function Specials() {
  const [data, setData] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);


    const getSpecialsData = () => {
    fetch("http://localhost:3000/api/specials")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((e) => console.log(e.message));
  };
  useEffect(() => {
    fetch("/api/specials")
      .then((res) => {
        if (!res.ok) throw new Error("Network response not ok");
        return res.json();
      })
      .then((data) => setItems(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const handleSpecialChange = (id: number) => {
    const updatedItems = items.map((item) => ({
      ...item,
      active: item.id === id,
    }));
    setItems(updatedItems);
  };

  return (
    <section className="specials">
      <div className="container">
        <div className="row">
          <div className="col-lg-3">
            <ul className="nav nav-tabs flex-column">
              {items.map((item) => (
                <li className="nav-item" key={item.id}>
                  <a
                    className={`nav-link ${item.active ? "active show" : ""}`}
                    onClick={() => handleSpecialChange(item.id)}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-9 mt -4 mt-lg-0">
            <div className="tab-content">
               
              {items ? (
                <Preloader /> 
              ) : items.length > 0 ?(
              items.map((item: {

                    id: number;
                    image: string;
                    title: string;
                    subtitle: string;
                    content: string;
                  active: boolean;
                                  } ) => <SpecialsItem key={item.id} item={item} />
              )
              ) : (
                < Preloader/> )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
