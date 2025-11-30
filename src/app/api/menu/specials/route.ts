// app/api/specials/route.ts
import { NextResponse } from "next/server";

const specials = [
  {
    id: 1,
    image: "/images/special1.jpg",
    title: "Cheese Burger",
    subtitle: "Delicious beef burger",
    content: "Burger bread, beef, cheese, salad",
    active: true,
  },
  {
    id: 2,
    image: "/images/special2.jpg",
    title: "Veggie Pizza",
    subtitle: "Fresh vegetables on thin crust",
    content: "Tomato, bell peppers, onion, cheese",
    active: false,
  },
  {
    id: 3,
    image: "/images/special3.jpg",
    title: "Grilled Sandwich",
    subtitle: "Hot & crispy",
    content: "Bread, cheese, tomato, lettuce",
    active: false,
  },
];

export async function GET() {
  return NextResponse.json(specials);
}
