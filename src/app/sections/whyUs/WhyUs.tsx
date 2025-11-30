
import React from 'react'; import './whyUs.css';
import SectionTitle from '@/app/components/sectionTitle/SectionTitle';
import WhyUsCard from '../../components/whyUsCard/WhyUsCard';
import "./whyUs.css"



async function getWhyUsData () {
const res
= await fetch( 'http://localhost:3000/api/whyus');
//  } next: { revalidate: 0 },
//   });
return res. json();
}



export default async function WhyUs () {
const items: [] = await getWhyUsData ();
return(
<section id="why-us" className="why-us">
<div className="container">
<SectionTitle title='why us' subtitle='Why Choose Our Restaurant'/>
<div className="row">
{items &&
items. length > 0 &&
 items.map (
(item: { id: number;
 title: string; 
 content: string }) => (
<WhyUsCard key={item.id} item={item} />
)
 )
}

</div>
</div>
</section>
);
}