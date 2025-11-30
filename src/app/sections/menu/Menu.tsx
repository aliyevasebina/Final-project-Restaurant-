'use client'

import React, { useEffect, useState } from "react"; 
import { filters } from "@/app/data/data";
import SectionTitle from "@/app/components/sectionTitle/SectionTitle";
import MenuItem from "@/app/components/menuItem/MenuItem";
import Preloader from "@/app/components/preloader/Preloader";
import "./menu.css";

export default function Menu() {
  const [data, setData] = useState([]);
  const [items, setItems] = useState([]);

  const getMenuData = () => {
    fetch('http://localhost:3000/api/menu')
      .then(res => res.json())
      .then(menu => setData(menu))
      .catch(e => console.log(e.message));
  };

  useEffect(() => {
    getMenuData();
  }, []);

  useEffect(() => {
    setItems(data);
  }, [data]);


  const handleFilterAcive = (id: number) => {
filters.map (filter => {
filter.active = false;
if (filter.id === id) filter.active = true;
});
  }

  const handleFilterChange = (id: number, category: string) => {
 handleFilterAcive (id)

if(category ==='all'){
  setItems(data);
}else{
  setItems(
    data.filter((item:  { category: string })  => item.category === category)
  );
  // const result = data.filter((item: {category: string}) => item.category===category)
  // setItems(result)

}
  };

  return (
    <section id="menu" className="menu section-bg">
      <div className="container" data-aos="fade-up">

   <div className="heading">
        <p className="subtitle">Featured Dishes</p>
        <h1 className="title">Our Menu</h1>
      </div>

        <SectionTitle title="Our Menu" subtitle="Check Our Tasty Menu" />

        <div className="row" data-aos="fade-up" data-aos-delay="100">
          <div className="col-lg-12 d-flex justify-content-center"> 
            <ul id="menu-flters">
              {filters.map(filter => (
                <li
                  key={filter.id}
                  className={filter.active ? 'filter-active' : undefined}
                  onClick={() => handleFilterChange(filter.id, filter.category)}
                > 
                  {filter.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="row menu-container"
         data-aos="fade-up"
          data-aos-delay="200"
          >


          {!items ?  (
            <Preloader />
          ) :  items.length > 0 ? (
          
            items.map((item: {
               id: number;
                name: string; 
                image: string;
                 price: number;
                  ingredients: string 
                }) => 
              <MenuItem key={item.id} item={item} />
            )
          ) : (
            <Preloader />
          )}
        </div>
      </div>
    </section>
  );
}






// 'use client'

// import React, { useEffect, useState } from "react";
// import { filters as initialFilters } from "@/app/data/data";
// import SectionTitle from "@/app/components/sectionTitle/SectionTitle";
// import MenuItem from "@/app/components/menuItem/MenuItem";
// import Preloader from "@/app/components/preloader/Preloader";
// import "./menu.css";

// export default function Menu() {
//   const [data, setData] = useState([]);
//   const [items, setItems] = useState([]);
//   const [filters, setFilters] = useState(initialFilters);

//   const getMenuData = () => {
//     fetch('http://localhost:3000/api/menu')
//       .then(res => res.json())
//       .then(menu => setData(menu))
//       .catch(e => console.log(e.message));
//   };

//   useEffect(() => {
//     getMenuData();
//   }, []);

//   useEffect(() => {
//     setItems(data);
//   }, [data]);

//   const handleFilterChange = (id: number, category: string) => {
//     // Update active state for filters
//     const updatedFilters = filters.map(filter => ({
//       ...filter,
//       active: filter.id === id
//     }));
//     setFilters(updatedFilters);

//     // Filter items based on category
//     if(category === 'all'){
//       setItems(data);
//     } else {
//       setItems(data.filter((item: { Category: string }) => item.Category.trim().toLowerCase() === category));
//     }
//   };

//   return (
//     <section id="menu" className="menu section-bg">
//       <div className="container" data-aos="fade-up">
//         <SectionTitle title="Qur Menu" subtitle="Check Our Tasty Menu" />

//         <div className="row" data-aos="fade-up" data-aos-delay="100">
//           <div className="col-lg-12 d-flex justify-content-center"> 
//             <ul id="menu-flters">
//               {filters.map(filter => (
//                 <li
//                   key={filter.id}
//                   className={filter.active ? 'filter-active' : undefined}
//                   onClick={() => handleFilterChange(filter.id, filter.category.toLowerCase())}
//                 > 
//                   {filter.name}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <div className="row menu-container" data-aos="fade-up" data-aos-delay="200">
//           {!items || items.length === 0 ? (
//             <Preloader />
//           ) : (
//             items.map((item: { id: number; name: string; image: string; price: number; description: string }) => (
//               <MenuItem
//                key={item.id}
//     item={{
//       id: item.id,
//       name: item.name,
//       image: item.image,          // logo → image
//       price: item.price,      // newPrice → price
//       description: item.description,
//     }}
//                />
//             ))
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }


// 'use client'

// import React, { useEffect, useState } from "react";
// import SectionTitle from "@/app/components/sectionTitle/SectionTitle";
// import MenuItem from "@/app/components/menuItem/MenuItem";
// import Preloader from "@/app/components/preloader/Preloader";
// import "./menu.css";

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
