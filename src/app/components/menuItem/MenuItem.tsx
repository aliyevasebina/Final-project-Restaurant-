
import React from'react';
import Link from 'next/link'; import './menuItem.css';
import Image from 'next/image';
import "./menuItem.css"
export default function MenuItem({
item,
}:{
    item: {
    id: number;
   name: string;
    image: string;
   price: number;
     ingredients: string;
};
} ){
return(
<div className="col-lg-5 menu-item">
<Image src={item.image} 
 className="menu-img"
 width={300}
 height={300}
  alt="" />
  
<div className="menu-content">
<Link href={`/menu/${item.id}`}>{item.name}</Link>
   <span>  ${ item.price}</span>
</div>
<div className="menu-ingredients">{item.ingredients}</div>
</div>
);
}


// 'use client'

// import React, { useEffect, useState } from "react";
// import SectionTitle from "@/app/components/sectionTitle/SectionTitle";
// import MenuItem from "@/app/components/menuItem/MenuItem";
// import Preloader from "@/app/components/preloader/Preloader";
// import "./menuItem.css";

// // Burada filterləri state-də saxlayırıq
// const filtersData = [
//   { id: 1, name: "All", category: "all", active: true },
//   { id: 2, name: "Starters", category: "starters", active: false },
//   { id: 3, name: "Salads", category: "salads", active: false },
//   { id: 4, name: "Specialty", category: "specialty", active: false },
//   { id: 5, name: "Burgers", category: "burgers", active: false },
//   { id: 6, name: "Pizza", category: "pizza", active: false },
//   { id: 7, name: "Dinner", category: "dinner", active: false },
//   { id: 8, name: "Sushi", category: "sushi", active: false },
// ];

// export default function Menu() {
//   const [data, setData] = useState([]);
//   const [items, setItems] = useState([]);
//   const [filters, setFilters] = useState(filtersData);

//   // API-dan məlumatı götürür
//   const getMenuData = async () => {
//     try {
//       const res = await fetch("http://localhost:3000/api/menu");
//       const menu = await res.json();
//       setData(menu);
//       setItems(menu); // default olaraq hamını göstər
//     } catch (error) {
//       console.log("Fetch error:", error);
//     }
//   };

//   useEffect(() => {
//     getMenuData();
//   }, []);

//   // FILTER DƏYİŞDİR
//   const handleFilterChange = (id: number, category: string) => {
//     // 1) Active filteri yenilə
//     const updated = filters.map((f) => ({
//       ...f,
//       active: f.id === id,
//     }));
//     setFilters(updated);

//     // 2) Məhsulları süz
//     if (category === "all") {
//       setItems(data);
//     } else {
//       setItems(
//         data.filter(
//           (item: any) =>
//             item.category?.toLowerCase() === category.toLowerCase()
//         )
//       );
//     }
//   };

//   return (
//     <section id="menu" className="menu section-bg">
//       <div className="container" data-aos="fade-up">

//         <SectionTitle title="Our Menu" subtitle="Check Our Tasty Menu" />

//         {/* FILTER BUTTONS */}
//         <div className="row" data-aos="fade-up" data-aos-delay="100">
//           <div className="col-lg-12 d-flex justify-content-center">
//             <ul id="menu-flters">
//               {filters.map((filter) => (
//                 <li
//                   key={filter.id}
//                   className={filter.active ? "filter-active" : ""}
//                   onClick={() =>
//                     handleFilterChange(filter.id, filter.category)
//                   }
//                 >
//                   {filter.name}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* MENU ITEMS */}
//         <div
//           className="row menu-container"
//           data-aos="fade-up"
//           data-aos-delay="200"
//         >
//           {items.length === 0 ? (
//             <Preloader />
//           ) : (
//             items.map((item: any) => (
//               <MenuItem
//                 key={item.id}
//                 item={{
//                   id: item.id,
//                   name: item.name,
//                   image: item.image,
//                   price: item.price,
//                   description: item.description,
//                 }}
//               />
//             ))
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
