import FoodCarousel from "./components/carusel/FoodCarousel";
import Slide from "./components/slide/SlideCarousel";
import MenuList from "@/app/components/menuList/MenuList";
// import { useGlobalContext } from "./context/contextApiGlobal";
import About from "./sections/about/About";
import Hero from "./sections/hero/Hero";
import Menu from "./sections/menu/Menu";
import Specials from "./sections/specials/Specials";
import WhyUs from "./sections/whyUs/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <About />
        <WhyUs />
        <Menu />
        {/* <MenuList items={items} /> */}
         <FoodCarousel/>
         <Slide/>
          <Specials/>
      </main>
    </>
  );
}
