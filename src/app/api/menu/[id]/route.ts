
// import {menu} from '@/app/data/data';

// export async function GET(
// _request: Request, 
// {params}: { params: { id: string } } 
// ){
// const food = menu.find(
// (item: { id: number }) => item. id. toString() === params. id
// );
// return Response.json (food);
// }
import { menu } from "@/app/data/data";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const food = menu.find((item) => item.id.toString() === params.id);

  if (!food) {
    return Response.json({ error: "Item not found" }, { status: 404 });
  }

  return Response.json(food);
}
