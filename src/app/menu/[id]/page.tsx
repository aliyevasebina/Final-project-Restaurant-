import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb';
import Image from 'next/image';
import React from 'react'

async function getFoodData (id: string) {
const res = await fetch (`http://localhost:3000/api/menu/${id}`);
return res. json();
}
export default async function MenuSingle({ 
    params
 }: { params: { id: string } 
}) {
const id = params.id;

const item = await getFoodData(id);

return (
<main id="main">
<Breadcrumb page="Menu" />

<section className=" inner-page"> 
    <div className="container">
<div className="row ">
<div className="col-lg-5">
< Image
src={item.image}
alt=""
height={300}
 width={300}
 className="img-fluid "
/>
</div>
<div className="col)-1g-6">
<h2 className="mt-3">{item. name} </h2>
<h4 className="mt-2">
<i>{item. ingredients}</i>
</h4>
<p className="mt-5">{item.description}</p>
</div>
</div>
</div>
</ section>
 </main>


);
}


