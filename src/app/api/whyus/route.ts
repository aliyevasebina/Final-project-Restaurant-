import { whyUs } from '@/app/data/data';

export function GET() {
  return Response.json(whyUs);
}
