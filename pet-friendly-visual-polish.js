(function(){
"use strict";
if(window.__pdVisualPolish20261201)return;
window.__pdVisualPolish20261201=true;
const translations={
en:{all:"All venues",pet:"Pet-friendly only"},uk:{all:"Усі заклади",pet:"Лише pet-friendly"},ru:{all:"Все заведения",pet:"Только pet-friendly"},
fr:{all:"Tous les lieux",pet:"Pet-friendly uniquement"},de:{all:"Alle Orte",pet:"Nur pet-friendly"},es:{all:"Todos los lugares",pet:"Solo pet-friendly"},
it:{all:"Tutti i luoghi",pet:"Solo pet-friendly"},pt:{all:"Todos os locais",pet:"Apenas pet-friendly"},nl:{all:"Alle locaties",pet:"Alleen pet-friendly"},
pl:{all:"Wszystkie miejsca",pet:"Tylko pet-friendly"},cs:{all:"Všechna místa",pet:"Pouze pet-friendly"},sk:{all:"Všetky miesta",pet:"Iba pet-friendly"},
hu:{all:"Minden hely",pet:"Csak pet-friendly"},ro:{all:"Toate locurile",pet:"Doar pet-friendly"},bg:{all:"Всички места",pet:"Само pet-friendly"},
el:{all:"Όλα τα μέρη",pet:"Μόνο pet-friendly"},sv:{all:"Alla platser",pet:"Endast pet-friendly"},da:{all:"Alle steder",pet:"Kun pet-friendly"},
no:{all:"Alle steder",pet:"Kun pet-friendly"},fi:{all:"Kaikki paikat",pet:"Vain pet-friendly"},tr:{all:"Tüm mekanlar",pet:"Yalnızca pet-friendly"},
ar:{all:"كل الأماكن",pet:"الأماكن الصديقة للحيوانات فقط"},hi:{all:"सभी जगहें",pet:"केवल pet-friendly"}
};
const aliases={ua:"uk",cz:"cs",gr:"el",se:"sv",dk:"da"};
function labels(){const raw=String(document.documentElement.lang||"en").toLowerCase().split("-")[0];return translations[aliases[raw]||raw]||translations.en;}
function addFilterOptions(){
 const select=document.getElementById("sort");if(!select)return;
 const text=labels();
 let all=select.querySelector('[value="__pd_all_venues"]');
 if(!all){all=document.createElement("option");all.value="__pd_all_venues";select.appendChild(all);}
 all.textContent=text.all;
 let pet=select.querySelector('[value="__pd_pet_friendly"]');
 if(!pet){pet=document.createElement("option");pet.value="__pd_pet_friendly";select.appendChild(pet);}
 pet.textContent=text.pet;
 if(select.dataset.pdFilterOptionsReady!=="true"){
  select.dataset.pdFilterOptionsReady="true";
  select.addEventListener("change",event=>{
   const value=event.currentTarget.value;
   if(value!=="__pd_all_venues"&&value!=="__pd_pet_friendly")return;
   const key=value==="__pd_pet_friendly"?"allowed":"all";
   const filter=document.querySelector('#petPolicyFilters [data-policy-filter="'+key+'"]');
   if(filter&&!filter.classList.contains("active"))filter.click();
  });
 }
 select.dispatchEvent(new Event("change",{bubbles:true}));
}
function updatePolicyLabels(){
 const text=labels();
 const all=document.querySelector('#petPolicyFilters [data-policy-filter="all"]');
 const pet=document.querySelector('#petPolicyFilters [data-policy-filter="allowed"]');
 if(all)all.textContent=text.all;
 if(pet)pet.textContent=text.pet;
 addFilterOptions();
}
function updateAddButtons(){
 const active=document.querySelector(".categories .cat.active[data-cat]")?.dataset.cat;
 ["addTop","addMap"].forEach(id=>{const button=document.getElementById(id);if(button)button.hidden=active!=="events";});
}
function updateCardIcons(){
 document.querySelectorAll("#cards .pd-venue-card .actions [data-route]").forEach(button=>button.classList.add("pd-polish-route-action"));
 document.querySelectorAll("#cards .pd-venue-card .actions [data-site],#cards .pd-venue-card .actions [data-google-maps]").forEach(button=>button.classList.toggle("pd-polish-maps-action",button.hasAttribute("data-google-maps")||/google maps/i.test(button.textContent||"")));
}
function install(){
 if(!document.getElementById("pd-visual-polish-style-20261201")){
  const style=document.createElement("style");
  style.id="pd-visual-polish-style-20261201";
  style.textContent=[
   ".pd-final-page .copy h1{color:#e51f3f!important}",
   ".pd-final-page .search-row{position:relative!important;display:block!important;width:100%!important;margin-top:14px!important}",
   ".pd-final-page .search-row .search-box{position:relative!important;display:flex!important;align-items:center!important;width:100%!important;height:56px!important;padding:0 58px 0 16px!important;border:1.5px solid #aa7c20!important;border-radius:18px!important;background:#fffaf0!important;box-shadow:0 3px 10px rgba(0,0,0,.08)!important}",
   ".pd-final-page .search-row .search-box input{min-width:0!important;width:100%!important;font-size:16px!important;color:#171717!important}",
   "main.page.pd-final-page .search-row .search-box input:not(:placeholder-shown){font-weight:900!important;color:#111!important}",
   "main.page.pd-final-page .search-row .search-box input::placeholder{font-weight:500!important;color:#777!important;opacity:1!important}",
   ".pd-final-page .search-row #locBtn{position:absolute!important;z-index:2!important;top:50%!important;right:7px!important;display:grid!important;place-items:center!important;width:40px!important;height:40px!important;min-width:40px!important;transform:translateY(-50%)!important;border:0!important;border-radius:13px!important;background:#e8f0fe!important;color:#4285f4!important;font-size:0!important;box-shadow:none!important}",
   ".pd-final-page .search-row #locBtn>*{display:none!important}",
   ".pd-final-page .search-row #locBtn:before{content:''!important;width:22px!important;height:22px!important;border-radius:50%!important;transform:none!important;background:radial-gradient(circle,#4285f4 0 3px,#fff 3.5px 5px,#4285f4 5.5px 7px,transparent 7.5px)!important}",
   ".pd-final-page .search-row #locBtn:after{display:none!important}",
   ".pd-final-page .suggestions{right:0!important}",
   ".pd-final-page .search-row #addTop{display:none!important}",
   ".pd-final-page .location-ok{display:none!important}",
   ".pd-final-page .pd-compact-category>.pd-compact-trigger,.pd-final-page .pd-category-group-tab,.pd-final-page .pd-category-group-subfilter{border-color:#c99729!important}",
   ".pd-final-page .pd-compact-category>.pd-compact-trigger{border-width:2px!important}",
   ".pd-final-page .pd-category-dots{display:none!important}",
   "#petPolicyFilters [data-policy-filter=unknown],#petPolicyFilters [data-policy-filter=prohibited]{display:none!important}",
   "#petPolicyFilters .pet-policy-filter-label{color:#111!important;font-weight:900!important}",
   '#petPolicyFilters [data-policy-filter="all"].active{background:#171717!important;border-color:#171717!important;color:#fff!important}',
   '#petPolicyFilters [data-policy-filter="allowed"].active{background:#168443!important;border-color:#087238!important;color:#fff!important}',
   ".pd-final-page #mapFull.map-full{width:38px!important;height:38px!important;min-width:38px!important;min-height:38px!important;border-radius:11px!important;font-size:21px!important;box-shadow:0 3px 10px rgba(0,75,190,.3)!important}",
   ".pd-final-page #cards>.card.pd-venue-card{background:#fff8e9!important;border:3px solid #111!important;border-radius:18px!important;box-shadow:0 0 0 1px #111,0 5px 0 rgba(0,0,0,.14),0 10px 20px rgba(0,0,0,.12)!important}",
   'main.page.pd-final-page #cards>.card.pd-venue-card[data-policy-state="yes"]{background:#e5f6ea!important;border-color:#087a3b!important;box-shadow:0 0 0 1px #111,0 0 0 3px #087a3b,0 5px 0 rgba(8,122,59,.3),0 10px 20px rgba(0,0,0,.12)!important}',
   'main.page.pd-final-page #cards>.card.pd-venue-card[data-policy-state="unknown"]{background:#fff2cc!important;border-color:#d99a00!important;box-shadow:0 0 0 1px #111,0 0 0 3px #d99a00,0 5px 0 rgba(217,154,0,.28),0 10px 20px rgba(0,0,0,.12)!important}',
   'main.page.pd-final-page #cards>.card.pd-venue-card[data-policy-state="no"]{background:#fde8eb!important;border-color:#d51f3a!important;box-shadow:0 0 0 1px #111,0 0 0 3px #d51f3a,0 5px 0 rgba(213,31,58,.3),0 10px 20px rgba(0,0,0,.12)!important}',
   ".pd-final-page #cards .pd-venue-card .pd-card-media .pd-category-photo-badge{border:2px solid #111!important;box-shadow:0 2px 0 rgba(0,0,0,.22)!important}",
   ".pd-final-page #cards .pd-venue-card .pd-venue-title-row h2{color:#111!important;font-weight:900!important}",
   ".pd-final-page #cards .pd-venue-card .pd-venue-title-row .heart{color:#e51f3f!important}",
   ".pd-final-page #cards .pd-venue-card .pd-vote-btn{min-height:34px!important;height:34px!important;padding:0 7px!important;border-width:2px!important;border-radius:9px!important;font-size:11px!important;font-weight:900!important}",
   "main.page.pd-final-page #cards>.card.pd-venue-card .pd-vote-row .pd-vote-btn.yes{border:2px solid #087a3b!important;background:#168a45!important;color:#fff!important;box-shadow:0 2px 4px rgba(8,122,59,.2)!important}",
   "main.page.pd-final-page #cards>.card.pd-venue-card .pd-vote-row .pd-vote-btn.no{border:2px solid #b51f31!important;background:#d62839!important;color:#fff!important;box-shadow:0 2px 4px rgba(181,31,49,.2)!important}",
   "main.page.pd-final-page #cards>.card.pd-venue-card .pd-vote-number{background:rgba(255,255,255,.25)!important;color:inherit!important}",
   ".pd-final-page #cards .pd-venue-card .actions{display:flex!important;flex-direction:column!important;gap:0!important;width:100%!important;margin-top:3px!important}",
   ".pd-final-page #cards .pd-venue-card .actions button[data-rules]{display:none!important}",
   ".pd-final-page #cards .pd-venue-card .actions button[data-route],.pd-final-page #cards .pd-venue-card .actions button[data-google-maps],.pd-final-page #cards .pd-venue-card .actions button[data-site],.pd-final-page #cards .pd-venue-card .actions button.booking,.pd-final-page #cards .pd-venue-card .actions button[data-call]{display:flex!important;align-items:center!important;width:100%!important;min-height:32px!important;padding:5px 3px!important;border:0!important;border-bottom:1px solid #191919!important;border-radius:0!important;background:transparent!important;color:#171717!important;box-shadow:none!important;font-size:11px!important;text-align:left!important}",
   ".pd-final-page #cards .pd-venue-card .actions [data-route]>span[aria-hidden=true]{display:inline-block!important;margin-right:8px!important;color:#4285f4!important;font-size:15px!important}",
   ".pd-final-page #cards .pd-venue-card .actions .pd-google-pin{display:inline-block!important;width:15px!important;height:18px!important;margin:0 8px 0 1px!important;overflow:hidden!important;border-radius:80% 80% 80% 0!important;background:conic-gradient(from 25deg,#4285f4 0 25%,#34a853 25% 50%,#fbbc05 50% 73%,#ea4335 73% 88%,#4285f4 88%)!important;color:transparent!important;font-size:0!important;transform:rotate(-45deg)!important}",
   ".pd-final-page #cards .pd-venue-card .actions .pd-google-pin:after{content:''!important;display:block!important;width:5px!important;height:5px!important;margin:5px auto!important;border-radius:50%!important;background:#fff!important}",
   ".pd-final-page #cards .pd-venue-card .actions button:last-child{border-bottom:0!important}",
   ".pd-final-page #cards .pd-venue-card .actions button:after{margin-left:auto!important}",
   "@media(max-width:600px){main.page.pd-final-page #cards{width:calc(100% - 64px)!important;max-width:560px!important;margin-right:auto!important;margin-left:auto!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important}main.page.pd-final-page #cards>.card.pd-venue-card{width:100%!important;min-width:0!important;min-height:0!important;height:auto!important;border-width:2px!important;border-radius:14px!important;box-shadow:0 0 0 1px #111,0 3px 0 rgba(0,0,0,.12)!important}main.page.pd-final-page #cards>.card.pd-venue-card[data-policy-state=yes]{background:#e5f6ea!important;border-color:#087a3b!important;box-shadow:0 0 0 1px #111,0 0 0 2px #087a3b,0 3px 0 rgba(8,122,59,.22)!important}main.page.pd-final-page #cards>.card.pd-venue-card[data-policy-state=unknown]{background:#fff2cc!important;border-color:#d99a00!important;box-shadow:0 0 0 1px #111,0 0 0 2px #d99a00,0 3px 0 rgba(217,154,0,.2)!important}main.page.pd-final-page #cards>.card.pd-venue-card[data-policy-state=no]{background:#fde8eb!important;border-color:#d51f3a!important;box-shadow:0 0 0 1px #111,0 0 0 2px #d51f3a,0 3px 0 rgba(213,31,58,.22)!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-card-media{width:calc(100% - 8px)!important;aspect-ratio:2.05/1!important;margin:4px auto 0!important;border-radius:9px!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-category-photo-badge{top:5px!important;left:5px!important;min-height:20px!important;padding:3px 7px!important;font-size:9px!important}main.page.pd-final-page #cards>.card.pd-venue-card .card-body{gap:3px!important;padding:6px!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-venue-title-row{gap:2px!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-venue-title-row h2{color:#111!important;font-size:15px!important;font-weight:900!important;line-height:1.04!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-venue-title-row .heart{flex-basis:25px!important;width:25px!important;height:25px!important;min-width:25px!important;min-height:25px!important;font-size:20px!important}main.page.pd-final-page #cards>.card.pd-venue-card .address{font-size:9.5px!important;line-height:1.16!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-vote-question{font-size:10px!important;line-height:1.1!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-vote-row{gap:5px!important;padding-bottom:3px!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-vote-btn{min-height:22px!important;height:22px!important;padding:0 3px!important;border-width:1.5px!important;border-radius:6px!important;font-size:9px!important}main.page.pd-final-page #cards>.card.pd-venue-card .pd-vote-number{min-width:13px!important;height:13px!important;font-size:8px!important}main.page.pd-final-page #cards>.card.pd-venue-card .actions{margin-top:1px!important}main.page.pd-final-page #cards>.card.pd-venue-card .actions button[data-route],main.page.pd-final-page #cards>.card.pd-venue-card .actions button[data-google-maps],main.page.pd-final-page #cards>.card.pd-venue-card .actions button[data-site],main.page.pd-final-page #cards>.card.pd-venue-card .actions button.booking,main.page.pd-final-page #cards>.card.pd-venue-card .actions button[data-call]{min-height:25px!important;padding:3px 2px!important;font-size:9.5px!important}main.page.pd-final-page #cards>.card.pd-venue-card .actions .pd-google-pin{width:12px!important;height:14px!important;margin-right:6px!important}main.page.pd-final-page #cards>.card.pd-venue-card .actions .pd-google-pin:after{width:4px!important;height:4px!important;margin:4px auto!important}}",
   "#detailOverlay{align-items:center!important;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px)!important}",
   "#detailOverlay .modal{width:min(560px,100%)!important;max-height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 16px)!important;overflow-y:auto!important;overscroll-behavior:contain!important;padding:14px!important}",
   "#detailOverlay .modal-head{position:sticky!important;top:-14px!important;z-index:2!important;padding:8px 0 6px!important;background:var(--cream,#f4efe4)!important}",
   "#detailOverlay .modal h2{font-size:clamp(25px,8vw,38px)!important;line-height:1.02!important;overflow-wrap:anywhere!important}",
   "#detailOverlay .detail-photo{height:min(32dvh,240px)!important;min-height:120px!important;object-fit:cover!important}",
   "#detailOverlay .detail-actions{gap:7px!important;margin-top:12px!important}",
   "#detailOverlay .detail-actions button{min-height:40px!important;padding:0 12px!important;font-size:14px!important}",
   "@media(max-width:600px){.pd-final-page .search-row{margin-top:12px!important}.pd-final-page .search-row .search-box{height:54px!important}.pd-final-page .search-row #locBtn{width:38px!important;height:38px!important;min-width:38px!important}.pd-final-page #cards .pd-venue-card .pd-vote-btn{min-height:31px!important;height:31px!important;font-size:10px!important}}",
   "@media(prefers-reduced-motion:reduce){#detailOverlay .modal{scroll-behavior:auto!important}}"
  ].join("\n");
  document.head.appendChild(style);
 }
 updatePolicyLabels();updateAddButtons();updateCardIcons();
 document.addEventListener("click",event=>{
  if(event.target.closest(".categories .cat[data-cat],.pd-category-group-tab,.pd-category-group-subfilter"))setTimeout(updateAddButtons,0);
 });
 const cards=document.getElementById("cards");
 if(cards&&!cards.dataset.pdPolishObserver){
  cards.dataset.pdPolishObserver="true";
  new MutationObserver(updateCardIcons).observe(cards,{childList:true,subtree:true});
 }
 window.addEventListener("petsdogue:languagechange",()=>setTimeout(updatePolicyLabels,0));
 new MutationObserver(()=>setTimeout(updatePolicyLabels,0)).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});
else install();
})();
