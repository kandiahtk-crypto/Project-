"use client";
import {useEffect,useRef,type ReactNode} from "react";
import pageData from "./GrandPages.json";
const pages=pageData as Record<string,{html:string;title:string;description:string}>;
// Keep the visual template and enquiry flow intact while sharpening trade landing pages.
function optimiseTradeContent(html: string, currentPath: string) {
 // Self-hosted, licensed photographs used only in the specified guides.
 const licensedPhoto = (src: string, alt: string, author: string, source: string, lazy = true, resized = false) =>
  '<figure style="margin:1.75rem 0;max-width:100%">' +
  '<img src="' + src + '" alt="' + alt + '" loading="' + (lazy ? 'lazy' : 'eager') + '" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:4/3;max-width:100%;object-fit:contain">' +
  '<figcaption style="font-size:.78rem;margin-top:.4rem;line-height:1.4">Photo: <a href="' + source + '">' + author + '</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>' + (resized ? ' (resized)' : '') + '</figcaption></figure>';
 if (currentPath === "/operational-guides/manchester-airport-group-coach-transfers") {
  const airport = licensedPhoto('/compact-assets/manchester-airport-terminal-2.jpg', 'Exterior of Terminal 2 at Manchester Airport', 'Fatih Renkligil', 'https://commons.wikimedia.org/wiki/File:Terminal_2_Exterior,_Manchester_Airport,_England.jpg', false, true);
  return html.replace('<h2 id="terminals">', airport + '<h2 id="terminals">');
 }
 // Photography is intentionally limited to these two existing operational guides.
 if (currentPath === "/operational-guides/heathrow-group-arrivals" || currentPath === "/operational-guides/southampton-cruise-group-transfers") {
  const heathrow = currentPath === "/operational-guides/heathrow-group-arrivals";
  const photo = (src: string, alt: string, ratio: string, lazy = true, maxWidth = "100%") =>
   '<figure style="margin:1.75rem 0;max-width:' + maxWidth + '">' +
   '<img src="' + src + '" alt="' + alt + '" loading="' + (lazy ? 'lazy' : 'eager') + '" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:auto ' + ratio + ';max-width:100%;object-fit:contain">' +
   '</figure>';
  const gateway = heathrow
   ? photo('/heathrow-terminal.png', 'Heathrow International Airport terminal frontage', '16/9', false)
   : photo('/southamption-cruise.jpg', 'Cruise ship, terminal and passenger coaches at Southampton Cruise Port', '4/3', false);
  const coach = photo('/compact-assets/evershine-coach.jpg', 'White Evershine coach beside Tower Bridge in London', '4/3');
  const destination = heathrow
   ? licensedPhoto('/compact-assets/windsor-castle-aerial.jpg', 'Aerial view of Windsor Castle, the River Thames and surrounding parkland', 'AndyScott', 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Windsor_Castle.jpg')
   : photo('/compact-assets/london.jpg', 'London skyline, River Thames and Tower Bridge', '3/2');
  return html
   .replace('<h2 id="section-0">', (heathrow
    ? '<p>Arranging transport for a tour group? See our <a href="/services/heathrow-group-coach-transfers">Heathrow group coach transfers for tour operators and DMCs</a>.</p>'
    : '') + gateway + '<h2 id="section-0">')
   .replace('<h2 id="section-3">', coach + '<h2 id="section-3">')
   .replace('<h2 id="section-4">', destination + '<h2 id="section-4">');
 }
 if (currentPath === "/") {
  const organisationId = "https://www.ukinboundgroundtransport.com/#organisation";
  const structuredData = {
   "@context": "https://schema.org",
   "@graph": [
    {"@type": "Organization", "@id": organisationId, name: "UK Inbound Ground Transport", legalName: "Evershine Transport Limited", url: "https://www.ukinboundgroundtransport.com/", description: "Heathrow-based coach transport for tour operators and destination management companies across the UK and Ireland.", email: "info@ukinboundgroundtransport.com", telephone: "+442030264220", areaServed: [{"@type": "Country", name: "United Kingdom"}, {"@type": "Country", name: "Ireland"}]},
    {"@type": "WebSite", "@id": "https://www.ukinboundgroundtransport.com/#website", url: "https://www.ukinboundgroundtransport.com/", name: "UK Inbound Ground Transport", publisher: {"@id": organisationId}, inLanguage: "en-GB"}
   ]
  };
  return html
   .replace('<h1>Great programmes.<br><em>Seamless movements.</em></h1>', '<h1>UK &amp; Ireland coach hire<br><em>for tour operators &amp; DMCs.</em></h1>')
   .replace('<p>UK & Ireland coach transport for tour operators and DMCs.<br class="desktop-only"> From the first airport arrival to the final hotel departure.</p>', '<p>Great programmes. Seamless movements.<br class="desktop-only"> Airport transfers, multi-day touring and cruise group movements.</p>')
   .replace('Explore our services <span', 'Explore travel trade services <span')
   .replace('<main id="main">', '<main id="main"><script type="application/ld+json">' + JSON.stringify(structuredData) + '</script>');
 }
 if (currentPath === "/services") {
  return html
   .replace('<h1>The transport behind<br><em>your next programme.</em></h1>', '<h1>Travel trade coach hire<br><em>across the UK &amp; Ireland.</em></h1>')
   .replace('From a single arrival to a multi-day series. Start with the movement you need, then let’s work through the details.', 'Coach hire for tour operators and destination management companies, from a single airport arrival to a multi-day touring series.');
 }
 if (currentPath === "/services/heathrow-group-coach-transfers") {
  return html
   .replace('Where does your group need to be after landing? Send us your flight details and first appointment. We’ll plan the coach transfer around both, with transport operated by Evershine Transport Ltd.', 'UK Inbound Ground Transport arranges Heathrow coach transfers from Terminals 2–5 for tour operators and destination management companies. Evershine Transport Ltd operates the transport. Send your flight numbers, passenger and luggage counts, and onward destination for a tailored trade quote.')
   .replace(' Agree the meeting point, who will call when everyone is ready, and what waiting time the quote covers.</p>', '</p><ul><li>Confirm the terminal and passenger meeting point for each flight.</li><li>Name the group contact who will tell the driver or operations team when passengers have collected their baggage and are ready.</li><li>Agree the pickup window and what waiting time the quotation includes.</li></ul>')
   .replace('Tell us which onboard facilities are essential for your group.</p>', 'Tell us which onboard facilities are essential for your group. Groups with the same passenger count can need different coaches when case sizes, equipment or accessibility requirements differ.</p>');
 }
 const tradeServices: Record<string, {name: string; guide: string; label: string}> = {
  "/services/airport-transfers": {name: "Airport coach transfers for tour operators and DMCs", guide: "heathrow-group-arrivals", label: "Heathrow group arrivals guide"},
  "/services/cruise-transfers": {name: "Southampton and Dover cruise port coach transfers", guide: "southampton-cruise-group-transfers", label: "Southampton cruise transfer guide"},
  "/services/uk-ireland-touring": {name: "Multi-day coach hire across the UK and Ireland", guide: "scottish-highlands-coach-tour-planning", label: "Scottish Highlands coach touring guide"},
 };
 const servicePage = tradeServices[currentPath];
 if (servicePage) {
  const origin = "https://www.ukinboundgroundtransport.com";
  const url = origin + currentPath;
  const serviceData = {
   "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
   url, name: servicePage.name,
   provider: {"@type": "Organization", "@id": origin + "/#organisation", name: "UK Inbound Ground Transport"},
   audience: {"@type": "BusinessAudience", audienceType: "Tour operators and destination management companies"}
  };
  const guidePath = "/operational-guides/" + servicePage.guide;
  html = html
   .replace(guidePath + '/">Read the operational guide ', guidePath + '">' + servicePage.label + ' ')
   .replace('<main id="main">', '<main id="main"><script type="application/ld+json">' + JSON.stringify(serviceData) + '</script>');
 }
 if (currentPath === "/services/airport-transfers") {
  return html.replace('Enquiries can cover Heathrow, Gatwick, Manchester and Edinburgh, subject to availability and written confirmation.', 'Enquiries can cover <a href="/services/heathrow-group-coach-transfers">Heathrow group coach transfers</a>, Gatwick, Manchester and Edinburgh, subject to availability and written confirmation.');
 }
 if (currentPath === "/services/uk-ireland-touring") {
  const touringExample = [
   '<section class="section wrap" aria-labelledby="england-scotland-example">',
   '<h2 id="england-scotland-example">Example England and Scotland coach tour</h2>',
   '<p>A sample route runs from Heathrow and London to York, Edinburgh and Glasgow before returning to London via Manchester or Birmingham.</p>',
   '<ul><li>London arrival: confirm the terminal, passenger and luggage counts, and whether the hotel can accept bags before check-in.</li>',
   '<li>York and Edinburgh: confirm where the coach can drop off the group and where it can wait during visits.</li>',
   '<li>Glasgow and the return south: confirm hotel loading access, overnight coach parking and driver accommodation. Review driving and rest requirements before fixing the final day’s visits.</li></ul>',
   '<p><a class="text-link" href="/england-scotland-coach-itinerary-planning">Read the England and Scotland coach itinerary guide</a></p>',
   '</section>',
  ].join("");
  return html
   .replace('<h1>A transport plan for the whole journey.</h1>', '<h1>Multi-day coach hire for tour operators across the UK &amp; Ireland</h1>')
   .replace('Read the related operational guide →', 'UK &amp; Ireland drivers’ hours planning guide →')
   .replace('</main>', touringExample + '</main>');
 }
 return html;
}
export default function GrandWebsite({path,children}:{path:string;children:ReactNode}){
 const host=useRef<HTMLDivElement>(null);
 const normalized=path.replace(/\/$/,"")||"/";
 const page=pages[normalized];
 const content = page && optimiseTradeContent(page.html, normalized).match(/<main\b[\s\S]*<\/main>/i)?.[0];
 useEffect(()=>{
  const root=host.current;if(!root)return;
  const controller=new AbortController();const signal=controller.signal;
  const search=root.querySelector<HTMLInputElement>('#guide-search');
  search?.addEventListener('input',()=>{let shown=0;const q=search.value.trim().toLocaleLowerCase();root.querySelectorAll<HTMLElement>('.guide-card').forEach(card=>{card.hidden=!card.textContent?.toLocaleLowerCase().includes(q);if(!card.hidden)shown++});const count=root.querySelector('#guide-count'),empty=root.querySelector<HTMLElement>('#no-guides');if(count)count.textContent=`${shown} guide${shown===1?'':'s'}`;if(empty)empty.hidden=shown!==0},{signal});
  const form=root.querySelector<HTMLFormElement>('#enquiry-form');
  if(form){
   let step=0,busy=false;
   const steps=Array.from(form.querySelectorAll<HTMLFieldSetElement>('[data-form-step]'));
   const labels:Record<string,string>={serviceType:'Service',startDate:'Travel date',endDate:'End date',groupSize:'Passengers',luggage:'Luggage',pickup:'Pickup / gateway',dropoff:'Final destination',programmeDetails:'Programme outline',vehicleNeeds:'Additional requirements',companyName:'Company',contactName:'Contact',emailAddress:'Email',phone:'Phone',itineraryLink:'Itinerary link'};
   const values=()=>Object.fromEntries(new FormData(form).entries()) as Record<string,string>;
   const service=form.elements.namedItem('serviceType') as HTMLSelectElement;
   const prefill=new URLSearchParams(location.search).get('service');
   if(prefill&&Array.from(service.options).some(o=>o.value===prefill))service.value=prefill;
   const textBrief=()=> 'UK Inbound Ground Transport — Transport brief\n\n'+Object.entries(values()).filter(([k,v])=>v&&k!=='website').map(([k,v])=>(labels[k]||k)+': '+v).join('\n\n')+'\n\nThis is an enquiry, not a confirmed booking.';
   const review=()=>{const dl=root.querySelector('#brief-review')!;dl.replaceChildren();Object.entries(values()).filter(([k,v])=>v&&k!=='website').forEach(([key,val])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=labels[key]||key;dd.textContent=val;row.append(dt,dd);dl.append(row)})};
   const show=(next:number)=>{step=next;steps.forEach((el,i)=>el.hidden=i!==step);root.querySelectorAll<HTMLElement>('[data-step-marker]').forEach((el,i)=>{el.classList.toggle('active',i===step);if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});if(step===2)review();form.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});steps[step].querySelector<HTMLElement>('input,select,button,a')?.focus({preventScroll:true})};
   form.querySelectorAll<HTMLButtonElement>('[data-next]').forEach(button=>button.addEventListener('click',()=>{
    if(busy)return;
    const fields=Array.from(steps[step].querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>('input,select,textarea'));
    for(const field of fields){field.setCustomValidity('');if(field.name==='itineraryLink'&&field.value&&!field.value.startsWith('https://'))field.setCustomValidity('Please use a secure https itinerary link.');if(!field.reportValidity())return;}
    if(step===0){const {startDate,endDate}=values();const error=root.querySelector('#date-error')!;if(endDate&&endDate<startDate){error.textContent='The end date must be on or after your travel date.';(form.elements.namedItem('endDate') as HTMLElement).focus();return;}error.textContent='';}
    show(Math.min(2,step+1));
   },{signal}));
   form.querySelectorAll<HTMLButtonElement>('[data-back]').forEach(button=>button.addEventListener('click',()=>{if(!busy)show(Math.max(0,step-1))},{signal}));
   form.addEventListener('submit',e=>{e.preventDefault();if(step<2)steps[step].querySelector<HTMLButtonElement>('[data-next]')?.click()},{signal});
   root.querySelector('#download-brief')?.addEventListener('click',()=>{const blob=new Blob([textBrief()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='UK-Inbound-Transport-Brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);root.querySelector('#download-status')!.textContent='Your transport brief has been downloaded.'},{signal});
   const send=root.querySelector<HTMLButtonElement>('#send-enquiry');
   send?.addEventListener('click',async()=>{
    if(busy)return;busy=true;send.disabled=true;send.textContent='Sending enquiry…';
    const status=root.querySelector<HTMLElement>('#submit-status')!;status.textContent='Sending your requirements to the operations team…';
    try{
     const response=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values()),signal});
     const result=await response.json().catch(()=>null);
     if(!response.ok||!result?.success||!result?.reference)throw new Error(result?.message||'We could not confirm receipt of your enquiry.');
     const confirmation=document.createElement('div'),h=document.createElement('h2'),p=document.createElement('p'),note=document.createElement('p');
     confirmation.setAttribute('role','status');confirmation.tabIndex=-1;h.textContent='Enquiry received.';p.textContent=`Thank you. Your reference is ${result.reference}. Our team will review your transport requirements.`;note.textContent='This is an enquiry, not a confirmed booking. Please quote your reference if you contact the team.';confirmation.append(h,p,note);form.replaceChildren(confirmation);confirmation.focus();
    }catch(error){if(signal.aborted)return;status.textContent=(error instanceof Error?error.message:'Unable to send your enquiry.')+' Please try again or email info@ukinboundgroundtransport.com.';status.tabIndex=-1;status.focus();send.disabled=false;send.textContent='Send enquiry →';busy=false;}
   },{signal});
  }
  return ()=>controller.abort();
 },[normalized]);
 return (
  <div className="grand-website" ref={host} key={normalized}>
   {content
    ? <div dangerouslySetInnerHTML={{ __html: content }} />
    : <main id="main" className="legacy-content">{children}</main>}
  </div>
 );
}
