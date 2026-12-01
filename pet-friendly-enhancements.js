<!DOCTYPE html>   
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">

<meta
name="viewport"
content="width=device-width,initial-scale=1,viewport-fit=cover"
>

<meta
id="pageDescription"
name="description"
content="Find pet-friendly cafes, restaurants, pubs, hotels, parks, beaches, vets, pet shops, grooming and events near you."
>

<meta
name="robots"
content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
>

<title>
Pet-Friendly Places Near You | PETS &amp; DOGUE
</title>

<link
rel="canonical"
href="https://www.petsanddogue.com/pet-friendly-places.html"
>

<meta property="og:type" content="website">
<meta property="og:site_name" content="PETS & DOGUE">

<meta
id="ogTitle"
property="og:title"
content="Pet-Friendly Places Near You | PETS &amp; DOGUE"
>

<meta
id="ogDescription"
property="og:description"
content="Find pet-friendly places near you."
>

<meta
property="og:url"
content="https://www.petsanddogue.com/pet-friendly-places.html"
>

<meta
property="og:image"
content="https://www.petsanddogue.com/file_00000000a9d471fda9b4629589be22a9.png"
>

<link
rel="stylesheet"
href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
crossorigin=""
>

<style>

:root{
--black:#070707;
--cream:#f4efe4;
--white:#fff;
--gold:#c99729;
--green:#54ef0b;
--green-dark:#24641c;
--soft:#d9f8ca;
--line:#cfc7b8;
--grey:#777269;
--yellow:#ffd75b;
--shadow:0 18px 45px rgba(0,0,0,.10);
}

*{
box-sizing:border-box;
}

html,
body{
margin:0;
background:var(--cream);
color:#111;
font-family:Arial,Helvetica,sans-serif;
}

html{
scroll-behavior:smooth;
}

body.lock{
overflow:hidden;
}

button,
input,
select{
font:inherit;
}

button{
cursor:pointer;
}

a{
color:inherit;
text-decoration:none;
}

.page{
max-width:1180px;
margin:auto;
padding:28px 26px 70px;
}

.discovery{
display:grid;
grid-template-columns:minmax(0,1.55fr) minmax(270px,.85fr);
gap:28px;
}

.hero-title-row{
display:flex;
align-items:flex-start;
gap:12px;
}

.copy h1{
max-width:680px;
margin:0 0 12px;
font:400 clamp(37px,5vw,65px)/.94 Georgia,serif;
letter-spacing:-2px;
}

.copy p{
max-width:630px;
margin:0;
color:#555047;
font-size:17px;
line-height:1.48;
}

.speak-btn{
flex:0 0 44px;
width:44px;
height:44px;
border:1px solid #111;
border-radius:50%;
background:#fff;
font-size:21px;
}

.search{
position:relative;
}

.search-row{
display:grid;
grid-template-columns:1fr 62px 62px;
gap:10px;
margin-top:20px;
}

.search-box{
height:60px;
display:flex;
align-items:center;
gap:12px;
padding:0 17px;
border:1px solid var(--line);
border-radius:17px;
background:#fbf8f1;
}

.search-box input{
width:100%;
border:0;
outline:0;
background:transparent;
font-size:17px;
}

.icon-btn{
height:60px;
border:0;
border-radius:17px;
background:var(--green);
font-size:29px;
font-weight:900;
}

.icon-btn.add{
background:#111;
color:#fff;
}

.suggestions{
position:absolute;
z-index:1500;
top:67px;
left:0;
right:134px;
max-height:340px;
overflow:auto;
border:1px solid var(--line);
border-radius:16px;
background:#fff;
box-shadow:0 18px 40px rgba(0,0,0,.16);
}

.suggestion{
width:100%;
padding:13px 15px;
border:0;
border-bottom:1px solid #eee;
background:#fff;
text-align:left;
}

.suggestion strong,
.suggestion small{
display:block;
}

.suggestion small{
margin-top:3px;
color:#777;
}

.location-ok{
margin-top:9px;
color:var(--green-dark);
font-size:12px;
font-weight:900;
}

.radius{
margin-top:15px;
padding:15px 6px 9px;
border-top:1px solid var(--line);
}

.radius-top{
display:flex;
justify-content:space-between;
align-items:center;
}

.radius-top span{
color:var(--grey);
font-size:12px;
font-weight:900;
letter-spacing:1px;
text-transform:uppercase;
}

.radius-top strong{
font-size:18px;
}

.radius input{
width:100%;
margin-top:11px;
accent-color:var(--green);
}

.map-shell{
position:relative;
margin-top:14px;
overflow:hidden;
border:1px solid var(--line);
border-radius:20px;
box-shadow:var(--shadow);
}

#map{
height:250px;
}

.map-add,
.map-full{
position:absolute;
z-index:600;
border:0;
box-shadow:0 7px 20px rgba(0,0,0,.2);
}

.map-add{
top:14px;
right:14px;
min-height:38px;
padding:0 14px;
border-radius:99px;
background:#111;
color:#fff;
font-weight:900;
}

.map-full{
left:14px;
bottom:14px;
width:42px;
height:42px;
border-radius:50%;
background:#fff;
font-size:20px;
}

.categories{
display:grid;
gap:8px;
}

.cat{
min-height:51px;
width:100%;
display:flex;
align-items:center;
gap:13px;
padding:0 20px;
border:1px solid var(--line);
border-radius:999px;
background:transparent;
text-align:left;
font-weight:900;
}

.cat.active{
background:#090909;
color:#fff;
border-color:#090909;
}

.cat.saved{
background:var(--soft);
color:#173b13;
}

.cat.saved.active{
background:var(--green);
color:#071007;
}

.cat i{
width:25px;
font-style:normal;
text-align:center;
font-size:20px;
}

.cat[data-cat="veterinary"] i{
color:#e53935;
}

.results-head{
margin-top:26px;
padding-top:22px;
border-top:1px solid var(--line);
display:flex;
justify-content:space-between;
align-items:center;
gap:12px;
}

.count{
font-size:18px;
font-weight:900;
}

.sort{
min-height:48px;
padding:0 17px;
border:1px solid var(--line);
border-radius:999px;
background:#fbf8f1;
}

.status{
min-height:28px;
margin:10px 0;
color:var(--green-dark);
font-weight:800;
}

.cards{
display:grid;
grid-template-columns:repeat(3,minmax(0,1fr));
gap:16px;
}

.card{
position:relative;
min-height:410px;
overflow:hidden;
border-radius:18px;
background:#111;
box-shadow:var(--shadow);
isolation:isolate;
}

.card-bg,
.card-photo{
position:absolute;
inset:0;
width:100%;
height:100%;
}

.card-photo{
z-index:-3;
object-fit:cover;
}

.card-bg{
z-index:-4;
display:grid;
place-items:center;
overflow:hidden;
background:
radial-gradient(circle at 20% 20%,rgba(84,239,11,.34),transparent 40%),
linear-gradient(145deg,#283424,#070707 68%);
}

.card[data-category="cafe"] .card-bg{
background:
radial-gradient(circle at 20% 15%,#d79c62,transparent 43%),
linear-gradient(145deg,#552e1a,#100b09);
}

.card[data-category="restaurant"] .card-bg{
background:
radial-gradient(circle at 15% 15%,#ca6f62,transparent 42%),
linear-gradient(145deg,#4b1919,#080505);
}

.card[data-category="pub"] .card-bg{
background:
radial-gradient(circle at 20% 15%,#d0a53d,transparent 40%),
linear-gradient(145deg,#453716,#080705);
}

.card[data-category="hotel"] .card-bg{
background:
radial-gradient(circle at 15% 15%,#927cff,transparent 42%),
linear-gradient(145deg,#21184b,#07060a);
}

.card[data-category="park"] .card-bg,
.card[data-category="beach"] .card-bg{
background:
radial-gradient(circle at 15% 15%,#62d8c4,transparent 42%),
linear-gradient(145deg,#153f36,#050a08);
}

.card[data-category="veterinary"] .card-bg{
background:
radial-gradient(circle at 15% 15%,#ff6262,transparent 42%),
linear-gradient(145deg,#491414,#080505);
}

.fallback-icon{
font-size:78px;
opacity:.42;
filter:grayscale(.2);
}

.card:after{
content:"";
position:absolute;
inset:0;
z-index:-2;
background:
linear-gradient(
to bottom,
rgba(0,0,0,.03) 10%,
rgba(0,0,0,.18) 40%,
rgba(0,0,0,.96) 100%
);
}

.heart{
position:absolute;
z-index:3;
top:14px;
right:14px;
width:48px;
height:48px;
border:0;
border-radius:50%;
background:rgba(0,0,0,.62);
color:#fff;
font-size:30px;
}

.heart.on{
color:#ff5b7f;
}

.card-body{
position:absolute;
left:0;
right:0;
bottom:0;
padding:18px;
color:#fff;
}

.card-top{
display:flex;
justify-content:space-between;
align-items:center;
gap:8px;
}

.badge{
display:inline-flex;
min-height:29px;
align-items:center;
padding:0 11px;
border-radius:99px;
background:var(--gold);
color:#111;
font-size:12px;
font-weight:900;
}

.card h2{
margin:10px 0 7px;
font:400 29px/1 Georgia,serif;
}

.address{
margin:0;
color:rgba(255,255,255,.82);
font-size:13px;
line-height:1.35;
}

.pet-row{
display:flex;
align-items:center;
flex-wrap:wrap;
gap:7px;
margin-top:11px;
}

.pet{
display:inline-flex;
min-height:30px;
align-items:center;
padding:0 10px;
border-radius:99px;
background:var(--green);
color:#0b1e06;
font-size:11px;
font-weight:900;
}

.pet.unknown{
background:#eee;
color:#222;
}

.pet.outside{
background:var(--yellow);
color:#17120a;
}

.policy-plus{
width:30px;
height:30px;
padding:0;
border:1px solid #fff;
border-radius:50%;
background:#fff;
color:#111;
font-size:22px;
font-weight:900;
line-height:1;
}

.meta{
margin-top:9px;
font-size:11px;
}

.actions{
display:flex;
flex-wrap:wrap;
gap:8px;
margin-top:12px;
}

.actions button{
min-height:34px;
padding:0 12px;
border:1px solid rgba(255,255,255,.65);
border-radius:99px;
background:rgba(0,0,0,.5);
color:#fff;
font-size:10px;
font-weight:900;
}

.actions button.booking{
background:var(--gold);
border-color:var(--gold);
color:#111;
}

.empty{
grid-column:1/-1;
padding:55px 20px;
border:1px solid var(--line);
border-radius:20px;
background:#fbf8f1;
text-align:center;
}

.more{
display:block;
margin:22px auto 0;
min-height:48px;
padding:0 24px;
border:0;
border-radius:99px;
background:#111;
color:#fff;
font-weight:900;
}

.overlay{
position:fixed;
inset:0;
z-index:16000;
display:none;
align-items:center;
justify-content:center;
padding:18px;
background:rgba(0,0,0,.72);
}

.overlay.open{
display:flex;
}

.modal{
width:min(560px,100%);
max-height:90vh;
overflow:auto;
padding:22px;
border-radius:22px;
background:var(--cream);
box-shadow:0 25px 70px rgba(0,0,0,.35);
}

.modal-head{
display:flex;
justify-content:space-between;
gap:12px;
align-items:flex-start;
}

.modal h2{
margin:0;
font:400 34px/1 Georgia,serif;
}

.close{
width:42px;
height:42px;
border:0;
border-radius:50%;
background:#111;
color:#fff;
font-size:25px;
}

.policy-grid{
display:grid;
gap:10px;
margin-top:15px;
}

.policy-choice{
display:flex;
gap:10px;
align-items:center;
padding:14px;
border:1px solid var(--line);
border-radius:14px;
background:#fff;
font-weight:800;
}

.policy-choice input{
width:22px;
height:22px;
accent-color:var(--green);
}

.policy-note{
margin:11px 0 0;
color:#68635a;
font-size:13px;
line-height:1.45;
}

.submit{
width:100%;
min-height:50px;
margin-top:16px;
border:0;
border-radius:13px;
background:var(--green);
font-weight:900;
}

.field{
margin-top:15px;
}

.field label{
display:block;
margin-bottom:7px;
font-size:12px;
font-weight:900;
text-transform:uppercase;
}

.field input,
.field select{
width:100%;
height:50px;
padding:0 13px;
border:1px solid var(--line);
border-radius:13px;
background:#fff;
}

/* Event form: PETS & DOGUE editorial cream, black, gold and signature green. */
#eventFormOverlay .event-modal{
width:min(620px,100%);
max-height:min(92dvh,900px);
padding:24px 22px calc(24px + env(safe-area-inset-bottom));
overflow:auto;
overscroll-behavior:contain;
border:1px solid rgba(201,151,41,.72);
border-radius:28px;
background:#f4efe4;
color:#111;
box-shadow:0 25px 70px rgba(0,0,0,.55);
}

#eventFormOverlay .event-modal .modal-head{
position:sticky;
top:-24px;
z-index:4;
align-items:center;
margin:-24px -22px 20px;
padding:20px 22px 14px;
 background:#f4efe4;
border-bottom:1px solid rgba(201,151,41,.5);
}

#eventFormOverlay .event-modal .modal-head h2,
#eventFormOverlay .event-modal h2{
 color:#111;
font:400 clamp(34px,8vw,48px)/.98 Georgia,serif;
}

#eventFormOverlay .event-modal .close,
#eventCountryPicker button#eventCountryPickerClose{
flex:0 0 46px;
width:46px;
height:46px;
border:1px solid rgba(226,197,121,.55);
border-radius:50%;
 background:#111;
color:#fff;
font-size:27px;
}

#eventFormOverlay .event-modal .field label{
color:#15120c;
font-size:12px;
letter-spacing:.045em;
}

#eventFormOverlay .event-modal .field input,
#eventFormOverlay .event-modal .field select,
#eventFormOverlay .event-modal textarea,
#eventCountryPicker input{
width:100%;
min-height:54px;
padding:12px 15px;
border:1px solid #cfc7b8;
border-radius:17px;
background:#fff;
color:#111;
font:inherit;
font-size:16px;
}

#eventFormOverlay .event-modal textarea{
min-height:112px;
resize:vertical;
}

#eventFormOverlay .event-modal input:focus,
#eventFormOverlay .event-modal textarea:focus,
#eventCountryPicker input:focus{
outline:3px solid rgba(201,151,41,.48);
outline-offset:2px;
}

#eventFormOverlay .event-modal input:disabled{
background:#e9e6df;
color:#777;
}

#eventFormOverlay .event-modal .submit{
min-height:56px;
margin-top:14px;
border:1px solid #45c900;
border-radius:17px;
background:#54ef0b;
color:#111;
font-size:16px;
font-weight:900;
box-shadow:0 5px 12px rgba(44,90,10,.12);
}

#eventFormOverlay .event-modal #eventFormCancel{
border:1px solid rgba(226,197,121,.42);
background:#111;
color:#f4efe4;
box-shadow:none;
}

#eventFormOverlay .event-modal .policy-note{
color:#6e675b;
}

#eventFormOverlay .event-location-results,
#eventFormOverlay .event-city-results{
z-index:12!important;
max-height:220px;
overflow:auto;
border:1px solid rgba(201,151,41,.48)!important;
border-radius:16px!important;
 background:#fff!important;
box-shadow:0 12px 28px #0008!important;
}

#eventFormOverlay .event-suggestion{
display:block;
width:100%;
padding:12px 14px;
border:0;
border-bottom:1px solid #333;
 background:#fff;
color:#111;
text-align:left;
}

#eventFormOverlay .event-suggestion:last-child{border-bottom:0}
#eventFormOverlay .event-suggestion strong{display:block;font-size:14px}
#eventFormOverlay .event-suggestion small{display:block;margin-top:3px;color:#766f63;font-size:12px}

#eventFormOverlay .event-date-display-wrap{position:relative}
#eventFormOverlay .event-date-inputs{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#eventFormOverlay .event-sub-label{display:block;margin:0 0 7px;color:#6e675b;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
#eventFormOverlay #eventDateDisplay{padding-right:52px!important;cursor:pointer}
#eventFormOverlay #eventTimeDisplay{padding-right:52px!important;cursor:pointer}
#eventFormOverlay .event-ready-mark{
position:absolute;
right:13px;
top:50%;
display:none;
width:28px;
height:28px;
transform:translateY(-50%);
place-items:center;
border-radius:50%;
background:#54ef0b;
color:#111;
font-weight:900;
}
#eventFormOverlay .event-date-display-wrap.is-ready .event-ready-mark{display:grid}

#eventDatePicker{
position:fixed!important;
z-index:18200!important;
inset:0!important;
align-items:center!important;
justify-content:center!important;
padding:16px!important;
background:rgba(0,0,0,.68)!important;
}
#eventDatePicker:not([hidden]){display:flex!important}
#eventDatePicker .event-date-dialog{
width:min(100%,460px);
max-height:90dvh;
overflow:auto;
padding:20px;
border:1px solid rgba(201,151,41,.7);
border-radius:26px;
background:#f4efe4;
color:#111;
box-shadow:0 24px 65px #0009;
}
#eventDatePicker .event-date-heading{
margin:0 auto 18px;
color:#111;
font:400 28px/1 Georgia,serif;
}
#eventDatePicker .event-date-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
#eventDatePicker .event-date-actions{display:flex;gap:10px}
#eventDatePicker .event-date-actions button{
width:48px;height:48px;border:0;border-radius:50%;font-size:26px;font-weight:900
}
#eventDatePicker .event-date-actions .date-cancel{background:#111;color:#fff;border:1px solid #111}
#eventDatePicker .event-date-actions .date-confirm{background:#54ef0b;color:#111}
#eventDatePicker .event-date-grid{display:grid;grid-template-columns:1fr 1.25fr .8fr;gap:9px}
#eventDatePicker .event-date-part label,
#eventDatePicker .event-time-title{display:block;margin:0 0 7px;color:#55482e;font-size:11px;font-weight:900;letter-spacing:.06em;text-transform:uppercase}
#eventDatePicker .event-date-part select{
width:100%;height:50px;padding:0 10px;border:1px solid #cfc7b8;border-radius:14px;background:#fff;color:#111;font-size:15px
}
#eventDatePicker .event-time-block{margin-top:20px}
#eventDatePicker .event-time-wheels{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:10px}
#eventDatePicker .event-time-digit{width:100%;height:64px;padding:0 12px;border:1px solid #cfc7b8;border-radius:14px;background:#fff;color:#111;text-align:center;font:700 28px/1 Arial,Helvetica,sans-serif;letter-spacing:.06em}
#eventDatePicker .event-time-colon{padding-bottom:17px;color:#111;font-size:28px;font-weight:900}
#eventDatePicker .event-time-hint{margin:10px 0 0;color:#6e675b;font-size:12px;line-height:1.4}
#eventDatePicker .event-time-separator{display:none}

#eventCountryPicker section{
border:1px solid rgba(201,151,41,.7);
background:#070707!important;
color:#f4efe4;
}
#eventCountryPicker h3{color:#e2c579}
#eventCountryPicker #eventCountryList button{
border-bottom-color:#302b20!important;
background:#111!important;
color:#f4efe4!important;
}

#eventFormOverlay #eventPhotoPreview{
display:flex;
align-items:center;
gap:12px;
margin-top:12px;
padding:9px;
border:1px solid rgba(201,151,41,.4);
border-radius:16px;
 background:#fff;
}
#eventFormOverlay #eventPhotoPreview[hidden]{display:none}
#eventFormOverlay #eventPhotoPreview img{
width:64px;height:64px;object-fit:cover;border-radius:11px;background:#222
}
#eventFormOverlay #eventPhotoName{margin:0;color:#483713;overflow-wrap:anywhere}

#eventFormOverlay .event-form-section-title{
margin:22px 0 2px;
padding-top:17px;
border-top:1px solid rgba(201,151,41,.55);
color:#4d3914;
font:700 13px/1.3 Arial,Helvetica,sans-serif;
letter-spacing:.12em;
text-transform:uppercase;
}
#eventFormOverlay .event-form-help{margin:6px 0 0;color:#71695c;font-size:12px;line-height:1.4}
#eventFormOverlay .event-photo-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#eventFormOverlay .event-photo-actions .submit{margin-top:8px;padding:0 9px;background:#54ef0b;color:#111;border:1px solid #45c900;box-shadow:none;font-size:14px}
#eventFormOverlay #eventPreviewButton{position:sticky;bottom:0;z-index:2;margin-top:18px;background:#54ef0b;color:#111}
#eventFormOverlay #eventFormCancel{margin-top:8px;background:#111;color:#f4efe4;border-color:#111}
#eventFormOverlay .event-selected-place{background:#f5f4ee!important;color:#19160f!important;border-bottom-color:#e2d8c4!important}
#eventFormOverlay .event-manual-city{font-weight:700;color:#234b18!important}

@media(max-width:520px){
 #eventFormOverlay.overlay{padding:10px}
 #eventFormOverlay .event-modal{max-height:calc(100dvh - 20px);padding:20px 16px calc(20px + env(safe-area-inset-bottom));border-radius:25px}
 #eventFormOverlay .event-modal .modal-head{top:-20px;margin:-20px -16px 16px;padding:16px 16px 12px}
 #eventFormOverlay .event-modal .modal-head h2{font-size:39px}
 #eventDatePicker .event-date-dialog{padding:16px;border-radius:23px}
 #eventDatePicker .event-time-digit{height:60px;font-size:25px}
}

.detail-photo{
width:100%;
height:220px;
object-fit:cover;
border-radius:15px;
background:#111;
}

.detail-meta{
margin-top:10px;
color:#666;
}

.detail-actions{
display:flex;
flex-wrap:wrap;
gap:8px;
margin-top:16px;
}

.detail-actions button{
min-height:42px;
padding:0 14px;
border:1px solid #111;
border-radius:99px;
background:#fff;
font-weight:900;
}

.detail-actions .dark{
background:#111;
color:#fff;
}

.route-app{
width:100%;
min-height:60px;
display:flex;
align-items:center;
gap:14px;
padding:0 20px;
border:0;
border-radius:16px;
font-size:17px;
font-weight:900;
}

.route-app+.route-app{
margin-top:12px;
}

.route-google{
background:#4285f4;
color:#fff;
}

.route-waze{
background:#33ccff;
color:#07324a;
}

.route-apple{
background:#111;
color:#fff;
}

.fullmap{
position:fixed;
inset:0;
z-index:15500;
display:none;
background:#fff;
}

.fullmap.open{
display:block;
}

#fullMap{
position:absolute;
inset:0;
}

.fullbar{
position:absolute;
z-index:800;
top:0;
left:0;
right:0;
display:flex;
justify-content:space-between;
align-items:center;
padding:calc(env(safe-area-inset-top) + 12px) 14px 20px;
background:linear-gradient(#000,transparent);
color:#fff;
font-weight:900;
}

.fullbar button{
width:44px;
height:44px;
border:0;
border-radius:50%;
background:#fff;
font-size:25px;
}

.full-locate{
position:absolute;
z-index:850;
right:18px;
bottom:calc(env(safe-area-inset-bottom) + 24px);
width:56px;
height:56px;
display:grid;
place-items:center;
border:0;
border-radius:50%;
background:#fff;
color:#111;
box-shadow:0 7px 22px rgba(0,0,0,.28);
font-size:30px;
font-weight:900;
}

.marker{
width:34px;
height:34px;
display:grid;
place-items:center;
border:3px solid #fff;
border-radius:50%;
background:var(--green);
box-shadow:0 3px 12px rgba(0,0,0,.28);
}

.userdot{
width:23px;
height:23px;
border:4px solid #fff;
border-radius:50%;
background:#2f82ef;
box-shadow:
0 0 0 8px rgba(47,130,239,.16),
0 2px 10px rgba(0,0,0,.3);
}

html[dir="rtl"] body{
direction:rtl;
}

html[dir="rtl"] .cat,
html[dir="rtl"] .suggestion{
text-align:right;
}

html[dir="rtl"] .heart{
right:auto;
left:14px;
}

@media(max-width:850px){

.page{
padding:12px 12px 38px;
}

.discovery{
display:grid;
grid-template-columns:minmax(0,1fr);
gap:8px;
}

.discovery > div:first-child{
display:contents;
}

.copy{
order:1;
}

.search{
order:2;
}

.location-ok{
order:3;
margin-top:3px;
font-size:11px;
}

.radius{
order:4;
margin-top:5px;
padding:9px 4px 5px;
}

.categories{
order:5;
width:100%;
height:auto;
min-height:82px;
display:grid;
grid-template-rows:repeat(2,38px);
grid-auto-flow:column;
grid-auto-columns:max-content;
align-content:start;
gap:6px 7px;
overflow-x:auto;
overflow-y:hidden;
padding:2px 2px 8px;
scrollbar-width:thin;
-webkit-overflow-scrolling:touch;
}

.map-shell{
order:6;
margin-top:2px;
}

.copy h1{
max-width:100%;
margin-bottom:7px;
font-size:clamp(28px,7vw,34px);
line-height:1;
letter-spacing:-1px;
}

.copy p{
max-width:100%;
font-size:12px;
line-height:1.35;
}

.hero-title-row{
gap:7px;
}

.speak-btn{
flex:0 0 36px;
width:36px;
height:36px;
font-size:17px;
}

.search-row{
grid-template-columns:minmax(0,1fr) 46px;
gap:7px;
margin-top:9px;
}

.search-box,
.icon-btn{
height:46px;
}

.search-box{
gap:8px;
padding:0 12px;
border-radius:14px;
}

.search-box input{
font-size:14px;
}

.icon-btn{
border-radius:14px;
font-size:24px;
}

.icon-btn.add{
display:none;
}

.cat{
width:max-content;
min-width:0;
min-height:38px;
padding:0 12px;
gap:7px;
border:1px solid var(--line);
border-radius:999px;
font-size:11px;
white-space:nowrap;
}

.cat span{
white-space:nowrap;
}

.cat i{
width:17px;
font-size:14px;
}

.cat[data-cat="all"]{
--category-color:#e8ddff;
background:var(--category-color)!important;
}

.cat[data-cat="cafe"]{
--category-color:#ffe1bd;
background:var(--category-color)!important;
}

.cat[data-cat="restaurant"]{
--category-color:#ffd9d5;
background:var(--category-color)!important;
}

.cat[data-cat="pub"]{
--category-color:#eee1c5;
background:var(--category-color)!important;
}

.cat[data-cat="pizzeria"]{
--category-color:#f8dced;
background:var(--category-color)!important;
}

.cat[data-cat="hotel"]{
--category-color:#e0dcff;
background:var(--category-color)!important;
}

.cat[data-cat="park"]{
--category-color:#d9f1d2;
background:var(--category-color)!important;
}

.cat[data-cat="beach"]{
--category-color:#cceeff;
background:var(--category-color)!important;
}

.cat[data-cat="veterinary"]{
--category-color:#ffdada;
background:var(--category-color)!important;
}

.cat[data-cat="pet-shop"]{
--category-color:#fff0c2;
background:var(--category-color)!important;
}

.cat[data-cat="grooming"]{
--category-color:#eadcff;
background:var(--category-color)!important;
}

.cat[data-cat="events"]{
--category-color:#d5f2e9;
background:var(--category-color)!important;
}

.cat[data-cat="saved"]{
--category-color:#ffe0e8;
background:var(--category-color)!important;
}

.cat.active{
background:var(--category-color,#e8ddff)!important;
color:#111;
border-color:#111;
box-shadow:inset 0 0 0 1px #111;
}

.cat.saved{
color:#173b13;
}

.cat.saved.active{
background:var(--category-color,#ffe0e8)!important;
color:#111;
}

#map{
height:135px!important;
}

.results-head{
margin-top:14px;
padding-top:12px;
gap:8px;
}

.count{
font-size:15px;
}

.cards{
grid-template-columns:repeat(2,minmax(0,1fr));
gap:9px;
}

.card{
min-height:310px;
}

.card-body{
padding:11px;
}

.card h2{
font-size:19px;
}

.address{
font-size:10px;
}

.badge,
.pet{
font-size:9px;
}

.actions{
gap:5px;
}

.actions button{
min-height:29px;
padding:0 8px;
font-size:9px;
}

.heart{
width:38px;
height:38px;
font-size:23px;
}

.sort{
max-width:150px;
font-size:11px;
}

.suggestions{
right:53px;
}

}

@media(max-width:520px){

.cards{
grid-template-columns:minmax(0,1fr);
}

.card{
min-height:290px;
}

}

@media(max-width:390px){

.page{
padding-right:10px;
padding-left:10px;
}

.copy h1{
font-size:27px;
}

.categories{
grid-template-rows:repeat(2,36px);
min-height:78px;
}

.cat{
min-height:36px;
padding:0 10px;
}

}
button:focus-visible,
select:focus-visible,
input:focus-visible{
outline:3px solid var(--green);
outline-offset:3px;
}
button:focus-visible,
select:focus-visible,
input:focus-visible{
outline:3px solid var(--green);
outline-offset:3px;
}


/* Event cards and preview use the same magazine card layout as places. */
.event-card .card-photo{z-index:-3}
.event-card .event-description{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.event-card .event-route{display:inline-flex;align-items:center;min-height:34px;padding:0 12px;border:1px solid rgba(255,255,255,.65);border-radius:99px;background:rgba(0,0,0,.5);color:#fff;font-size:10px;font-weight:900}
.event-preview-card{min-height:440px;margin:0 0 14px;border:1px solid rgba(201,151,41,.68);border-radius:20px}
.event-preview-card .card-photo{z-index:-3}
.event-preview-card .card-body{padding:20px}
.event-preview-card .event-description{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.event-preview-card .event-route{display:inline-flex;align-items:center;min-height:38px;padding:0 15px;border:1px solid rgba(255,255,255,.75);border-radius:99px;background:rgba(0,0,0,.5);color:#fff;font-weight:900}
@media(max-width:520px){.event-preview-card{min-height:390px}.event-preview-card .card-body{padding:16px}.event-preview-card h2{font-size:27px}}
 @media(max-width:850px){

  .page{
    padding:8px 12px 28px !important;
  }

  .discovery{
    display:grid !important;
    grid-template-columns:minmax(0,1fr) !important;
    gap:7px !important;
  }

  .discovery > div:first-child{
    display:contents !important;
  }

  .copy{
    order:1 !important;
  }

  .search{
    order:2 !important;
  }

  .location-ok{
    order:3 !important;
    margin-top:0 !important;
    font-size:12px !important;
  }

  .radius{
    order:4 !important;
    margin-top:2px !important;
    padding:7px 4px 3px !important;
  }

  .categories{
    order:5 !important;
    display:grid !important;
    grid-template-rows:repeat(2,40px) !important;
    grid-auto-flow:column !important;
    grid-auto-columns:max-content !important;
    grid-auto-rows:40px !important;
    align-content:start !important;
    align-items:start !important;
    gap:5px 7px !important;
    width:100% !important;
    height:87px !important;
    min-height:87px !important;
    max-height:87px !important;
    margin:2px 0 0 !important;
    padding:0 2px 5px !important;
    overflow-x:auto !important;
    overflow-y:hidden !important;
    scrollbar-width:thin;
    -webkit-overflow-scrolling:touch;
  }

  .cat{
    display:flex !important;
    align-items:center !important;
    justify-content:center !important;
    width:max-content !important;
    height:40px !important;
    min-width:0 !important;
    min-height:40px !important;
    max-height:40px !important;
    padding:0 12px !important;
    gap:6px !important;
    border:1px solid #cfc8bb !important;
    border-radius:999px !important;
    color:#111 !important;
    font-size:11px !important;
    line-height:1 !important;
    white-space:nowrap !important;
  }

  .cat span{
    white-space:nowrap !important;
  }

  .cat i{
    width:16px !important;
    font-size:13px !important;
  }

  .cat[data-cat="all"]{
    background:#e8ddff !important;
  }

  .cat[data-cat="cafe"]{
    background:#ffe1bd !important;
  }

  .cat[data-cat="restaurant"]{
    background:#ffd9d5 !important;
  }

  .cat[data-cat="pub"]{
    background:#eee1c5 !important;
  }

  .cat[data-cat="pizzeria"]{
    background:#f8dced !important;
  }

  .cat[data-cat="hotel"]{
    background:#e0dcff !important;
  }

  .cat[data-cat="park"]{
    background:#d9f1d2 !important;
  }

  .cat[data-cat="beach"]{
    background:#cceeff !important;
  }

  .cat[data-cat="veterinary"]{
    background:#ffdada !important;
  }

  .cat[data-cat="pet-shop"]{
    background:#fff0c2 !important;
  }

  .cat[data-cat="grooming"]{
    background:#eadcff !important;
  }

  .cat[data-cat="events"]{
    background:#d5f2e9 !important;
  }

  .cat[data-cat="saved"]{
    background:#ffe0e8 !important;
  }

  .cat.active{
    border:2px solid #111 !important;
    box-shadow:inset 0 0 0 1px #fff !important;
    color:#111 !important;
  }

  .copy h1{
    max-width:100% !important;
    margin:0 0 5px !important;
    font-size:clamp(25px,6.5vw,30px) !important;
    line-height:.96 !important;
    letter-spacing:-1px !important;
  }

  .copy p{
    max-width:100% !important;
    margin:0 !important;
    font-size:13px !important;
    line-height:1.3 !important;
  }

  .hero-title-row{
    gap:5px !important;
  }

  .speak-btn{
    flex:0 0 34px !important;
    width:34px !important;
    height:34px !important;
    font-size:16px !important;
  }

  .search-row{
    grid-template-columns:minmax(0,1fr) 44px !important;
    gap:7px !important;
    margin-top:7px !important;
  }

  .search-box,
  .icon-btn{
    height:44px !important;
  }

  .search-box{
    gap:7px !important;
    padding:0 11px !important;
    border-radius:14px !important;
  }

  .search-box input{
    font-size:14px !important;
  }

  .icon-btn{
    border-radius:14px !important;
    font-size:23px !important;
  }

  .icon-btn.add{
    display:none !important;
  }

  .map-shell{
    order:6 !important;
    margin-top:0 !important;
  }

  #map{
    height:130px !important;
  }

  .results-head{
    margin-top:10px !important;
    padding-top:9px !important;
    gap:7px !important;
  }

  .cards{
    grid-template-columns:minmax(0,1fr) !important;
    gap:12px !important;
  }

  .card{
    min-height:290px !important;
    border-radius:18px !important;
  }

  .card-body{
    padding:12px !important;
  }

  .card h2{
    margin:8px 0 6px !important;
    font-size:23px !important;
  }

  .address{
    font-size:12px !important;
    line-height:1.3 !important;
  }

  .pet-row{
    gap:6px !important;
    margin-top:8px !important;
  }
}

@media(max-width:390px){
  .page{
    padding-right:9px !important;
    padding-left:9px !important;
  }

  .categories{
    grid-template-rows:repeat(2,38px) !important;
    grid-auto-rows:38px !important;
    height:83px !important;
    min-height:83px !important;
    max-height:83px !important;
  }

  .cat{
    height:38px !important;
    min-height:38px !important;
    max-height:38px !important;
    padding:0 10px !important;
  }
}
</style>
<style id="pd-discovery-filter-enhancements">
.nearby-filter{
  flex:0 0 auto;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:7px;
  min-height:38px;
  width:max-content;
  padding:0 12px;
  border:1px solid #6fa8ee;
  border-radius:999px;
  background:#eaf3ff;
  color:#123f7a;
  font:900 12px/1.1 Arial,Helvetica,sans-serif;
  white-space:nowrap;
  box-shadow:0 2px 0 #c7d8ed,0 4px 8px rgba(0,0,0,.1);
  cursor:pointer;
}
.nearby-filter i{
  display:grid;
  place-items:center;
  width:24px;
  height:24px;
  border-radius:50%;
  background:#fff;
  font-size:18px;
  font-style:normal;
}
.nearby-filter[aria-pressed="true"]{
  background:#1976d2;
  border-color:#0d5db0;
  color:#fff;
}
.pet-policy-filters{
  display:flex;
  align-items:center;
  gap:7px;
  width:100%;
  margin:5px 0 0;
  padding:4px 1px 8px;
  overflow-x:auto;
  scrollbar-width:none;
  -webkit-overflow-scrolling:touch;
}
.pet-policy-filters::-webkit-scrollbar{display:none}
.pet-policy-filter-label{
  flex:0 0 auto;
  margin-right:2px;
  color:#615d55;
  font:900 11px/1 Arial,Helvetica,sans-serif;
  text-transform:uppercase;
}
.pet-policy-filter{
  flex:0 0 auto;
  min-height:34px;
  padding:0 11px;
  border:1px solid #c9c2b5;
  border-radius:999px;
  background:#fbf8f1;
  color:#28251f;
  font:800 11px/1.1 Arial,Helvetica,sans-serif;
  white-space:nowrap;
  cursor:pointer;
}
.pet-policy-filter.active{
  border-color:#145f35;
  background:#145f35;
  color:#fff;
}
.pet-policy-filter[data-policy-filter="allowed"].active{background:#147a3f;border-color:#147a3f}
.pet-policy-filter[data-policy-filter="unknown"].active{background:#a87500;border-color:#a87500}
.pet-policy-filter.prohibited{color:#a41424}
.pet-policy-filter.prohibited.active{background:#c9162e;border-color:#c9162e;color:#fff}
.pet.prohibited{
  border-color:#d2162f!important;
  background:#ffe5e8!important;
  color:#a30d20!important;
}
.cat[data-cat="barber"]{--category-color:#dbeafe;background:var(--category-color)!important}
.cat[data-cat="beauty"]{--category-color:#f5dced;background:var(--category-color)!important}
.pd-final-page #cards .card[data-pd-status="allowed"]{border:2px solid #147a3f!important}
.pd-final-page #cards .card[data-pd-status="partial"],.pd-final-page #cards .card[data-pd-status="unknown"]{border:2px solid #d69b00!important}
.pd-final-page #cards .card[data-pd-status="no"]{border:2px solid #d2162f!important}
@media(max-width:600px){
  .pet-policy-filters{margin-top:2px;padding-top:2px;padding-bottom:6px}
  .pet-policy-filter-label{font-size:10px}
  .pet-policy-filter{min-height:32px;padding:0 9px;font-size:10px}
}
</style>
</head>

<body>

<main class="page">

<section class="discovery">

<div>

<div class="copy">

<div class="hero-title-row">

<h1 data-t="heroTitle">
Find places that welcome your pet
</h1>

<button
id="speakPage"
class="speak-btn"
type="button"
aria-label="Read page aloud"
>
🔊
</button>

</div>

<p data-t="heroText">
Cafes, restaurants, hotels, beaches, parks, vets, pet shops and events near you.
</p>

</div>

<div class="search">

<div class="search-row">

<label class="search-box">
⌕
<input
id="locationInput"
type="search"
autocomplete="off"
data-ph="searchPlaceholder"
>
</label>

<button
class="icon-btn"
id="locBtn"
type="button"
aria-label="Use my location"
>
⊙
</button>

<button
class="icon-btn add"
id="addTop"
type="button"
>
+
</button>

</div>

<div
id="suggestions"
class="suggestions"
hidden
></div>

</div>

<div
class="location-ok"
id="locationOk"
></div>

<div class="radius">

<div class="radius-top">

<span data-t="radius">
Search radius
</span>

<strong id="radiusValue">
15 km
</strong>

</div>

<input
id="radius"
type="range"
min="1"
max="50"
value="15"
>

</div>

<div class="map-shell">

<div id="map"></div>

<button
class="map-add"
id="addMap"
data-t="addPlace"
type="button"
>
Add place
</button>

<button
class="map-full"
id="mapFull"
type="button"
aria-label="Open full map"
>
⛶
</button>

</div>

</div>

<aside class="categories">

<button class="nearby-filter" id="nearbyFilter" type="button" aria-pressed="false"><i>⌖</i><span data-t="nearbyToMe">Nearby to me</span></button>
<button class="cat active" data-cat="all"><i>✦</i><span data-t="catAll">All categories</span></button>
<button class="cat" data-cat="cafe"><i>☕</i><span data-t="catCafe">Cafes</span></button>
<button class="cat" data-cat="restaurant"><i>⌑</i><span data-t="catRestaurant">Restaurants</span></button>
<button class="cat" data-cat="pub"><i>♨</i><span data-t="catPub">Pubs</span></button>
<button class="cat" data-cat="pizzeria"><i>◉</i><span data-t="catPizzeria">Pizzerias</span></button>
<button class="cat" data-cat="hotel"><i>⌂</i><span data-t="catHotel">Hotels</span></button>
<button class="cat" data-cat="park"><i>♧</i><span data-t="catPark">Parks</span></button>
<button class="cat" data-cat="beach"><i>≈</i><span data-t="catBeach">Beaches</span></button>
<button class="cat" data-cat="veterinary"><i>✚</i><span data-t="catVet">Veterinary</span></button>
<button class="cat" data-cat="pet-shop"><i>▢</i><span data-t="catShop">Pet shops</span></button>
<button class="cat" data-cat="grooming"><i>✂</i><span data-t="catGrooming">Grooming</span></button>
<button class="cat" data-cat="barber"><i>✂</i><span data-t="catBarber">Barber shops</span></button>
<button class="cat" data-cat="beauty"><i>✦</i><span data-t="catBeauty">Beauty salons</span></button>
<button class="cat" data-cat="events"><i>★</i><span data-t="catEvents">Events & shows</span></button>
<button class="cat saved" data-cat="saved"><i>♡</i><span data-t="catSaved">Saved</span></button>

</aside>

</section>

<div class="pet-policy-filters" id="petPolicyFilters" role="group" aria-label="Pet policy filters">
<span class="pet-policy-filter-label" data-t="policyFilterLabel">Pet policy</span>
<button type="button" class="pet-policy-filter active" data-policy-filter="all" aria-pressed="true" data-t="policyAll">All</button>
<button type="button" class="pet-policy-filter" data-policy-filter="allowed" aria-pressed="false" data-t="policyAllowed">Allowed</button>
<button type="button" class="pet-policy-filter" data-policy-filter="unknown" aria-pressed="false" data-t="policyUnknownPartial">Not confirmed / partial</button>
<button type="button" class="pet-policy-filter prohibited" data-policy-filter="prohibited" aria-pressed="false" data-t="policyProhibited">Pets not allowed</button>
</div>

<section>

<div class="results-head">

<div id="count" class="count"></div>

<select id="sort" class="sort">

<option value="distance" data-t="sortNearest">
Nearest first
</option>

<option value="rating" data-t="sortRating">
Highest rated
</option>

<option value="popular">
Most popular
</option>

</select>

</div>

<div id="status" class="status"></div>

<div id="cards" class="cards"></div>

<button
id="more"
class="more"
data-t="loadMore"
hidden
>
Show more places
</button>

</section>

</main><div id="policyOverlay" class="overlay">

<div class="modal">

<div class="modal-head">

<div>

<h2 data-t="petPolicy">
Pet policy
</h2>

<h3 id="policyName"></h3>

</div>

<button
class="close"
data-close="policyOverlay"
type="button"
>
×
</button>

</div>

<p class="policy-note" data-t="policyHelp">
Confirm what you know about this exact place. Your confirmation will help other PETS & DOGUE users.
</p>

<div class="policy-grid">

<label class="policy-choice">

<input
id="policyInside"
type="checkbox"
>

<span data-t="inside">
Pets welcome inside
</span>

</label>

<label class="policy-choice">

<input
id="policyOutside"
type="checkbox"
>

<span data-t="outside">
Pets welcome outside
</span>

</label>

</div>

<button
id="policySave"
class="submit"
type="button"
data-t="confirm"
>
Confirm for everyone
</button>

</div>

</div>

<div id="detailOverlay" class="overlay">

<div class="modal">

<div class="modal-head">

<h2 id="detailName"></h2>

<button
class="close"
data-close="detailOverlay"
type="button"
>
×
</button>

</div>

<img
id="detailPhoto"
class="detail-photo"
alt=""
>

<div id="detailAddress" class="detail-meta"></div>
<div id="detailPolicy" class="detail-meta"></div>
<div id="detailActions" class="detail-actions"></div>

</div>

</div>

<div id="routeOverlay" class="overlay">

<div class="modal">

<div class="modal-head">

<h2 data-t="routeTitle">
Choose navigation
</h2>

<button
class="close"
data-close="routeOverlay"
type="button"
>
×
</button>

</div>

<button class="route-app route-google" id="goGoogle" type="button">
📍 Google Maps
</button>

<button class="route-app route-waze" id="goWaze" type="button">
〰 Waze
</button>

<button class="route-app route-apple" id="goApple" type="button">
 Apple Maps
</button>

</div>

</div>

<div id="fullOverlay" class="fullmap">

<div id="fullMap"></div>

<div class="fullbar">

<span id="fullMapTitle">
PETS &amp; DOGUE · MAP
</span>

<button id="fullClose" type="button">
×
</button>

</div>

<button
id="fullLocate"
class="full-locate"
type="button"
aria-label="Find my location"
>
◎
</button>

</div>

<script src="/i18n/common.js?v=2"></script>
<script src="/pets-dogue-shell.js?v=20260914-global-shell-language-1"></script>

<script
src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
crossorigin=""
></script>

<script>"use strict";const API="/api/pet-friendly-places";const COMMUNITY_API="/api/pet-friendly-community";const EVENTS_API="https://gnfjhzegcbvhzrvndndv.supabase.co/functions/v1/community-events";const EVENTS_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImduZmpoemVnY2J2aHpydm5kbmR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc1MDQ4NjAsImV4cCI6MjEwMzA4MDg2MH0.b_vjBsZujhR6ph57kq8szefr2hXEruWc6fcsx9efSeI";async function requestEvents(method="GET",payload=null){const options={method,headers:{Accept:"application/json",apikey:EVENTS_ANON_KEY,Authorization:`Bearer ${EVENTS_ANON_KEY}`}};if(payload){options.headers["Content-Type"]="application/json";options.body=JSON.stringify(payload);}const response=await fetch(EVENTS_API,options);const data=await response.json().catch(()=>({}));if(!response.ok){throw new Error(data.error||`Events API error: ${response.status}`);}return data;}const OVP="https://overpass-api.de/api/interpreter";const LANGUAGE_KEY="pets_dogue_language";const SAVED="pets_dogue_saved_places_v2";const SNAPS="pets_dogue_saved_place_snapshots_v1";const PHOTO_CACHE="pets_dogue_place_photo_cache_v1";const aliases={ua:"uk",cz:"cs",gr:"el",se:"sv",dk:"da"};const supported=["en","uk","ru","fr","de","es","it","pt","nl","pl","cs","sk","hu","ro","bg","el","sv","da","no","fi","tr","ar","hi"];const TEXT={en:{heroTitle:"Find places that welcome your pet",heroText:"Cafes, restaurants, hotels, beaches, parks, vets, pet shops and events near you.",searchPlaceholder:"City, postcode or area",radius:"Search radius",addPlace:"Add place",catAll:"All categories",catCafe:"Cafes",catRestaurant:"Restaurants",catPub:"Pubs",catPizzeria:"Pizzerias",catHotel:"Hotels",catPark:"Parks",catBeach:"Beaches",catVet:"Veterinary",catShop:"Pet shops",catGrooming:"Grooming",catEvents:"Events",catSaved:"Saved",sortNearest:"Nearest first",sortRating:"Highest rated",found:"Found",places:"places",searching:"Searching places…",osm:"Checking OpenStreetMap…",locationSearching:"Finding your location…",locationFound:"Your location",locationFail:"We could not determine your location.",noPlaces:"No places found.",tryAnother:"Try another category, a larger radius or a nearby area.",savedEmpty:"You have not saved any places yet.",policyUnknown:"Pet policy not confirmed",policyConfirmed:"Pet-friendly confirmed",inside:"Pets welcome inside",outside:"Pets welcome outside",insideOutside:"Pets welcome inside & outside",petPolicy:"Pet policy",policyHelp:"Confirm what you know about this exact place. Your confirmation will help other PETS & DOGUE users.",confirm:"Confirm for everyone",confirmed:"Thank you. This pet policy is now shared with PETS & DOGUE users.",route:"Route",website:"Website",call:"Call",loadMore:"Show more places",routeTitle:"Choose navigation"},uk:{heroTitle:"Знайдіть місця, де раді вашому улюбленцю",heroText:"Кафе, ресторани, готелі, пляжі, парки, ветеринари, зоомагазини та події поруч.",searchPlaceholder:"Місто, індекс або район",radius:"Радіус пошуку",addPlace:"Додати місце",catAll:"Усі категорії",catCafe:"Кафе",catRestaurant:"Ресторани",catPub:"Паби",catPizzeria:"Піцерії",catHotel:"Готелі",catPark:"Парки",catBeach:"Пляжі",catVet:"Ветеринарія",catShop:"Зоомагазини",catGrooming:"Грумінг",catEvents:"Події",catSaved:"Збережені",sortNearest:"Спочатку найближчі",sortRating:"Найвищий рейтинг",found:"Знайдено",places:"місць",searching:"Шукаємо місця…",osm:"Перевіряємо OpenStreetMap…",locationSearching:"Визначаємо ваше місцезнаходження…",locationFound:"Ваше місцезнаходження",locationFail:"Не вдалося визначити місцезнаходження.",noPlaces:"Місць не знайдено.",tryAnother:"Спробуйте іншу категорію, більший радіус або сусідній район.",savedEmpty:"У вас ще немає збережених місць.",policyUnknown:"Правила для тварин не підтверджені",policyConfirmed:"Pet-friendly підтверджено",inside:"Тварини дозволені всередині",outside:"Тварини дозволені надворі",insideOutside:"Тварини дозволені всередині й надворі",petPolicy:"Правила для тварин",policyHelp:"Підтвердьте, що ви знаєте про це конкретне місце. Інші користувачі PETS & DOGUE побачать вашу інформацію.",confirm:"Підтвердити для всіх",confirmed:"Дякуємо. Інформацію збережено для користувачів PETS & DOGUE.",route:"Маршрут",website:"Сайт",call:"Зателефонувати",loadMore:"Показати ще",routeTitle:"Оберіть навігацію"},ru:{heroTitle:"Найдите места, где рады вашему питомцу",heroText:"Кафе, рестораны, отели, пляжи, парки, ветеринары, зоомагазины и события рядом.",searchPlaceholder:"Город, индекс или район",radius:"Радиус поиска",addPlace:"Добавить место",catAll:"Все категории",catCafe:"Кафе",catRestaurant:"Рестораны",catPub:"Пабы",catPizzeria:"Пиццерии",catHotel:"Отели",catPark:"Парки",catBeach:"Пляжи",catVet:"Ветеринария",catShop:"Зоомагазины",catGrooming:"Груминг",catEvents:"События",catSaved:"Сохранённые",sortNearest:"Сначала ближайшие",sortRating:"Сначала лучший рейтинг",found:"Найдено",places:"мест",searching:"Ищем места…",osm:"Проверяем OpenStreetMap…",locationSearching:"Определяем ваше местоположение…",locationFound:"Ваше местоположение",locationFail:"Не удалось определить местоположение.",noPlaces:"Места не найдены.",tryAnother:"Попробуйте другую категорию, больший радиус или соседний район.",savedEmpty:"У вас пока нет сохранённых мест.",policyUnknown:"Правила для животных не подтверждены",policyConfirmed:"Pet-friendly подтверждено",inside:"Животные разрешены внутри",outside:"Животные разрешены снаружи",insideOutside:"Животные разрешены внутри и снаружи",petPolicy:"Правила для животных",policyHelp:"Подтвердите то, что вы знаете именно об этом заведении. Эту информацию увидят другие пользователи PETS & DOGUE.",confirm:"Подтвердить для всех",confirmed:"Спасибо. Правила этого места теперь видят пользователи PETS & DOGUE.",route:"Маршрут",website:"Сайт",call:"Позвонить",loadMore:"Показать ещё",routeTitle:"Выберите навигацию"},fr:{heroTitle:"Trouvez des lieux où votre animal est le bienvenu",heroText:"Cafés, restaurants, hôtels, plages, parcs, vétérinaires et événements près de vous.",searchPlaceholder:"Ville, code postal ou quartier",radius:"Rayon de recherche",addPlace:"Ajouter un lieu",catAll:"Toutes les catégories",catCafe:"Cafés",catRestaurant:"Restaurants",catPub:"Pubs",catPizzeria:"Pizzerias",catHotel:"Hôtels",catPark:"Parcs",catBeach:"Plages",catVet:"Vétérinaires",catShop:"Animaleries",catGrooming:"Toilettage",catEvents:"Événements",catSaved:"Enregistrés",sortNearest:"Les plus proches",sortRating:"Mieux notés",found:"Trouvé",places:"lieux",searching:"Recherche des lieux…",osm:"Vérification d’OpenStreetMap…",locationSearching:"Recherche de votre position…",locationFound:"Votre position",locationFail:"Impossible de déterminer votre position.",noPlaces:"Aucun lieu trouvé.",tryAnother:"Essayez une autre catégorie ou un rayon plus large.",savedEmpty:"Aucun lieu enregistré.",policyUnknown:"Politique animaux non confirmée",policyConfirmed:"Pet-friendly confirmé",inside:"Animaux admis à l’intérieur",outside:"Animaux admis à l’extérieur",insideOutside:"Animaux admis à l’intérieur et à l’extérieur",petPolicy:"Politique animaux",policyHelp:"Confirmez ce que vous savez sur ce lieu précis pour aider les autres utilisateurs.",confirm:"Confirmer pour tous",confirmed:"Merci. Cette information est maintenant partagée.",route:"Itinéraire",website:"Site web",call:"Appeler",loadMore:"Afficher plus",routeTitle:"Choisir la navigation"},de:{heroTitle:"Finde Orte, an denen dein Haustier willkommen ist",heroText:"Cafés, Restaurants, Hotels, Strände, Parks, Tierärzte und Veranstaltungen in deiner Nähe.",searchPlaceholder:"Stadt, Postleitzahl oder Gebiet",radius:"Suchradius",addPlace:"Ort hinzufügen",catAll:"Alle Kategorien",catCafe:"Cafés",catRestaurant:"Restaurants",catPub:"Pubs",catPizzeria:"Pizzerien",catHotel:"Hotels",catPark:"Parks",catBeach:"Strände",catVet:"Tierärzte",catShop:"Tierläden",catGrooming:"Tierpflege",catEvents:"Veranstaltungen",catSaved:"Gespeichert",sortNearest:"Nächste zuerst",sortRating:"Beste Bewertung",found:"Gefunden",places:"Orte",searching:"Orte werden gesucht…",osm:"OpenStreetMap wird geprüft…",locationSearching:"Standort wird gesucht…",locationFound:"Dein Standort",locationFail:"Standort konnte nicht bestimmt werden.",noPlaces:"Keine Orte gefunden.",tryAnother:"Versuche eine andere Kategorie oder einen größeren Radius.",savedEmpty:"Noch keine gespeicherten Orte.",policyUnknown:"Haustierregel nicht bestätigt",policyConfirmed:"Pet-friendly bestätigt",inside:"Haustiere innen willkommen",outside:"Haustiere draußen willkommen",insideOutside:"Haustiere innen und draußen willkommen",petPolicy:"Haustierregeln",policyHelp:"Bestätige, was du über genau diesen Ort weißt.",confirm:"Für alle bestätigen",confirmed:"Danke. Diese Information wird jetzt geteilt.",route:"Route",website:"Website",call:"Anrufen",loadMore:"Mehr anzeigen",routeTitle:"Navigation wählen"},es:{heroTitle:"Encuentra lugares donde tu mascota sea bienvenida",heroText:"Cafés, restaurantes, hoteles, playas, parques, veterinarios y eventos cerca de ti.",searchPlaceholder:"Ciudad, código postal o zona",radius:"Radio de búsqueda",addPlace:"Añadir lugar",catAll:"Todas las categorías",catCafe:"Cafés",catRestaurant:"Restaurantes",catPub:"Pubs",catPizzeria:"Pizzerías",catHotel:"Hoteles",catPark:"Parques",catBeach:"Playas",catVet:"Veterinarios",catShop:"Tiendas de mascotas",catGrooming:"Peluquería",catEvents:"Eventos",catSaved:"Guardados",sortNearest:"Más cercanos",sortRating:"Mejor valoración",found:"Encontrados",places:"lugares",searching:"Buscando lugares…",osm:"Comprobando OpenStreetMap…",locationSearching:"Buscando tu ubicación…",locationFound:"Tu ubicación",locationFail:"No se pudo determinar tu ubicación.",noPlaces:"No se encontraron lugares.",tryAnother:"Prueba otra categoría o un radio mayor.",savedEmpty:"Aún no tienes lugares guardados.",policyUnknown:"Política de mascotas no confirmada",policyConfirmed:"Pet-friendly confirmado",inside:"Mascotas permitidas dentro",outside:"Mascotas permitidas fuera",insideOutside:"Mascotas permitidas dentro y fuera",petPolicy:"Política de mascotas",policyHelp:"Confirma lo que sabes sobre este lugar concreto.",confirm:"Confirmar para todos",confirmed:"Gracias. Esta información ya es compartida.",route:"Ruta",website:"Sitio web",call:"Llamar",loadMore:"Mostrar más",routeTitle:"Elegir navegación"},it:{heroTitle:"Trova luoghi dove il tuo animale è benvenuto",heroText:"Caffè, ristoranti, hotel, spiagge, parchi, veterinari ed eventi vicino a te.",searchPlaceholder:"Città, CAP o zona",radius:"Raggio di ricerca",addPlace:"Aggiungi luogo",catAll:"Tutte le categorie",catCafe:"Caffè",catRestaurant:"Ristoranti",catPub:"Pub",catPizzeria:"Pizzerie",catHotel:"Hotel",catPark:"Parchi",catBeach:"Spiagge",catVet:"Veterinari",catShop:"Negozi per animali",catGrooming:"Toelettatura",catEvents:"Eventi",catSaved:"Salvati",sortNearest:"Più vicini",sortRating:"Più votati",found:"Trovati",places:"luoghi",searching:"Ricerca luoghi…",osm:"Controllo OpenStreetMap…",locationSearching:"Ricerca posizione…",locationFound:"La tua posizione",locationFail:"Posizione non disponibile.",noPlaces:"Nessun luogo trovato.",tryAnother:"Prova un'altra categoria o un raggio maggiore.",savedEmpty:"Nessun luogo salvato.",policyUnknown:"Regole non confermate",policyConfirmed:"Pet-friendly confermato",inside:"Animali ammessi dentro",outside:"Animali ammessi fuori",insideOutside:"Animali ammessi dentro e fuori",petPolicy:"Regole per animali",policyHelp:"Conferma ciò che sai su questo luogo specifico.",confirm:"Conferma per tutti",confirmed:"Grazie. L'informazione è ora condivisa.",route:"Percorso",website:"Sito web",call:"Chiama",loadMore:"Mostra altro",routeTitle:"Scegli navigazione"},pt:{heroTitle:"Encontre lugares onde o seu animal é bem-vindo",heroText:"Cafés, restaurantes, hotéis, praias, parques, veterinários e eventos perto de si.",searchPlaceholder:"Cidade, código postal ou zona",radius:"Raio de pesquisa",addPlace:"Adicionar local",catAll:"Todas as categorias",catCafe:"Cafés",catRestaurant:"Restaurantes",catPub:"Pubs",catPizzeria:"Pizzarias",catHotel:"Hotéis",catPark:"Parques",catBeach:"Praias",catVet:"Veterinários",catShop:"Lojas para animais",catGrooming:"Estética animal",catEvents:"Eventos",catSaved:"Guardados",sortNearest:"Mais próximos",sortRating:"Melhor avaliação",found:"Encontrados",places:"locais",searching:"A procurar locais…",osm:"A verificar OpenStreetMap…",locationSearching:"A procurar localização…",locationFound:"A sua localização",locationFail:"Não foi possível determinar a localização.",noPlaces:"Nenhum local encontrado.",tryAnother:"Tente outra categoria ou um raio maior.",savedEmpty:"Nenhum local guardado.",policyUnknown:"Política não confirmada",policyConfirmed:"Pet-friendly confirmado",inside:"Animais permitidos no interior",outside:"Animais permitidos no exterior",insideOutside:"Animais permitidos dentro e fora",petPolicy:"Política para animais",policyHelp:"Confirme o que sabe sobre este local específico.",confirm:"Confirmar para todos",confirmed:"Obrigado. A informação está agora partilhada.",route:"Rota",website:"Site",call:"Ligar",loadMore:"Mostrar mais",routeTitle:"Escolher navegação"},nl:{heroTitle:"Vind plekken waar je huisdier welkom is",heroText:"Cafés, restaurants, hotels, stranden, parken, dierenartsen en evenementen bij jou in de buurt.",searchPlaceholder:"Stad, postcode of gebied",radius:"Zoekradius",addPlace:"Plaats toevoegen",catAll:"Alle categorieën",catCafe:"Cafés",catRestaurant:"Restaurants",catPub:"Pubs",catPizzeria:"Pizzeria’s",catHotel:"Hotels",catPark:"Parken",catBeach:"Stranden",catVet:"Dierenartsen",catShop:"Dierenwinkels",catGrooming:"Trimsalons",catEvents:"Evenementen",catSaved:"Opgeslagen",sortNearest:"Dichtstbij eerst",sortRating:"Hoogste beoordeling",found:"Gevonden",places:"plaatsen",searching:"Plaatsen zoeken…",osm:"OpenStreetMap controleren…",locationSearching:"Locatie zoeken…",locationFound:"Je locatie",locationFail:"Locatie kon niet worden bepaald.",noPlaces:"Geen plaatsen gevonden.",tryAnother:"Probeer een andere categorie of grotere straal.",savedEmpty:"Nog geen opgeslagen plaatsen.",policyUnknown:"Huisdierenbeleid niet bevestigd",policyConfirmed:"Pet-friendly bevestigd",inside:"Huisdieren binnen welkom",outside:"Huisdieren buiten welkom",insideOutside:"Huisdieren binnen en buiten welkom",petPolicy:"Huisdierenbeleid",policyHelp:"Bevestig wat je weet over deze specifieke locatie.",confirm:"Bevestigen voor iedereen",confirmed:"Bedankt. Deze informatie wordt nu gedeeld.",route:"Route",website:"Website",call:"Bellen",loadMore:"Meer tonen",routeTitle:"Navigatie kiezen"}};Object.assign(TEXT,{pl:{...TEXT.en,heroTitle:"Znajdź miejsca, w których Twój pupil jest mile widziany",searchPlaceholder:"Miasto, kod pocztowy lub okolica",catAll:"Wszystkie kategorie",catCafe:"Kawiarnie",catRestaurant:"Restauracje",catHotel:"Hotele",catPark:"Parki",catBeach:"Plaże",catVet:"Weterynarze",catShop:"Sklepy zoologiczne",catGrooming:"Pielęgnacja",catSaved:"Zapisane",sortNearest:"Najbliższe",inside:"Zwierzęta mile widziane wewnątrz",outside:"Zwierzęta mile widziane na zewnątrz",insideOutside:"Zwierzęta mile widziane wewnątrz i na zewnątrz",policyUnknown:"Zasady dla zwierząt niepotwierdzone"},cs:{...TEXT.en,heroTitle:"Najděte místa, kde je váš mazlíček vítán",searchPlaceholder:"Město, PSČ nebo oblast",catAll:"Všechny kategorie",catCafe:"Kavárny",catRestaurant:"Restaurace",catHotel:"Hotely",catPark:"Parky",catBeach:"Pláže",catVet:"Veterináři",catShop:"Chovatelské potřeby",catGrooming:"Péče o mazl.    íčky",catSaved:"Uložené",sortNearest:"Nejbližší",inside:"Zvířata vítána uvnitř",outside:"Zvířata vítána venku",insideOutside:"Zvířata vítána uvnitř i venku",policyUnknown:"Pravidla nejsou potvrzena"},sk:{...TEXT.en,heroTitle:"Nájdite miesta, kde je váš miláčik vítaný",searchPlaceholder:"Mesto, PSČ alebo oblasť",catAll:"Všetky kategórie",catCafe:"Kaviarne",catRestaurant:"Reštaurácie",catHotel:"Hotely",catPark:"Parky",catBeach:"Pláže",catVet:"Veterinári",catShop:"Chovateľské potreby",catGrooming:"Starostlivosť",  catSaved:"Uložené",sortNearest:"Najbližšie",inside:"Zvieratá vítané vnútri",outside:"Zvieratá vítané vonku",insideOutside:"Zvieratá vítané vnútri aj vonku"},hu:{...TEXT.en,heroTitle:"Találjon helyeket, ahol kedvencét szívesen látják",searchPlaceholder:"Város, irányítószám vagy környék",catAll:"Minden kategória",catCafe:"Kávézók",catRestaurant:"Éttermek",catHotel:"Szállodák",catPark:"Parkok",catBeach:"Strandok",catVet:"Állatorvosok",catShop:"Állatboltok",catSaved:"Mentettek",inside:"Állatok bent engedélyezettek",outside:"Állatok kint engedélyezettek",insideOutside:"Állatok bent és kint engedélyezettek"},ro:{...TEXT.en,heroTitle:"Găsiți locuri unde animalul dvs. este binevenit",searchPlaceholder:"Oraș, cod poștal sau zonă",catAll:"Toate categoriile",catCafe:"Cafenele",catRestaurant:"Restaurante",catHotel:"Hoteluri",catPark:"Parcuri",catBeach:"Plaje",catVet:"Veterinari",catShop:"Magazine pentru animale",catSaved:"Salvate",inside:"Animalele sunt acceptate în interior",outside:"Animalele sunt acceptate afară",insideOutside:"Animalele sunt acceptate în interior și afară"},bg:{...TEXT.en,heroTitle:"Намерете места, където вашият любимец е добре дошъл",searchPlaceholder:"Град, пощенски код или район",catAll:"Всички категории",catCafe:"Кафенета",catRestaurant:"Ресторанти",catHotel:"Хотели",catPark:"Паркове",catBeach:"Плажове",catVet:"Ветеринари",catShop:"Зоомагазини",catSaved:"Запазени",inside:"Домашни любимци са разрешени вътре",outside:"Домашни любимци са разрешени навън",insideOutside:"Домашни любимци са разрешени вътре и навън"},el:{...TEXT.en,heroTitle:"Βρείτε μέρη όπου το κατοικίδιό σας είναι ευπρόσδεκτο",searchPlaceholder:"Πόλη, ταχυδρομικός κώδικας ή περιοχή",catAll:"Όλες οι κατηγορίες",catCafe:"Καφέ",catRestaurant:"Εστιατόρια",catHotel:"Ξενοδοχεία",catPark:"Πάρκα",catBeach:"Παραλίες",catVet:"Κτηνίατροι",catShop:"Καταστήματα κατοικίδιων",catSaved:"Αποθηκευμένα",inside:"Κατοικίδια επιτρέπονται μέσα",outside:"Κατοικίδια επιτρέπονται έξω",insideOutside:"Κατοικίδια επιτρέπονται μέσα και έξω"},sv:{...TEXT.en,heroTitle:"Hitta platser där ditt husdjur är välkommet",searchPlaceholder:"Stad, postnummer eller område",catAll:"Alla kategorier",catCafe:"Caféer",catRestaurant:"Restauranger",catHotel:"Hotell",catPark:"Parker",catBeach:"Stränder",catVet:"Veterinärer",catShop:"Djuraffärer",catSaved:"Sparade",inside:"Husdjur välkomna inne",outside:"Husdjur välkomna ute",insideOutside:"Husdjur välkomna inne och ute"},da:{...TEXT.en,heroTitle:"Find steder hvor dit kæledyr er velkommen",searchPlaceholder:"By, postnummer eller område",catAll:"Alle kategorier",catCafe:"Caféer",catRestaurant:"Restauranter",catHotel:"Hoteller",catPark:"Parker",catBeach:"Strande",catVet:"Dyrlæger",catShop:"Dyrebutikker",catSaved:"Gemte",inside:"Kæledyr er velkomne inde",outside:"Kæledyr er velkomne ude",insideOutside:"Kæledyr er velkomne inde og ude"},no:{...TEXT.en,heroTitle:"Finn steder der kjæledyret ditt er velkommen",searchPlaceholder:"By, postnummer eller område",catAll:"Alle kategorier",catCafe:"Kafeer",catRestaurant:"Restauranter",catHotel:"Hoteller",catPark:"Parker",catBeach:"Strender",catVet:"Veterinærer",catShop:"Dyrebutikker",catSaved:"Lagrede",inside:"Kjæledyr er velkomne inne",outside:"Kjæledyr er velkomne ute",insideOutside:"Kjæledyr er velkomne inne og ute"},fi:{...TEXT.en,heroTitle:"Löydä paikkoja, joissa lemmikkisi on tervetullut",searchPlaceholder:"Kaupunki, postinumero tai alue",catAll:"Kaikki kategoriat",catCafe:"Kahvilat",catRestaurant:"Ravintolat",catHotel:"Hotellit",catPark:"Puistot",catBeach:"Rannat",catVet:"Eläinlääkärit",catShop:"Lemmikkikaupat",catSaved:"Tallennetut",inside:"Lemmikit tervetulleita sisälle",outside:"Lemmikit tervetulleita ulos",insideOutside:"Lemmikit tervetulleita sisälle ja ulos"},tr:{...TEXT.en,heroTitle:"Evcil hayvanınızın hoş karşılandığı yerleri bulun",searchPlaceholder:"Şehir, posta kodu veya bölge",catAll:"Tüm kategoriler",catCafe:"Kafeler",catRestaurant:"Restoranlar",catHotel:"Oteller",catPark:"Parklar",catBeach:"Plajlar",catVet:"Veterinerler",catShop:"Pet shoplar",catSaved:"Kaydedilenler",inside:"Evcil hayvanlar içeride kabul edilir",outside:"Evcil hayvanlar dışarıda kabul edilir",insideOutside:"Evcil hayvanlar içeride ve dışarıda kabul edilir"},ar:{...TEXT.en,heroTitle:"اعثر على أماكن ترحب بحيوانك الأليف",heroText:"مقاهٍ ومطاعم وفنادق وشواطئ وحدائق وأطباء بيطريون وفعاليات بالقرب منك.",searchPlaceholder:"المدينة أو الرمز البريدي أو المنطقة",radius:"نطاق البحث",addPlace:"إضافة مكان",catAll:"كل الفئات",catCafe:"المقاهي",catRestaurant:"المطاعم",catPub:"الحانات",catPizzeria:"البيتزا",catHotel:"الفنادق",catPark:"الحدائق",catBeach:"الشواطئ",catVet:"العيادات البيطرية",catShop:"متاجر الحيوانات",catGrooming:"العناية بالحيوانات",catEvents:"الفعاليات",catSaved:"المحفوظة",sortNearest:"الأقرب أولاً",sortRating:"الأعلى تقييماً",found:"تم العثور على",places:"أماكن",searching:"جارٍ البحث…",osm:"جارٍ التحقق من OpenStreetMap…",locationSearching:"جارٍ تحديد موقعك…",locationFound:"موقعك",locationFail:"تعذر تحديد موقعك.",noPlaces:"لم يتم العثور على أماكن.",tryAnother:"جرّب فئة أخرى أو نطاقاً أكبر.",savedEmpty:"لا توجد أماكن محفوظة.",policyUnknown:"سياسة الحيوانات غير مؤكدة",policyConfirmed:"تم تأكيد ملاءمة المكان للحيوانات",inside:"الحيوانات مرحب بها في الداخل",outside:"الحيوانات مرحب بها في الخارج",insideOutside:"الحيوانات مرحب بها في الداخل والخارج",petPolicy:"سياسة الحيوانات",policyHelp:"أكد ما تعرفه عن هذا المكان تحديداً لمساعدة مستخدمي PETS & DOGUE الآخرين.",confirm:"تأكيد للجميع",confirmed:"شكراً. تم حفظ المعلومات للجميع.",route:"المسار",website:"الموقع",call:"اتصال",loadMore:"عرض المزيد",routeTitle:"اختر تطبيق الملاحة"},hi:{...TEXT.en,heroTitle:"ऐसी जगहें खोजें जहाँ आपका पालतू स्वागत योग्य हो",searchPlaceholder:"शहर, पिन कोड या क्षेत्र",catAll:"सभी श्रेणियाँ",catCafe:"कैफ़े",catRestaurant:"रेस्तराँ",catHotel:"होटल",catPark:"पार्क",catBeach:"समुद्र तट",catVet:"पशु चिकित्सक",catShop:"पालतू दुकानें",catSaved:"सहेजे गए",inside:"पालतू अंदर स्वागत योग्य",outside:"पालतू बाहर स्वागत योग्य",insideOutside:"पालतू अंदर और बाहर स्वागत योग्य"}});let lang="en";let cat="all";let radius=15;let limit=12;let center={lat:50.8225,lng:-0.1372,label:"Brighton"};let places=[];let map=null;let mapLayer=null;let userMarker=null;let fullMap=null;let fullLayer=null;let fullUserMarker=null;let userPosition=null;let routePlace=null;let policyPlace=null;let searchTimer=null;const sharedPolicies=new Map();const photoMemory=new Map();const photoTried=new Set();function read(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value??fallback;}catch{return fallback;}}function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}function detectLang(){let value="";try{value=localStorage.getItem(LANGUAGE_KEY)||"";}catch{}value=String(value).toLowerCase().replace("_","-").split("-")[0];value=aliases[value]||value;return supported.includes(value)?value:"en";}function t(key){return TEXT[lang]?.[key]??TEXT.en[key]??key;}function applyLang(){lang=detectLang();document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.querySelectorAll("[data-t]").forEach(element=>{element.textContent=t(element.dataset.t);});document.querySelectorAll("[data-ph]").forEach(element=>{element.placeholder=t(element.dataset.ph);});document.title=lang==="en"?"Pet-Friendly Places Near You | PETS & DOGUE":`${t("heroTitle")} | PETS & DOGUE`;render();}function esc(value){return String(value??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");}function num(value){const n=Number(value);return Number.isFinite(n)?n:null;}function cleanUrl(value){try{const url=new URL(value);return/^https?:$/.test(url.protocol)?url.href:"";}catch{return"";}}function normCat(value){const text=String(value||"").toLowerCase();if(text.includes("cafe"))return"cafe";if(text.includes("restaurant"))return"restaurant";if(text.includes("pub")||text.includes("bar"))return"pub";if(text.includes("pizza"))return"pizzeria";if(text.includes("hotel")||text.includes("hostel")||text.includes("guest"))return"hotel";if(text.includes("dog_park")||text.includes("park"))return"park";if(text.includes("beach"))return"beach";if(text.includes("veter"))return"veterinary";if(text.includes("pet-shop")||text==="pet"||text.includes("shop"))return"pet-shop";if(text.includes("groom")||text.includes("service"))return"grooming";if(text.includes("event"))return"events";return"other";}function norm(raw,source="geoapify",hint=""){if(!raw)return null;const lat=num(raw.location?.lat??raw.lat??raw.latitude);const lng=num(raw.location?.lng??raw.lng??raw.longitude);if(lat===null||lng===null){return null;}const photos=[];[...(Array.isArray(raw.photos)?raw.photos:[]),raw.photo].filter(Boolean).forEach(item=>{const url=typeof item==="string"?item:item.url;if(url&&!photos.includes(url)){photos.push(url);}});return{id:String(raw.id||raw.providerId||`${source}-${lat}-${lng}`),providerId:String(raw.providerId||raw.placeId||raw.id||""),source:raw.source||source,name:String(raw.name||raw.displayName?.text||raw.displayName||"Place"),category:normCat(hint||raw.category||raw.primaryType||""),address:String(raw.address||raw.formattedAddress||""),location:{lat,lng},rating:num(raw.rating),ratingCount:num(raw.ratingCount??raw.userRatingCount)||0,website:cleanUrl(raw.website||raw.websiteUri),phone:String(raw.phone||raw.nationalPhoneNumber||raw.internationalPhoneNumber||""),googleMapsUrl:cleanUrl(raw.googleMapsUrl||raw.googleMapsUri),photos,photo:photos[0]||"",allowsDogs:typeof raw.allowsDogs==="boolean"?raw.allowsDogs:null,openNow:typeof raw.openNow==="boolean"?raw.openNow:null};}function dist(lat1,lng1,lat2,lng2){const R=6371;const rad=x=>x*Math.PI/180;const dLat=rad(lat2-lat1);const dLng=rad(lng2-lng1);const a=Math.sin(dLat/2)**2+Math.cos(rad(lat1))*Math.cos(rad(lat2))*Math.sin(dLng/2)**2;return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));}function withDist(place){return{...place,distance:dist(center.lat,center.lng,place.location.lat,place.location.lng)};}function localKey(place){return place.providerId?"p:"+place.providerId:`${place.name.toLowerCase().replace(/\W+/g,"")}|${place.location.lat.toFixed(4)}|${place.location.lng.toFixed(4)}`;}function slug(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g,"-").slice(0,190);}function communityKey(place){const name=slug(place.name);const address=slug(place.address);if(name&&address){return("v1|"+name+"|"+address).slice(0,500);}return("v1|"+name+"|"+Number(place.location.lat).toFixed(5)+"|"+Number(place.location.lng).toFixed(5)).slice(0,500);}function merge(groups){const result=new Map();groups.flat().filter(Boolean).forEach(raw=>{const place=withDist(raw);if(place.allowsDogs===false){return;}const identity=localKey(place);const existing=result.get(identity);if(!existing){result.set(identity,place);return;}const photoFirst=photoFor(existing)?existing:place;const other=photoFirst===existing?place:existing;result.set(identity,{...other,...photoFirst,photo:photoFirst.photo||other.photo,photos:photoFirst.photos?.length?photoFirst.photos:other.photos,website:photoFirst.website||other.website,phone:photoFirst.phone||other.phone,allowsDogs:photoFirst.allowsDogs===true||other.allowsDogs===true?true:null});});return[...result.values()].filter(place=>place.distance<=radius+1);}function savedSet(){return new Set(read(SAVED,[]));}function snapshots(){return Object.values(read(SNAPS,{})||{}).map(item=>norm(item,item.source||"saved",item.category)).filter(Boolean).map(withDist);}function toggleSave(place){const saved=savedSet();const snaps=read(SNAPS,{})||{};const identity=localKey(place);if(saved.has(identity)){saved.delete(identity);delete snaps[identity];}else{saved.add(identity);snaps[identity]=place;}write(SAVED,[...saved]);write(SNAPS,snaps);render();}function communityPolicy(place){return sharedPolicies.get(communityKey(place))||null;}function policyInfo(place){const shared=communityPolicy(place);if(shared){if(shared.inside&&shared.outside){return{confirmed:true,value:"inside_outside",text:t("insideOutside")};}if(shared.inside){return{confirmed:true,value:"inside",text:t("inside")};}if(shared.outside){return{confirmed:true,value:"outside",text:t("outside")};}}if(place.allowsDogs===true){return{confirmed:true,value:"confirmed",text:t("policyConfirmed")};}return{confirmed:false,value:"unknown",text:t("policyUnknown")};}function current(){let list;if(cat==="saved"){const all=[...places,...snapshots()];const saved=savedSet();list=all.filter((place,index,array)=>array.findIndex(candidate=>localKey(candidate)===localKey(place))===index).filter(place=>saved.has(localKey(place)));}else{list=places.filter(place=>cat==="all"||place.category===cat);}const mode=document.getElementById("sort")?.value||"distance";list.sort((a,b)=>{const ap=policyInfo(a);const bp=policyInfo(b);if(ap.confirmed!==bp.confirmed){return ap.confirmed?-1:1;}if(mode==="rating"){const difference=(b.rating||0)-(a.rating||0);if(difference){return difference;}}return((a.distance??999999)-(b.distance??999999));});return list;}function catLabel(category){return t({cafe:"catCafe",restaurant:"catRestaurant",pub:"catPub",pizzeria:"catPizzeria",hotel:"catHotel",park:"catPark",beach:"catBeach",veterinary:"catVet","pet-shop":"catShop",grooming:"catGrooming",events:"catEvents"}[category]||"catAll");}function categoryIcon(category){return{cafe:"☕",restaurant:"🍽",pub:"♨",pizzeria:"🍕",hotel:"⌂",park:"🌳",beach:"🌊",veterinary:"✚","pet-shop":"🐾",grooming:"✂",events:"★"}[category]||"🐾";}function sourceLabel(place){if(place.source==="geoapify"){return"Geoapify";}if(place.source==="osm"||place.source==="openstreetmap"){return"OpenStreetMap";}return"PETS & DOGUE";}function photoCache(){return read(PHOTO_CACHE,{})||{};}function photoFor(place){const identity=communityKey(place);return(place.photo||place.photos?.[0]||photoMemory.get(identity)||photoCache()[identity]||"");}async function loadPhoto(place){const identity=communityKey(place);if(photoFor(place)||photoTried.has(identity)){return;}photoTried.add(identity);try{const response=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"photo",name:place.name,address:place.address})});const data=await response.json();if(response.ok&&data.photo){photoMemory.set(identity,data.photo);const cache=photoCache();cache[identity]=data.photo;const entries=Object.entries(cache).slice(-250);write(PHOTO_CACHE,Object.fromEntries(entries));render();}}catch(error){console.warn("Photo fallback:",error);}}function hydratePhotos(list){list.filter(place=>!photoFor(place)).slice(0,8).forEach((place,index)=>{setTimeout(()=>loadPhoto(place),index*250);});}async function loadCommunity(){try{const response=await fetch(COMMUNITY_API,{headers:{Accept:"application/json"}});const data=await response.json();if(!response.ok||data.ok!==true){return;}sharedPolicies.clear();(data.policies||[]).forEach(policy=>{if(policy.placeKey){sharedPolicies.set(policy.placeKey,policy);}});render();}catch(error){console.warn("Community policies:",error);}}async function saveCommunityPolicy(place,inside,outside){const response=await fetch(COMMUNITY_API,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({placeKey:communityKey(place),placeName:place.name,address:place.address,latitude:place.location.lat,longitude:place.location.lng,inside,outside,source:"pets-dogue-community",confirmedBy:"community"})});const data=await response.json().catch(()=>({}));if(!response.ok||data.ok!==true||!data.policy){throw Error(data.error||"Could not save policy.");}sharedPolicies.set(data.policy.placeKey,data.policy);return data.policy;}function mapsPlaceUrl(place){if(place.googleMapsUrl){return place.googleMapsUrl;}const url=new URL("https://www.google.com/maps/search/");url.searchParams.set("api","1");url.searchParams.set("query",[place.name,place.address].filter(Boolean).join(", "));return url.toString();}function bookingUrl(place){const url=new URL("https://www.booking.com/searchresults.html");url.searchParams.set("ss",[place.name,place.address].filter(Boolean).join(", "));return url.toString();}function render(){const box=document.getElementById("cards");if(!box)return;const list=current();const saved=savedSet();document.getElementById("count").textContent=`${t("found")}: ${list.length} ${t("places")}`;if(!list.length){box.innerHTML=`
<div class="empty">
<h2>
${esc(
cat==="saved"
?t("savedEmpty")
:t("noPlaces")
)}
</h2>

<p>
${esc(t("tryAnother"))}
</p>
</div>
`;document.getElementById("more").hidden=true;drawMarkers([]);return;}const visible=list.slice(0,limit);box.innerHTML=visible.map(place=>{const identity=localKey(place);const photo=photoFor(place);const policy=policyInfo(place);const meta=[];if(Number.isFinite(place.distance)){meta.push(`${place.distance.toFixed(place.distance<10?1:0)} km`);}if(place.rating){meta.push(`★ ${Number(place.rating).toFixed(1)}`);}meta.push(sourceLabel(place));return`
<article
class="card"
data-category="${esc(place.category)}"
data-policy="${esc(policy.value)}"
data-open="${esc(identity)}"
>

<div class="card-bg">
<div class="fallback-icon">
${categoryIcon(place.category)}
</div>
</div>

${photo
?`<img class="card-photo"src="${esc(photo)}"alt="${esc(place.name)}"loading="lazy"onerror="this.style.display='none'">`
:""
}

<button
class="heart ${saved.has(identity)?"on":""}"
data-save="${esc(identity)}"
type="button"
aria-label="Save"
>
${saved.has(identity)?"♥":"♡"}
</button>

<div class="card-body">

<div class="card-top">

<span class="badge">
${esc(catLabel(place.category))}
</span>

</div>

<h2>
${esc(place.name)}
</h2>

<p class="address">
${esc(place.address)}
</p>

<div class="pet-row">

<span class="pet ${policy.value==="prohibited"?"prohibited":policy.value==="unknown"?"unknown":policy.value==="outside"?"outside":""}">
${esc(policy.text)}
</span>

${!policy.confirmed&&policy.value!=="prohibited"
?`<button class="policy-plus"data-rules="${esc(identity)}"type="button"aria-label="Confirm pet policy">+</button>`
:""
}

</div>

<div class="meta">
${esc(meta.join(" · "))}
</div>

<div class="actions">

<button
data-rules="${esc(identity)}"
type="button"
>
${esc(t("petPolicy"))}
</button>

<button
data-route="${esc(identity)}"
type="button"
>
${esc(t("route"))}
</button>

<button
data-site="${esc(identity)}"
type="button"
>
${esc(place.website?t("website"):"Google Maps")}
</button>

${place.category==="hotel"
?`<button class="booking"data-book="${esc(identity)}"type="button">Booking</button>`
:""
}

${place.phone
?`<button data-call="${esc(identity)}"type="button">${esc(t("call"))}</button>`
:""
}

</div>

</div>

</article>
`;}).join("");document.getElementById("more").hidden=visible.length>=list.length;bindCards();drawMarkers(list);hydratePhotos(visible);}function findPlace(identity){return[...places,...snapshots()].find(place=>localKey(place)===identity)||null;}function bindCards(){document.querySelectorAll("[data-save]").forEach(button=>{button.onclick=event=>{event.stopPropagation();const place=findPlace(button.dataset.save);if(place){toggleSave(place);}};});document.querySelectorAll("[data-rules]").forEach(button=>{button.onclick=event=>{event.stopPropagation();const place=findPlace(button.dataset.rules);if(place){openPolicy(place);}};});document.querySelectorAll("[data-route]").forEach(button=>{button.onclick=event=>{event.stopPropagation();const place=findPlace(button.dataset.route);if(place){openRoute(place);}};});document.querySelectorAll("[data-site]").forEach(button=>{button.onclick=event=>{event.stopPropagation();const place=findPlace(button.dataset.site);if(!place)return;window.open(place.website||mapsPlaceUrl(place),"_blank","noopener");};});document.querySelectorAll("[data-book]").forEach(button=>{button.onclick=event=>{event.stopPropagation();const place=findPlace(button.dataset.book);if(place){window.open(bookingUrl(place),"_blank","noopener");}};});document.querySelectorAll("[data-call]").forEach(button=>{button.onclick=event=>{event.stopPropagation();const place=findPlace(button.dataset.call);if(place?.phone){location.href="tel:"+place.phone.replace(/[^+0-9]/g,"");}};});document.querySelectorAll("[data-open]").forEach(card=>{card.onclick=event=>{if(event.target.closest("button")){return;}const place=findPlace(card.dataset.open);if(place){openDetail(place);}};});}function setStatus(value){document.getElementById("status").textContent=value||"";}function markerIcon(category){return L.divIcon({className:"",html:`<div class="marker">${categoryIcon(category)}</div>`,iconSize:[34,34],iconAnchor:[17,17]});}function userIcon(){return L.divIcon({className:"",html:'<div class="userdot"></div>',iconSize:[23,23],iconAnchor:[11,11]});}function initMap(){map=L.map("map",{zoomControl:true}).setView([center.lat,center.lng],12);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap"}).addTo(map);mapLayer=L.layerGroup().addTo(map);}function drawMarkers(list){if(!mapLayer)return;mapLayer.clearLayers();list.slice(0,100).forEach(place=>{L.marker([place.location.lat,place.location.lng],{icon:markerIcon(place.category)}).addTo(mapLayer).on("click",()=>openDetail(place));});}function drawUser(){if(!userPosition)return;const point=[userPosition.lat,userPosition.lng];if(map){if(userMarker){userMarker.setLatLng(point);}else{userMarker=L.marker(point,{icon:userIcon(),zIndexOffset:2000,interactive:false}).addTo(map);}}if(fullMap){if(fullUserMarker){fullUserMarker.setLatLng(point);}else{fullUserMarker=L.marker(point,{icon:userIcon(),zIndexOffset:2000,   interactive:false}).addTo(fullMap);}}}async function providerSearch(){if(cat==="saved"){return[];}const response=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({latitude:center.lat,longitude:center.lng,radius:Math.round(radius*1000),category:cat,maxResults:60,language:lang})});const data=await response.json().catch(()=>({}));if(!response.ok||data.ok!==true){throw Error(data.error||"Search error");}return(data.places||[]).map(place=>norm(place,place.source||"geoapify",cat==="all"?"":cat)).filter(Boolean);}function osmQuery(){const around=`(around:${Math.round(radius*1000)},${center.lat},${center.lng})`;const dog='["dog"~"^(yes|leashed|designated|permissive|outside|limited|conditional)$",i]';const q={cafe:[`nwr["amenity"="cafe"]${dog}${around};`],restaurant:[`nwr["amenity"="restaurant"]${dog}${around};`],pub:[`nwr["amenity"="pub"]${dog}${around};`,`nwr["amenity"="bar"]${dog}${around};`],pizzeria:[`nwr["amenity"="restaurant"]["cuisine"~"pizza",i]${dog}${around};`],hotel:[`nwr["tourism"~"^(hotel|guest_house|hostel|motel|apartment|camp_site|caravan_site)$"]${dog}${around};`],park:[`nwr["leisure"="dog_park"]${around};`,`nwr["leisure"="park"]${dog}${around};`],beach:[`nwr["natural"="beach"]${dog}${around};`],veterinary:[`nwr["amenity"="veterinary"]${around};`],"pet-shop":[`nwr["shop"="pet"]${around};`],grooming:[`nwr["shop"="pet_grooming"]${around};`],events:[`nwr["amenity"="events_venue"]${dog}${around};`]};const lines=cat==="all"?Object.values(q).flat():(q[cat]||[]);return lines.length?`[out:json][timeout:16];(${lines.join("")});out center tags;`:"";}function normOsm(element){const tags=element.tags||{};const lat=num(element.lat??element.center?.lat);const lng=num(element.lon??element.center?.lon);if(lat===null||lng===null){return null;}let category=normCat(tags.amenity||tags.tourism||tags.leisure||tags.natural||tags.shop);if(String(tags.cuisine||"").toLowerCase().includes("pizza")){category="pizzeria";}if(tags.amenity==="pub"||tags.amenity==="bar"){category="pub";}if(tags.shop==="pet_grooming"){category="grooming";}const dog=String(tags.dog||tags.dogs||"").toLowerCase();const allowsDogs=["yes","leashed","designated","permissive","outside","limited","conditional"].includes(dog)||tags.leisure==="dog_park"||["veterinary","pet-shop","grooming"].includes(category)?true:dog==="no"?false:null;return norm({providerId:`osm-${element.type}-${element.id}`,name:tags.name||tags.brand||"Pet-friendly place",address:[tags["addr:housenumber"],tags["addr:street"],tags["addr:city"],tags["addr:postcode"]].filter(Boolean).join(" "),category,lat,lng,website:tags.website||tags["contact:website"],phone:tags.phone||tags["contact:phone"],photo:tags.image||tags.wikimedia_commons||"",allowsDogs},"osm",category);}async function osm(){const query=osmQuery();if(!query){return[];}const response=await fetch(OVP,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:new URLSearchParams({data:query})});if(!response.ok){throw Error("OpenStreetMap error");}const data=await response.json();return(data.elements||[]).map(normOsm).filter(Boolean);}function renderEvents(events){const box=document.getElementById("cards");if(!box)return;const list=Array.isArray(events)?events:[];document.getElementById("count").textContent=`${t("found")}: ${list.length} ${t("catEvents")}`;document.getElementById("more").hidden=true;if(!list.length){box.innerHTML=`
<div class="empty"><h2>${esc(t("noPlaces"))}</h2><p>${esc(t("tryAnother"))}</p></div>
`;drawMarkers([]);return;}box.innerHTML=list.map(item=>{const date=new Date(item.event_start);const dateLabel=Number.isNaN(date.getTime())?"":new Intl.DateTimeFormat(lang,{dateStyle:"medium",timeStyle:"short"}).format(date);const location=String(item.location||"");const mapQuery=Number.isFinite(Number(item.latitude))&&Number.isFinite(Number(item.longitude))?`${item.latitude},${item.longitude}`:location;const mapUrl="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(mapQuery);const image=typeof item.image_url==="string"?item.image_url:"";return`
<article class="card event-card"><div class="card-bg"><div class="fallback-icon">★</div></div>
${image?`<img class="card-photo" src="${esc(image)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:""}
<div class="card-body"><div class="card-top"><span class="badge">${esc(t("catEvents"))}</span></div>
<h2>${esc(item.title||"")}</h2><p class="address">${esc(location)}</p>
${dateLabel?`<p class="address event-date-label">${esc(dateLabel)}</p>`:""}
<p class="address event-description">${esc(item.description||"")}</p>
<div class="actions"><a class="event-route" href="${esc(mapUrl)}" target="_blank" rel="noopener">${esc(t("route"))}</a></div>
</div></article>`;}).join("");drawMarkers([]);}async function search(){limit=12;if(cat==="saved"){render();setStatus("");return;}if(cat==="events"){setStatus(t("searching"));try{const data=await requestEvents();renderEvents(data.events);setStatus("");}catch(error){console.error("Events loading failed:",error);renderEvents([]);setStatus(t("error"));}return;}setStatus(t("searching"));let provider=[];try{provider=await providerSearch();}catch(error){console.warn(error);}places=merge([provider]);render();setStatus(t("osm"));let osmPlaces=[];try{osmPlaces=await Promise.race([osm(),new Promise(resolve=>setTimeout(()=>resolve([]),15000))]);}catch(error){console.warn(error);}places=merge([provider,osmPlaces]);render();setStatus("");}async function locationAutocomplete(query){const response=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"autocomplete",query,language:lang,latitude:center.lat,longitude:center.lng})});const data=await response.json().catch(()=>({}));return(data.suggestions||[]);}function showSuggestions(items){const box=document.getElementById("suggestions");if(!items.length){box.hidden=true;return;}box.innerHTML=items.map((item,index)=>`
<button
class="suggestion"
type="button"
data-geo="${index}"
>
<strong>
${esc(
item.name||
item.text||
""
)}
</strong>
<small>
${esc(
item.address||
item.text||
""
)}
</small>
</button>
`).join("");box.hidden=false;box.querySelectorAll("[data-geo]").forEach(button=>{button.onclick=async()=>{const item=items[+button.dataset.geo];const lat=num(item.latitude);const lng=num(item.longitude);if(lat===null||lng===null){return;}center={lat,lng,label:item.address||item.text||item.name||""};document.getElementById("locationInput").value=center.label;box.hidden=true;locationUI();map.setView([center.lat,center.lng],13);await search();};});}function locationUI(){document.getElementById("locationOk").textContent="◆ "+(center.label||t("locationFound"));}function locate(recenter=true){setStatus(t("locationSearching"));if(!navigator.geolocation){setStatus(t("locationFail"));return Promise.resolve(false);}return new Promise(resolve=>{navigator.geolocation.getCurrentPosition(async position=>{userPosition={lat:position.coords.latitude,lng:position.coords.longitude};drawUser();if(recenter){center={...userPosition,label:t("locationFound")};map.setView([center.lat,center.lng],14);locationUI();await search();}setStatus("");resolve(true);},()=>{setStatus(t("locationFail"));resolve(false);},{enableHighAccuracy:true,timeout:12000,maximumAge:10000});});}function openOverlay(id){document.getElementById(id).classList.add("open");document.body.classList.add("lock");}function closeOverlay(id){document.getElementById(id).classList.remove("open");if(!document.querySelector(".overlay.open")){document.body.classList.remove("lock");}}function openPolicy(place){policyPlace=place;document.getElementById("policyName").textContent=place.name;const shared=communityPolicy(place);document.getElementById("policyInside").checked=Boolean(shared?.inside);   document.getElementById("policyOutside").checked=Boolean(shared?.outside);openOverlay("policyOverlay");}function openRoute(place){routePlace=place;openOverlay("routeOverlay");}function openDetail(place){document.getElementById("detailName").textContent=place.name;document.getElementById("detailAddress").textContent=place.address;document.getElementById("detailPolicy").textContent=policyInfo(place).text;const image=document.getElementById("detailPhoto");const photo=photoFor(place);image.src=photo||"";image.style.display=photo?"block":"none";const actions=document.getElementById("detailActions");actions.innerHTML=`
<button class="dark" id="dRoute">
${esc(t("route"))}
</button>

<button id="dPolicy">
${esc(t("petPolicy"))}
</button>

<button id="dSite">
${esc(place.website?t("website"):"Google Maps")}
</button>

${place.phone
?`<button id="dCall">${esc(t("call"))}</button>`
:""
}

`;document.getElementById("dRoute").onclick=()=>openRoute(place);document.getElementById("dPolicy").onclick=()=>openPolicy(place);document.getElementById("dSite").onclick=()=>window.open(place.website||mapsPlaceUrl(place),"_blank","noopener");if(place.phone){document.getElementById("dCall").onclick=()=>{location.href="tel:"+place.phone.replace(/[^+0-9]/g,"");};}openOverlay("detailOverlay");if(!photo){loadPhoto(place).then(()=>{const result=photoFor(place);if(result){image.src=result;image.style.display="block";}});}}function initFull(){if(fullMap){fullMap.remove();fullMap=null;fullUserMarker=null;}fullMap=L.map("fullMap").setView([center.lat,center.lng],13);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap"}).addTo(fullMap);fullLayer=L.layerGroup().addTo(fullMap);current().forEach(place=>{L.marker([place.location.lat,place.location.lng],{icon:markerIcon(place.category)}).addTo(fullLayer).on("click",()=>openDetail(place));});drawUser();setTimeout(()=>fullMap.invalidateSize(),80);}function openEventForm(){const EVENT_FORM_TEXT={en:{title:"Add an event",name:"Event title",description:"Short description",location:"Event location",country:"Country",city:"City",venue:"Venue name or exact address",optional:"optional",date:"Date",time:"Time",year:"Year",month:"Month",day:"Day",hours:"Hours",minutes:"Minutes",and:"and",close:"Close",done:"Done",photo:"Add a photo",camera:"Take a photo",files:"Choose from gallery",preview:"Preview event",edit:"Edit",send:"Add event",cancel:"Cancel",searchPlaceholder:"Search for a country…",countryPlaceholder:"Tap to choose a country",cityPlaceholder:"Type a city name",venuePlaceholder:"Venue, street or postcode",chooseDate:"Choose date",digitalTimeHint:"Enter the time using the number keys (24-hour format).",choosePhoto:"Take a photo or choose an image file.",success:"Your event was sent for review.",error:"Could not submit the event. Please try again.",searching:"Searching…",noResults:"No matches found.",noCity:"We couldn’t find this city.",useCity:"Use the city name you entered",chooseFuture:"Choose a future date and time."},ru:{title:"Добавить событие",name:"Название события",description:"Краткое описание",location:"Место проведения",country:"Страна",city:"Город",venue:"Название места или точный адрес",optional:"необязательно",date:"Дата",time:"Время",year:"Год",month:"Месяц",day:"День",hours:"Часы",minutes:"Минуты",and:"и",close:"Закрыть",done:"Готово",photo:"Добавить фото",camera:"Сделать фото",files:"Выбрать из галереи",preview:"Предварительный просмотр",edit:"Изменить",send:"Добавить событие",cancel:"Отмена",searchPlaceholder:"Поиск страны…",countryPlaceholder:"Нажмите, чтобы выбрать страну",cityPlaceholder:"Начните вводить название города",venuePlaceholder:"Заведение, улица или индекс",chooseDate:"Выберите дату",digitalTimeHint:"Введите время цифрами в формате 24 часа.",choosePhoto:"Сделайте фото или выберите изображение.",success:"Событие отправлено на проверку.",error:"Не удалось отправить событие. Попробуйте ещё раз.",searching:"Ищем варианты…",noResults:"Варианты не найдены.",noCity:"Не удалось найти этот город.",useCity:"Использовать введённое название города",chooseFuture:"Выберите будущие дату и время."},uk:{title:"Додати подію",name:"Назва події",description:"Короткий опис",location:"Місце проведення",country:"Країна",city:"Місто",venue:"Назва місця або точна адреса",optional:"необов’язково",date:"Дата",time:"Час",year:"Рік",month:"Місяць",day:"День",hours:"Години",minutes:"Хвилини",and:"і",close:"Закрити",done:"Готово",photo:"Додати фото",camera:"Зробити фото",files:"Вибрати з галереї",preview:"Попередній перегляд",edit:"Змінити",send:"Додати подію",cancel:"Скасувати",searchPlaceholder:"Пошук країни…",countryPlaceholder:"Натисніть, щоб вибрати країну",cityPlaceholder:"Почніть вводити назву міста",venuePlaceholder:"Заклад, вулиця або індекс",chooseDate:"Виберіть дату",digitalTimeHint:"Введіть час цифрами у 24-годинному форматі.",choosePhoto:"Зробіть фото або виберіть зображення.",success:"Подію надіслано на перевірку.",error:"Не вдалося надіслати подію. Спробуйте ще раз.",searching:"Шукаємо варіанти…",noResults:"Варіантів не знайдено.",noCity:"Не вдалося знайти це місто.",useCity:"Використати введену назву міста",chooseFuture:"Виберіть майбутні дату й час."},fr:{title:"Ajouter un événement",name:"Nom de l’événement",description:"Brève description",location:"Lieu de l’événement",country:"Pays",city:"Ville",venue:"Nom du lieu ou adresse exacte",optional:"facultatif",date:"Date",time:"Heure",year:"Année",month:"Mois",day:"Jour",hours:"Heures",minutes:"Minutes",and:"et",close:"Fermer",done:"Terminé",photo:"Ajouter une photo",camera:"Prendre une photo",files:"Choisir dans la galerie",preview:"Aperçu",edit:"Modifier",send:"Ajouter l’événement",cancel:"Annuler",searchPlaceholder:"Rechercher un pays…",countryPlaceholder:"Touchez pour choisir un pays",cityPlaceholder:"Saisissez une ville",venuePlaceholder:"Lieu, rue ou code postal",chooseDate:"Choisir une date",digitalTimeHint:"Saisissez l’heure au format 24 heures.",choosePhoto:"Prenez une photo ou choisissez une image.",success:"Votre événement a été envoyé pour vérification.",error:"Impossible d’envoyer l’événement. Réessayez.",searching:"Recherche…",noResults:"Aucun résultat.",noCity:"Ville introuvable.",useCity:"Utiliser le nom de ville saisi",chooseFuture:"Choisissez une date et une heure futures."},de:{title:"Veranstaltung hinzufügen",name:"Veranstaltungstitel",description:"Kurzbeschreibung",location:"Veranstaltungsort",country:"Land",city:"Stadt",venue:"Name des Ortes oder genaue Adresse",optional:"optional",date:"Datum",time:"Uhrzeit",year:"Jahr",month:"Monat",day:"Tag",hours:"Stunden",minutes:"Minuten",and:"und",close:"Schließen",done:"Fertig",photo:"Foto hinzufügen",camera:"Foto aufnehmen",files:"Aus Galerie auswählen",preview:"Vorschau",edit:"Bearbeiten",send:"Veranstaltung hinzufügen",cancel:"Abbrechen",searchPlaceholder:"Land suchen…",countryPlaceholder:"Tippen, um ein Land auszuwählen",cityPlaceholder:"Stadtnamen eingeben",venuePlaceholder:"Ort, Straße oder Postleitzahl",chooseDate:"Datum auswählen",digitalTimeHint:"Uhrzeit im 24-Stunden-Format eingeben.",choosePhoto:"Foto aufnehmen oder Bild auswählen.",success:"Veranstaltung zur Prüfung eingereicht.",error:"Senden fehlgeschlagen. Bitte erneut versuchen.",searching:"Suche…",noResults:"Keine Treffer.",noCity:"Stadt nicht gefunden.",useCity:"Eingegebenen Stadtnamen verwenden",chooseFuture:"Bitte ein zukünftiges Datum und eine Uhrzeit wählen."},es:{title:"Añadir evento",name:"Nombre del evento",description:"Descripción breve",location:"Lugar del evento",country:"País",city:"Ciudad",venue:"Nombre del lugar o dirección exacta",optional:"opcional",date:"Fecha",time:"Hora",year:"Año",month:"Mes",day:"Día",hours:"Horas",minutes:"Minutos",and:"y",close:"Cerrar",done:"Listo",photo:"Añadir foto",camera:"Hacer foto",files:"Elegir de la galería",preview:"Vista previa",edit:"Editar",send:"Añadir evento",cancel:"Cancelar",searchPlaceholder:"Buscar país…",countryPlaceholder:"Pulsa para elegir un país",cityPlaceholder:"Escribe el nombre de la ciudad",venuePlaceholder:"Lugar, calle o código postal",chooseDate:"Elegir fecha",digitalTimeHint:"Introduce la hora en formato de 24 horas.",choosePhoto:"Haz una foto o elige una imagen.",success:"Evento enviado para revisión.",error:"No se pudo enviar. Inténtalo de nuevo.",searching:"Buscando…",noResults:"No se encontraron resultados.",noCity:"No se encontró la ciudad.",useCity:"Usar el nombre de ciudad escrito",chooseFuture:"Elige una fecha y hora futuras."},it:{title:"Aggiungi evento",name:"Nome dell’evento",description:"Breve descrizione",location:"Luogo dell’evento",country:"Paese",city:"Città",venue:"Nome del luogo o indirizzo esatto",optional:"facoltativo",date:"Data",time:"Ora",year:"Anno",month:"Mese",day:"Giorno",hours:"Ore",minutes:"Minuti",and:"e",close:"Chiudi",done:"Fatto",photo:"Aggiungi foto",camera:"Scatta una foto",files:"Scegli dalla galleria",preview:"Anteprima",edit:"Modifica",send:"Aggiungi evento",cancel:"Annulla",searchPlaceholder:"Cerca un paese…",countryPlaceholder:"Tocca per scegliere il paese",cityPlaceholder:"Scrivi il nome della città",venuePlaceholder:"Luogo, via o codice postale",chooseDate:"Scegli la data",digitalTimeHint:"Inserisci l’ora nel formato 24 ore.",choosePhoto:"Scatta una foto o scegli un’immagine.",success:"Evento inviato per la revisione.",error:"Invio non riuscito. Riprova.",searching:"Ricerca…",noResults:"Nessun risultato.",noCity:"Città non trovata.",useCity:"Usa il nome della città inserito",chooseFuture:"Scegli una data e un’ora future."},pt:{title:"Adicionar evento",name:"Nome do evento",description:"Descrição curta",location:"Local do evento",country:"País",city:"Cidade",venue:"Nome do local ou morada exata",optional:"opcional",date:"Data",time:"Hora",year:"Ano",month:"Mês",day:"Dia",hours:"Horas",minutes:"Minutos",and:"e",close:"Fechar",done:"Concluído",photo:"Adicionar foto",camera:"Tirar foto",files:"Escolher da galeria",preview:"Pré-visualização",edit:"Editar",send:"Adicionar evento",cancel:"Cancelar",searchPlaceholder:"Pesquisar país…",countryPlaceholder:"Toque para escolher o país",cityPlaceholder:"Escreva o nome da cidade",venuePlaceholder:"Local, rua ou código postal",chooseDate:"Escolher data",digitalTimeHint:"Introduza a hora no formato de 24 horas.",choosePhoto:"Tire uma foto ou escolha uma imagem.",success:"Evento enviado para revisão.",error:"Não foi possível enviar. Tente novamente.",searching:"A pesquisar…",noResults:"Sem resultados.",noCity:"Cidade não encontrada.",useCity:"Usar o nome de cidade introduzido",chooseFuture:"Escolha uma data e hora futuras."},nl:{title:"Evenement toevoegen",name:"Naam van evenement",description:"Korte beschrijving",location:"Locatie van evenement",country:"Land",city:"Stad",venue:"Naam van locatie of exact adres",optional:"optioneel",date:"Datum",time:"Tijd",year:"Jaar",month:"Maand",day:"Dag",hours:"Uren",minutes:"Minuten",and:"en",close:"Sluiten",done:"Klaar",photo:"Foto toevoegen",camera:"Foto maken",files:"Kiezen uit galerij",preview:"Voorbeeld",edit:"Bewerken",send:"Evenement toevoegen",cancel:"Annuleren",searchPlaceholder:"Land zoeken…",countryPlaceholder:"Tik om een land te kiezen",cityPlaceholder:"Typ een stadsnaam",venuePlaceholder:"Locatie, straat of postcode",chooseDate:"Kies datum",digitalTimeHint:"Voer de tijd in 24-uursnotatie in.",choosePhoto:"Maak een foto of kies een afbeelding.",success:"Evenement verzonden voor controle.",error:"Verzenden mislukt. Probeer opnieuw.",searching:"Zoeken…",noResults:"Geen resultaten.",noCity:"Stad niet gevonden.",useCity:"Ingevoerde stadsnaam gebruiken",chooseFuture:"Kies een datum en tijd in de toekomst."},pl:{title:"Dodaj wydarzenie",name:"Nazwa wydarzenia",description:"Krótki opis",location:"Miejsce wydarzenia",country:"Kraj",city:"Miasto",venue:"Nazwa miejsca lub dokładny adres",optional:"opcjonalnie",date:"Data",time:"Godzina",year:"Rok",month:"Miesiąc",day:"Dzień",hours:"Godziny",minutes:"Minuty",and:"i",close:"Zamknij",done:"Gotowe",photo:"Dodaj zdjęcie",camera:"Zrób zdjęcie",files:"Wybierz z galerii",preview:"Podgląd",edit:"Edytuj",send:"Dodaj wydarzenie",cancel:"Anuluj",searchPlaceholder:"Szukaj kraju…",countryPlaceholder:"Dotknij, aby wybrać kraj",cityPlaceholder:"Wpisz nazwę miasta",venuePlaceholder:"Miejsce, ulica lub kod pocztowy",chooseDate:"Wybierz datę",digitalTimeHint:"Wpisz godzinę w formacie 24-godzinnym.",choosePhoto:"Zrób zdjęcie lub wybierz obraz.",success:"Wydarzenie wysłano do sprawdzenia.",error:"Nie udało się wysłać. Spróbuj ponownie.",searching:"Wyszukiwanie…",noResults:"Brak wyników.",noCity:"Nie znaleziono miasta.",useCity:"Użyj wpisanej nazwy miasta",chooseFuture:"Wybierz przyszłą datę i godzinę."},cs:{title:"Přidat událost",name:"Název události",description:"Krátký popis",location:"Místo konání",country:"Země",city:"Město",venue:"Název místa nebo přesná adresa",optional:"volitelné",date:"Datum",time:"Čas",year:"Rok",month:"Měsíc",day:"Den",hours:"Hodiny",minutes:"Minuty",and:"a",close:"Zavřít",done:"Hotovo",photo:"Přidat fotku",camera:"Vyfotit",files:"Vybrat z galerie",preview:"Náhled",edit:"Upravit",send:"Přidat událost",cancel:"Zrušit",searchPlaceholder:"Hledat zemi…",countryPlaceholder:"Klepnutím vyberte zemi",cityPlaceholder:"Zadejte název města",venuePlaceholder:"Místo, ulice nebo PSČ",chooseDate:"Vybrat datum",digitalTimeHint:"Zadejte čas ve 24hodinovém formátu.",choosePhoto:"Vyfoťte nebo vyberte obrázek.",success:"Událost byla odeslána ke kontrole.",error:"Odeslání se nezdařilo. Zkuste to znovu.",   searching:"Hledání…",noResults:"Žádné výsledky.",noCity:"Město nenalezeno.",useCity:"Použít zadaný název města",chooseFuture:"Vyberte budoucí datum a čas."},sk:{title:"Pridať udalosť",name:"Názov udalosti",description:"Krátky opis",location:"Miesto konania",country:"Krajina",city:"Mesto",venue:"Názov miesta alebo presná adresa",optional:"nepovinné",date:"Dátum",time   :"Čas",year:"Rok",month:"Mesiac",day:"Deň",hours:"Hodiny",minutes:"Minúty",and:"a",close:"Zavrieť",done:"Hotovo",photo:"Pridať fotografiu",camera:"Odfotiť",files:"Vybrať z galérie",preview:"Náhľad",edit:"Upraviť",send:"Pridať udalosť",cancel:"Zrušiť",searchPlaceholder:"Hľadať krajinu…",countryPlaceholder:"Ťuknite na výber krajiny",cityPlaceholder:"Zadajte názov mesta",venuePlaceholder:"Miesto, ulica alebo PSČ",chooseDate:"Vybrať dátum",digitalTimeHint:"Zadajte čas v 24-hodinovom formáte.",choosePhoto:"Odfoťte alebo vyberte obrázok.",success:"Udalosť bola odoslaná na kontrolu.",error:"Odoslanie zlyhalo. Skúste znova.",searching:"Hľadanie…",noResults:"Žiadne výsledky.",noCity:"Mesto sa nenašlo.",useCity:"Použiť zadaný názov mesta",chooseFuture:"Vyberte budúci dátum a čas."},hu:{title:"Esemény hozzáadása",name:"Esemény neve",description:"Rövid leírás",location:"Esemény helyszíne",country:"Ország",city:"Város",venue:"Hely neve vagy pontos cím",optional:"nem kötelező",date:"Dátum",time:"Idő",year:"Év",month:"Hónap",day:"Nap",hours:"Óra",minutes:"Perc",and:"és",close:"Bezárás",done:"Kész",photo:"Fotó hozzáadása",camera:"Fénykép készítése",files:"Választás a galériából",preview:"Előnézet",edit:"Szerkesztés",send:"Esemény hozzáadása",cancel:"Mégse",searchPlaceholder:"Ország keresése…",countryPlaceholder:"Koppintson az ország kiválasztásához",cityPlaceholder:"Írja be a város nevét",venuePlaceholder:"Hely, utca vagy irányítószám",chooseDate:"Dátum kiválasztása",digitalTimeHint:"Adja meg az időt 24 órás formátumban.",choosePhoto:"Készítsen vagy válasszon képet.",success:"Esemény elküldve ellenőrzésre.",error:"Nem sikerült elküldeni. Próbálja újra.",searching:"Keresés…",noResults:"Nincs találat.",noCity:"A város nem található.",useCity:"A megadott városnév használata",chooseFuture:"Válasszon jövőbeli dátumot és időt."},ro:{title:"Adaugă un eveniment",name:"Numele evenimentului",description:"Descriere scurtă",location:"Locul evenimentului",country:"Țară",city:"Oraș",venue:"Numele locului sau adresa exactă",optional:"opțional",date:"Data",time:"Ora",year:"An",month:"Lună",day:"Zi",hours:"Ore",minutes:"Minute",and:"și",close:"Închide",done:"Gata",photo:"Adaugă o fotografie",camera:"Fă o fotografie",files:"Alege din galerie",preview:"Previzualizare",edit:"Editează",send:"Adaugă evenimentul",cancel:"Anulează",searchPlaceholder:"Caută o țară…",countryPlaceholder:"Atinge pentru a alege țara",cityPlaceholder:"Introdu numele orașului",venuePlaceholder:"Loc, stradă sau cod poștal",chooseDate:"Alege data",digitalTimeHint:"Introdu ora în format de 24 de ore.",choosePhoto:"Fă o fotografie sau alege o imagine.",success:"Eveniment trimis pentru verificare.",error:"Trimiterea a eșuat. Încearcă din nou.",searching:"Se caută…",noResults:"Nu s-au găsit rezultate.",noCity:"Orașul nu a fost găsit.",useCity:"Folosește numele introdus al orașului",chooseFuture:"Alege o dată și o oră viitoare."},bg:{title:"Добавяне на събитие",name:"Име на събитието",description:"Кратко описание",location:"Място на събитието",country:"Държава",city:"Град",venue:"Име на мястото или точен адрес",optional:"по избор",date:"Дата",time:"Час",year:"Година",month:"Месец",day:"Ден",hours:"Часове",minutes:"Минути",and:"и",close:"Затвори",done:"Готово",photo:"Добави снимка",camera:"Направи снимка",files:"Избери от галерията",preview:"Преглед",edit:"Редактирай",send:"Добави събитие",cancel:"Отказ",searchPlaceholder:"Търсене на държава…",countryPlaceholder:"Докоснете, за да изберете държава",cityPlaceholder:"Въведете име на град",venuePlaceholder:"Място, улица или пощенски код",chooseDate:"Избери дата",digitalTimeHint:"Въведете часа в 24-часов формат.",choosePhoto:"Направете снимка или изберете изображение.",success:"Събитието е изпратено за проверка.",error:"Неуспешно изпращане. Опитайте отново.",searching:"Търсене…",noResults:"Няма резултати.",noCity:"Градът не е намерен.",useCity:"Използвай въведеното име на града",chooseFuture:"Изберете бъдещи дата и час."},el:{title:"Προσθήκη εκδήλωσης",name:"Όνομα εκδήλωσης",description:"Σύντομη περιγραφή",location:"Τοποθεσία εκδήλωσης",country:"Χώρα",city:"Πόλη",venue:"Όνομα χώρου ή ακριβής διεύθυνση",optional:"προαιρετικό",date:"Ημερομηνία",time:"Ώρα",year:"Έτος",month:"Μήνας",day:"Ημέρα",hours:"Ώρες",minutes:"Λεπτά",and:"και",close:"Κλείσιμο",done:"Έτοιμο",photo:"Προσθήκη φωτογραφίας",camera:"Λήψη φωτογραφίας",files:"Επιλογή από τη συλλογή",preview:"Προεπισκόπηση",edit:"Επεξεργασία",send:"Προσθήκη εκδήλωσης",cancel:"Ακύρωση",searchPlaceholder:"Αναζήτηση χώρας…",countryPlaceholder:"Πατήστε για επιλογή χώρας",cityPlaceholder:"Πληκτρολογήστε πόλη",venuePlaceholder:"Χώρος, οδός ή ταχυδρομικός κώδικας",chooseDate:"Επιλογή ημερομηνίας",digitalTimeHint:"Εισαγάγετε ώρα σε μορφή 24 ωρών.",choosePhoto:"Τραβήξτε φωτογραφία ή επιλέξτε εικόνα.",success:"Η εκδήλωση στάλθηκε για έλεγχο.",error:"Η αποστολή απέτυχε. Δοκιμάστε ξανά.",searching:"Αναζήτηση…",noResults:"Δεν βρέθηκαν αποτελέσματα.",noCity:"Δεν βρέθηκε η πόλη.",useCity:"Χρήση του ονόματος πόλης που πληκτρολογήσατε",chooseFuture:"Επιλέξτε μελλοντική ημερομηνία και ώρα."},sv:{title:"Lägg till evenemang",name:"Evenemangets namn",description:"Kort beskrivning",location:"Plats för evenemanget",country:"Land",city:"Stad",venue:"Platsnamn eller exakt adress",optional:"valfritt",date:"Datum",time:"Tid",year:"År",month:"Månad",day:"Dag",hours:"Timmar",minutes:"Minuter",and:"och",close:"Stäng",done:"Klart",photo:"Lägg till foto",camera:"Ta ett foto",files:"Välj från galleri",preview:"Förhandsgranska",edit:"Redigera",send:"Lägg till evenemang",cancel:"Avbryt",searchPlaceholder:"Sök land…",countryPlaceholder:"Tryck för att välja land",cityPlaceholder:"Skriv stadens namn",venuePlaceholder:"Plats, gata eller postnummer",chooseDate:"Välj datum",digitalTimeHint:"Ange tiden i 24-timmarsformat.",choosePhoto:"Ta ett foto eller välj en bild.",success:"Evenemanget har skickats för granskning.",error:"Kunde inte skicka. Försök igen.",searching:"Söker…",noResults:"Inga resultat.",noCity:"Staden hittades inte.",useCity:"Använd det angivna stadsnamnet",chooseFuture:"Välj ett framtida datum och en tid."},da:{title:"Tilføj begivenhed",name:"Begivenhedens navn",description:"Kort beskrivelse",location:"Sted for begivenheden",country:"Land",city:"By",venue:"Stedets navn eller præcise adresse",optional:"valgfrit",date:"Dato",time:"Tid",year:"År",month:"Måned",day:"Dag",hours:"Timer",minutes:"Minutter",and:"og",close:"Luk",done:"Færdig",photo:"Tilføj foto",camera:"Tag et foto",files:"Vælg fra galleri",preview:"Forhåndsvisning",edit:"Rediger",send:"Tilføj begivenhed",cancel:"Annuller",searchPlaceholder:"Søg efter land…",countryPlaceholder:"Tryk for at vælge land",cityPlaceholder:"Skriv byens navn",venuePlaceholder:"Sted, vej eller postnummer",chooseDate:"Vælg dato",digitalTimeHint:"Indtast tiden i 24-timersformat.",choosePhoto:"Tag et foto eller vælg et billede.",success:"Begivenheden er sendt til gennemgang.",error:"Kunne ikke sende. Prøv igen.",searching:"Søger…",noResults:"Ingen resultater.",noCity:"Byen blev ikke fundet.",useCity:"Brug det indtastede bynavn",chooseFuture:"Vælg en fremtidig dato og tid."},no:{title:"Legg til arrangement",name:"Navn på arrangement",description:"Kort beskrivelse",location:"Sted for arrangementet",country:"Land",city:"By",venue:"Stedets navn eller nøyaktige adresse",optional:"valgfritt",date:"Dato",time:"Tid",year:"År",month:"Måned",day:"Dag",hours:"Timer",minutes:"Minutter",and:"og",close:"Lukk",done:"Ferdig",photo:"Legg til bilde",camera:"Ta bilde",files:"Velg fra galleri",preview:"Forhåndsvisning",edit:"Rediger",send:"Legg til arrangement",cancel:"Avbryt",searchPlaceholder:"Søk etter land…",countryPlaceholder:"Trykk for å velge land",cityPlaceholder:"Skriv inn bynavn",venuePlaceholder:"Sted, gate eller postnummer",chooseDate:"Velg dato",digitalTimeHint:"Skriv inn tiden i 24-timersformat.",choosePhoto:"Ta et bilde eller velg et bilde.",success:"Arrangementet er sendt til gjennomgang.",error:"Kunne ikke sende. Prøv igjen.",searching:"Søker…",noResults:"Ingen treff.",noCity:"Fant ikke byen.",useCity:"Bruk det angitte bynavnet",chooseFuture:"Velg en fremtidig dato og tid."},fi:{title:"Lisää tapahtuma",name:"Tapahtuman nimi",description:"Lyhyt kuvaus",location:"Tapahtumapaikka",country:"Maa",city:"Kaupunki",venue:"Paikan nimi tai tarkka osoite",optional:"valinnainen",date:"Päivä",time:"Aika",year:"Vuosi",month:"Kuukausi",day:"Päivä",hours:"Tunnit",minutes:"Minuutit",and:"ja",close:"Sulje",done:"Valmis",photo:"Lisää kuva",camera:"Ota kuva",files:"Valitse galleriasta",preview:"Esikatselu",edit:"Muokkaa",send:"Lisää tapahtuma",cancel:"Peruuta",searchPlaceholder:"Hae maata…",countryPlaceholder:"Valitse maa napauttamalla",cityPlaceholder:"Kirjoita kaupungin nimi",venuePlaceholder:"Paikka, katu tai postinumero",chooseDate:"Valitse päivä",digitalTimeHint:"Anna aika 24 tunnin muodossa.",choosePhoto:"Ota kuva tai valitse kuvatiedosto.",success:"Tapahtuma lähetettiin tarkistettavaksi.",error:"Lähetys epäonnistui. Yritä uudelleen.",searching:"Haetaan…",noResults:"Ei tuloksia.",noCity:"Kaupunkia ei löytynyt.",useCity:"Käytä kirjoitettua kaupungin nimeä",chooseFuture:"Valitse tuleva päivämäärä ja aika."},tr:{title:"Etkinlik ekle",name:"Etkinlik adı",description:"Kısa açıklama",location:"Etkinlik yeri",country:"Ülke",city:"Şehir",venue:"Yer adı veya tam adres",optional:"isteğe bağlı",date:"Tarih",time:"Saat",year:"Yıl",month:"Ay",day:"Gün",hours:"Saat",minutes:"Dakika",and:"ve",close:"Kapat",done:"Tamam",photo:"Fotoğraf ekle",camera:"Fotoğraf çek",files:"Galeriden seç",preview:"Önizleme",edit:"Düzenle",send:"Etkinlik ekle",cancel:"İptal",searchPlaceholder:"Ülke ara…",countryPlaceholder:"Ülke seçmek için dokunun",cityPlaceholder:"Şehir adını yazın",venuePlaceholder:"Yer, sokak veya posta kodu",chooseDate:"Tarih seçin",digitalTimeHint:"Saati 24 saat biçiminde girin.",choosePhoto:"Fotoğraf çekin veya bir görsel seçin.",success:"Etkinlik incelemeye gönderildi.",error:"Gönderilemedi. Lütfen tekrar deneyin.",searching:"Aranıyor…",noResults:"Sonuç bulunamadı.",noCity:"Şehir bulunamadı.",useCity:"Yazdığınız şehir adını kullan",chooseFuture:"Gelecek bir tarih ve saat seçin."},ar:{title:"إضافة فعالية",name:"اسم الفعالية",description:"وصف مختصر",location:"مكان الفعالية",country:"الدولة",city:"المدينة",venue:"اسم المكان أو العنوان الدقيق",optional:"اختياري",date:"التاريخ",time:"الوقت",year:"السنة",month:"الشهر",day:"اليوم",hours:"الساعات",minutes:"الدقائق",and:"و",close:"إغلاق",done:"تم",photo:"إضافة صورة",camera:"التقاط صورة",files:"اختيار من المعرض",preview:"معاينة",edit:"تعديل",send:"إضافة الفعالية",cancel:"إلغاء",searchPlaceholder:"ابحث عن دولة…",countryPlaceholder:"اضغط لاختيار الدولة",cityPlaceholder:"اكتب اسم المدينة",venuePlaceholder:"المكان أو الشارع أو الرمز البريدي",chooseDate:"اختر التاريخ",digitalTimeHint:"أدخل الوقت بنظام 24 ساعة.",choosePhoto:"التقط صورة أو اختر صورة.",success:"تم إرسال الفعالية للمراجعة.",error:"تعذر الإرسال. حاول مرة أخرى.",searching:"جارٍ البحث…",noResults:"لا توجد نتائج.",noCity:"لم يتم العثور على المدينة.",useCity:"استخدم اسم المدينة الذي أدخلته",chooseFuture:"اختر تاريخاً ووقتاً في المستقبل."},hi:{title:"कार्यक्रम जोड़ें",name:"कार्यक्रम का नाम",description:"संक्षिप्त विवरण",location:"कार्यक्रम का स्थान",country:"देश",city:"शहर",venue:"स्थान का नाम या पूरा पता",optional:"वैकल्पिक",date:"तारीख",time:"समय",year:"वर्ष",month:"महीना",day:"दिन",hours:"घंटे",minutes:"मिनट",and:"और",close:"बंद करें",done:"हो गया",photo:"फ़ोटो जोड़ें",camera:"फ़ोटो लें",files:"गैलरी से चुनें",preview:"पूर्वावलोकन",edit:"बदलें",send:"कार्यक्रम जोड़ें",cancel:"रद्द करें",searchPlaceholder:"देश खोजें…",countryPlaceholder:"देश चुनने के लिए टैप करें",cityPlaceholder:"शहर का नाम लिखें",venuePlaceholder:"स्थान, सड़क या पोस्टकोड",chooseDate:"तारीख चुनें",digitalTimeHint:"समय 24-घंटे के प्रारूप में लिखें।",choosePhoto:"फ़ोटो लें या छवि चुनें।",success:"कार्यक्रम समीक्षा के लिए भेजा गया।",error:"भेजा नहीं जा सका। फिर से कोशिश करें।",searching:"खोज जारी है…",noResults:"कोई परिणाम नहीं मिला।",noCity:"शहर नहीं मिला।",useCity:"लिखा हुआ शहर का नाम इस्तेमाल करें",chooseFuture:"भविष्य की तारीख और समय चुनें।"}};const copy={...EVENT_FORM_TEXT.en,...(EVENT_FORM_TEXT[lang]||{})};const language=supported.includes(lang)?lang:"en";document.body.insertAdjacentHTML("beforeend",`
<div id="eventFormOverlay" class="overlay open" style="z-index:18000">
<div class="modal event-modal" role="dialog" aria-modal="true" aria-labelledby="eventFormTitle">
<div class="modal-head">
<h2 id="eventFormTitle">${esc(copy.title)}</h2>
<button id="eventFormClose" class="close" type="button" aria-label="${esc(copy.close)}">×</button>
</div>

<div id="eventEntryStep">
<form id="eventForm">
<div class="field">
<label for="eventTitle">${esc(copy.name)}</label>
<input id="eventTitle" name="title" maxlength="120" required>
</div>

<div class="field">
<label for="eventDescription">${esc(copy.description)}</label>
<textarea id="eventDescription" name="description" maxlength="2500" required
style="width:100%;min-height:100px;padding:12px;border:1px solid var(--line);border-radius:13px;background:#fff"></textarea>
</div>

<h3 class="event-form-section-title">${esc(copy.location)}</h3>

<div class="field" style="position:relative">
<label for="eventCountry">${esc(copy.country)}</label>
<input id="eventCountry" type="text" autocomplete="off" readonly required
aria-haspopup="dialog" aria-controls="eventCountryPicker"
placeholder="${esc(copy.countryPlaceholder)}">
</div>

<div class="field" style="position:relative">
<label for="eventCity">${esc(copy.city)}</label>
<input id="eventCity" type="text" autocomplete="off" required disabled
placeholder="${esc(copy.cityPlaceholder)}">
<div id="eventCityResults" class="event-city-results" hidden
style="position:absolute;z-index:30;top:72px;left:0;right:0"></div>
</div>

<div class="field" style="position:relative">
<label for="eventLocation">${esc(copy.venue)} · ${esc(copy.optional)}</label>
<input id="eventLocation" name="location" maxlength="180" autocomplete="off" disabled
placeholder="${esc(copy.venuePlaceholder)}">
<div id="eventLocationResults" class="event-location-results" hidden
style="position:absolute;z-index:30;top:72px;left:0;right:0"></div>
</div>
<div class="field" id="eventDateDisplayWrap">
<label>${esc(copy.date)} ${esc(copy.and)} ${esc(copy.time)}</label>
<div class="event-date-inputs">
<div class="event-date-display-wrap">
<label class="event-sub-label" for="eventDateDisplay">${esc(copy.date)}</label>
<input id="eventDateDisplay" type="text" readonly placeholder="${esc(copy.chooseDate)}" aria-haspopup="dialog" aria-controls="eventDatePicker">
<span class="event-ready-mark" aria-hidden="true">✓</span>
</div>
<div class="event-date-display-wrap">
<label class="event-sub-label" for="eventTimeDisplay">${esc(copy.time)}</label>
<input id="eventTimeDisplay" type="text" readonly placeholder="14:30" aria-haspopup="dialog" aria-controls="eventDatePicker">
<span class="event-ready-mark" aria-hidden="true">✓</span>
</div>
</div>
<input id="eventDate" name="event_start" type="hidden">
</div>
<div id="eventDatePicker" hidden>
<section class="event-date-dialog" role="dialog" aria-modal="true" aria-labelledby="eventDateHeading">
<div class="event-date-top">
<h3 class="event-date-heading" id="eventDateHeading">${esc(copy.date)} ${esc(copy.and)} ${esc(copy.time)}</h3>
<div class="event-date-actions">
<button id="eventDateClose" class="date-cancel" type="button" aria-label="${esc(copy.close)}">×</button>
<button id="eventDateConfirm" class="date-confirm" type="button" aria-label="${esc(copy.done)}">✓</button>
</div>
</div>
<div class="event-date-grid">
<div class="event-date-part"><label for="eventYear">${esc(copy.year)}</label><select id="eventYear" aria-label="${esc(copy.year)}"></select></div>
<div class="event-date-part"><label for="eventMonth">${esc(copy.month)}</label><select id="eventMonth" aria-label="${esc(copy.month)}"></select></div>
<div class="event-date-part"><label for="eventDay">${esc(copy.day)}</label><select id="eventDay" aria-label="${esc(copy.day)}"></select></div>
</div>
<div class="event-time-block">
<span class="event-time-title">${esc(copy.time)} · 24 h</span>
<div class="event-time-wheels">
<div><label class="event-time-title" for="eventHourInput">${esc(copy.hours)}</label><input id="eventHourInput" class="event-time-digit" type="text" inputmode="numeric" autocomplete="off" maxlength="2" placeholder="14" aria-label="${esc(copy.hours)}"></div>
<span class="event-time-colon" aria-hidden="true">:</span>
<div><label class="event-time-title" for="eventMinuteInput">${esc(copy.minutes)}</label><input id="eventMinuteInput" class="event-time-digit" type="text" inputmode="numeric" autocomplete="off" maxlength="2" placeholder="30" aria-label="${esc(copy.minutes)}"></div>
</div>
<p class="event-time-hint">${esc(copy.digitalTimeHint)}</p>
<p id="eventDateError" class="policy-note" role="status" aria-live="polite"></p>
</div>
</section>
</div>



<div class="field">
<label>${esc(copy.photo)}</label>
<input id="eventCameraInput" type="file" accept="image/*" capture="environment" hidden>
<input id="eventFilesInput" type="file" accept="image/*" hidden>
<div class="event-photo-actions">
<button id="eventCameraButton" class="submit" type="button">${esc(copy.camera)}</button>
<button id="eventFilesButton" class="submit" type="button">${esc(copy.files)}</button>
</div>
<div id="eventPhotoPreview" hidden><img id="eventPhotoThumb" alt=""><p id="eventPhotoName" aria-live="polite"></p></div>
</div>

<p id="eventFormError" class="policy-note" role="status"></p>
<button id="eventPreviewButton" class="submit" type="button">${esc(copy.preview)}</button>
<button id="eventFormCancel" class="submit" type="button">${esc(copy.cancel)}</button>
</form>
</div>

<div id="eventPreviewStep" hidden>
<article class="card event-preview-card"><div class="card-bg"><div class="fallback-icon">★</div></div>
<img id="eventPreviewImage" class="card-photo" alt="" loading="lazy">
<div class="card-body"><div class="card-top"><span class="badge">${esc(t("catEvents"))}</span></div>
<h2 id="eventPreviewTitle"></h2><p id="eventPreviewLocation" class="address"></p><p id="eventPreviewDate" class="address"></p>
<p id="eventPreviewDescription" class="address event-description"></p>
<div class="actions"><a id="eventPreviewRoute" class="event-route" href="#" target="_blank" rel="noopener">${esc(t("route"))}</a></div></div></article>
<p id="eventPreviewError" class="policy-note" role="status"></p>
<button id="eventEditButton" class="submit" type="button">${esc(copy.edit)}</button>
<button id="eventSendButton" class="submit" type="button">${esc(copy.send)}</button>
</div>
</div>
<div id="eventCountryPicker" hidden
style="position:fixed;inset:0;z-index:18100;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.62);padding-top:12px">
<section role="dialog" aria-modal="true" aria-labelledby="eventCountryPickerTitle"
style="width:min(100%,600px);max-height:82dvh;display:flex;flex-direction:column;background:#f3eee2;border-radius:24px 24px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 32px #0004">
<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px">
<h3 id="eventCountryPickerTitle" style="margin:0;font-size:20px">${esc(copy.country)}</h3>
<button id="eventCountryPickerClose" type="button"
aria-label="${esc(copy.close)}"
style="width:42px;height:42px;border:0;border-radius:50%;background:#111;color:#fff;font-size:26px">×</button>
</div>
<input id="eventCountrySearch" type="search" autocomplete="off" autocapitalize="off"
placeholder="${esc(copy.searchPlaceholder)}"
aria-label="${esc(copy.searchPlaceholder)}"
style="width:100%;min-height:52px;padding:12px 15px;border:1px solid #c9c2b3;border-radius:14px;background:#fff;font-size:17px">
<div id="eventCountryList" role="listbox"
aria-label="${esc(copy.country)}"
style="overflow-y:auto;overscroll-behavior:contain;margin-top:12px;padding:4px 0;min-height:120px;max-height:60dvh"></div>
</section>
</div>
</div>
`);const overlay=document.getElementById("eventFormOverlay");const form=document.getElementById("eventForm");const errorBox=document.getElementById("eventFormError");const entry=document.getElementById("eventEntryStep");const preview=document.getElementById("eventPreviewStep");const locationInput=document.getElementById("eventLocation");const locationResults=document.getElementById("eventLocationResults");const countryInput=document.getElementById("eventCountry");const countryPicker=document.getElementById("eventCountryPicker");const countrySearch=document.getElementById("eventCountrySearch");const countryList=document.getElementById("eventCountryList");const countryPickerClose=document.getElementById("eventCountryPickerClose");const cityInput=document.getElementById("eventCity");const cityResults=document.getElementById("eventCityResults");let selectedPhoto=null;let photoData="";let pickedPlace=null;let pickedCity=null;let searchTimer=null;document.body.classList.add("lock");function closeForm(){if(photoPreviewUrl)URL.revokeObjectURL(photoPreviewUrl);overlay.remove();if(!document.querySelector(".overlay.open"))document.body.classList.remove("lock");}document.getElementById("eventFormClose").onclick=closeForm;document.getElementById("eventFormCancel").onclick=closeForm;overlay.onclick=event=>{if(event.target===overlay)closeForm();};document.addEventListener("keydown",    event=>{if(event.key!=="Escape")return;if(!eventDatePicker.hidden){closeDatePicker();return;}if(!countryPicker.hidden){closeCountryPicker();return;}if(document.getElementById("eventFormOverlay"))closeForm();});const eventDate=document.getElementById("eventDate");const eventDateDisplay=document.getElementById("eventDateDisplay");const eventTimeDisplay=document.getElementById("eventTimeDisplay");const eventDateDisplayWrap=document.getElementById("eventDateDisplayWrap");const eventDatePicker=document.getElementById("eventDatePicker");const eventYear=document.getElementById("eventYear");const eventMonth=document.getElementById("eventMonth");const eventDay=document.getElementById("eventDay");const eventHourInput=document.getElementById("eventHourInput");const eventMinuteInput=document.getElementById("eventMinuteInput");let selectedHour=0;let selectedMinute=0;let photoPreviewUrl="";const pad2=value=>String(value).padStart(2,"0");function updateDays(preferredDay){const year=Number(eventYear.value);const month=Number(eventMonth.value);const days=new Date(year,month,0).getDate();const day=Math.min(Number(preferredDay||eventDay.value||1),days);eventDay.innerHTML=Array.from({length:days},(_,index)=>`<option value="${index+1}">${pad2(index+1)}</option>`).join("");eventDay.value=String(day);}function fillDateSelectors(date){const currentYear=new Date().getFullYear();const yearEnd=Math.max(currentYear+5,date.getFullYear());eventYear.innerHTML=Array.from({length:yearEnd-currentYear+1},(_,index)=>{const year=currentYear+index;return`<option value="${year}">${year}</option>`;}).join("");eventYear.value=String(date.getFullYear());eventMonth.innerHTML=Array.from({length:12},(_,index)=>{const label=new Intl.DateTimeFormat(lang,{month:"long"}).format(new Date(2024,index,1));return`<option value="${index+1}">${esc(label)}</option>`;}).join("");eventMonth.value=String(date.getMonth()+1);updateDays(date.getDate());}function closeDatePicker(){eventDatePicker.hidden=true;const message=document.getElementById("eventDateError");if(message)message.textContent="";}function openDatePicker(){const base=eventDate.value?new Date(eventDate.value):new Date(Date.now()+60*60*1000);const safeDate=Number.isNaN(base.getTime())?new Date(Date.now()+60*60*1000):base;fillDateSelectors(safeDate);selectedHour=safeDate.getHours();selectedMinute=safeDate.getMinutes();eventHourInput.value=pad2(selectedHour);eventMinuteInput.value=pad2(selectedMinute);eventDatePicker.hidden=false;}function readDigitalTime(){const hourText=eventHourInput.value.replace(/\D/g,"").slice(0,2);const minuteText=eventMinuteInput.value.replace(/\D/g,"").slice(0,2);eventHourInput.value=hourText;eventMinuteInput.value=minuteText;const hour=Number(hourText);const minute=Number(minuteText);if(hourText.length!==2||minuteText.length!==2||hour>23||minute>59){return false;}selectedHour=hour;selectedMinute=minute;return true;}eventHourInput.oninput=readDigitalTime;eventMinuteInput.oninput=readDigitalTime;eventHourInput.onblur=()=>{if(eventHourInput.value)eventHourInput.value=pad2(Number(eventHourInput.value));};eventMinuteInput.onblur=()=>{if(eventMinuteInput.value)eventMinuteInput.value=pad2(Number(eventMinuteInput.value));};eventYear.onchange=()=>updateDays(eventDay.value);eventMonth.onchange=()=>updateDays(eventDay.value);eventDateDisplay.onclick=openDatePicker;eventTimeDisplay.onclick=openDatePicker;eventDateDisplay.onkeydown=event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openDatePicker();}};eventTimeDisplay.onkeydown=event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openDatePicker();}};document.getElementById("eventDateClose").onclick=closeDatePicker;eventDatePicker.onclick=event=>{if(event.target===eventDatePicker)closeDatePicker();};document.getElementById("eventDateConfirm").onclick=()=>{if(!readDigitalTime()){document.getElementById("eventDateError").textContent=`${copy.hours}: 00–23 · ${copy.minutes}: 00–59`;return;}const chosen=new Date(Number(eventYear.value),Number(eventMonth.value)-1,Number(eventDay.value),selectedHour,selectedMinute,0,0);const error=document.getElementById("eventDateError");if(Number.isNaN(chosen.getTime()))return;if(chosen.getTime()<Date.now()){error.textContent=copy.chooseFuture;return;}const value=`${chosen.getFullYear()}-${pad2(chosen.getMonth()+1)}-${pad2(chosen.getDate())}T${pad2(chosen.getHours())}:${pad2(chosen.getMinutes())}`;eventDate.value=value;eventDateDisplay.value=new Intl.DateTimeFormat(lang,{dateStyle:"medium"}).format(chosen);eventTimeDisplay.value=`${pad2(chosen.getHours())}:${pad2(chosen.getMinutes())}`;eventDateDisplay.parentElement.classList.add("is-ready");eventTimeDisplay.parentElement.classList.add("is-ready");closeDatePicker();};document.getElementById("eventCameraButton").onclick=()=>document.getElementById("eventCameraInput").click();document.getElementById("eventFilesButton").onclick=()=>document.getElementById("eventFilesInput").click();function usePhoto(file){if(!file)return;if(!file.type.startsWith("image/")){errorBox.textContent=copy.choosePhoto;return;}selectedPhoto=file;errorBox.textContent="";if(photoPreviewUrl)URL.revokeObjectURL(photoPreviewUrl);photoPreviewUrl=URL.createObjectURL(file);document.getElementById("eventPhotoThumb").src=photoPreviewUrl;document.getElementById("eventPhotoPreview").hidden=false;document.getElementById("eventPhotoName").textContent=`✓ ${file.name}`;}document.getElementById("eventCameraInput").onchange=event=>usePhoto(event.target.files[0]);document.getElementById("eventFilesInput").onchange=event=>usePhoto(event.target.files[0]);function formatLocation(){return pickedPlace?.label||[locationInput.value.trim(),cityInput.value.trim(),countryInput.value.trim()].filter(Boolean).join(", ");}const photonCache=new Map();async function photonFeatures(query,countryCode="",countryName=""){const cacheKey=`${countryCode}|${countryName}|${query}`.toLocaleLowerCase();if(photonCache.has(cacheKey))return photonCache.get(cacheKey);const common=`&limit=10&lang=${encodeURIComponent(language)}`;const urls=[];if(countryCode)urls.push(`https://photon.komoot.io/structured?city=${encodeURIComponent(query)}&countrycode=${encodeURIComponent(countryCode.toUpperCase())}${common}`);urls.push(`https://photon.komoot.io/api/?q=${encodeURIComponent(`${query},${countryName}`)}${countryCode?`&countrycode=${encodeURIComponent(countryCode.toUpperCase())}`:""}${common}`,`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}${countryCode?`&countrycode=${encodeURIComponent(countryCode.toUpperCase())}`:""}${common}`);for(const url of urls){try{const response=await fetch(url,{headers:{Accept:"application/json"}});if(!response.ok)continue;const data=await response.json();if(data.features?.length){photonCache.set(cacheKey,data.features);return data.features;}}catch{}}return[];}function showLocationOptions(box,items,onChoose){box.innerHTML=items.length?items.map((item,index)=>`<button type="button" class="event-suggestion ${item.manual?"event-manual-city":"event-selected-place"}" data-option="${index}"><strong>${esc(item.label)}</strong>${item.detail?`<small>${esc(item.detail)}</small>`:""}</button>`).join(""):`<div style="padding:12px;color:#514a3e">${esc(copy.noResults)}</div>`;box.hidden=false;box.querySelectorAll("[data-option]").forEach(button=>{button.onpointerdown=event=>event.preventDefault();button.onclick=()=>onChoose(items[Number(button.dataset.option)]);});}function bindLocationSearch(input,box,makeQuery,makeItems,onChoose,onTyping,lookup=photonFeatures){let timer;let requestVersion=0;function showManualCity(){const typed=input.value.trim();if(input!==cityInput||typed.length<2)return false;box.innerHTML=`<div style="padding:12px;color:#514a3e">${esc(copy.noCity)}</div><button type="button" class="event-suggestion event-manual-city" data-manual-city><strong>＋ ${esc(copy.useCity)}: ${esc(typed)}</strong></button>`;box.hidden=false;box.querySelector("[data-manual-city]").onclick=()=>onChoose({label:typed,detail:"",lat:null,lng:null,manual:true});return true;}input.oninput=()=>{onTyping();clearTimeout(timer);const version=++requestVersion;const query=makeQuery().trim();if(query.length<2){box.hidden=true;return;}box.innerHTML=`<div style="padding:12px;color:#514a3e">${esc(copy.searching)}</div>`;box.hidden=false;timer=setTimeout(async()=>{try{const features=await lookup(query);if(version!==requestVersion)return;const items=makeItems(features,input.value.trim());if(!items.length&&showManualCity())return;showLocationOptions(box,items,onChoose);}catch{if(version!==requestVersion)return;if(!showManualCity()){box.innerHTML=`<div style="padding:12px;color:#514a3e">${esc(copy.noResults)}</div>`;box.hidden=false;}}},400);};}const countryCodes=`AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW`.split(/\s+/);const countryLocales=supported;const countryNames=Object.fromEntries(countryLocales.map(locale=>[locale,new Intl.DisplayNames([locale],{type:"region"})]));const countryOptions=countryCodes.map(code=>({code,names:Object.fromEntries(countryLocales.map(locale=>[locale,countryNames[locale].of(code)||code]))})).sort((a,b)=>a.names[language].localeCompare(b.names[language],language));function countryText(value){return String(value||"").toLocaleLowerCase(language).normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();}function renderCountryList(query=""){const normalized=countryText(query);const aliases={GB:["UK","Great Britain","United Kingdom","Великобритания","Сполучене Королівство"],US:["USA","United States","Соединённые Штаты","США","Сполучені Штати"],RU:["Russia","Russian Federation","Россия","Росія"],CZ:["Czech Republic","Чехия","Чеська Республіка"],KR:["South Korea","Южная Корея","Південна Корея"]};const matches=countryOptions.filter(country=>!normalized||[...countryLocales.map(locale=>countryText(country.names[locale])),country.code.toLowerCase(),...(aliases[country.code]||[]).map(countryText)].some(name=>name.includes(normalized)));countryList.innerHTML=matches.length?matches.map(country=>{const selected=countryInput.dataset.countryCode===country.code;return`<button type="button" role="option" aria-selected="${selected}" data-country-code="${country.code}"
style="display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:56px;padding:12px 14px;text-align:left;border:0;border-bottom:1px solid #ded8cb;background:#fff;color:#171717;font-size:16px">
<span>${esc(country.names[language])}</span>
<span aria-hidden="true" style="width:26px;height:26px;display:grid;place-items:center;border-radius:50%;background:${selected?"#5be500":"#f3eee2"};font-weight:700">${selected?"✓":""}</span>

</button>`;}).join(""):`<div style="padding:18px 12px;color:#666">${esc(copy.noResults)}</div>`;countryList.querySelectorAll("[data-country-code]").forEach(button=>{button.onclick=()=>{const selected=countryOptions.find(country=>country.code===button.dataset.countryCode);if(!selected)return;countryInput.value=selected.names[language];countryInput.dataset.countryCode=selected.code;countryInput.setCustomValidity("");countryPicker.hidden=true;countryPicker.style.display="none";cityInput.value="";cityInput.disabled=false;locationInput.value="";locationInput.disabled=true;pickedPlace=null;pickedCity=null;countrySearch.value="";setTimeout(()=>cityInput.focus(),120);};});}function openCountryPicker(){countrySearch.value="";renderCountryList();countryPicker.hidden=false;countryPicker.style.display="flex";countryList.scrollTop=0;}function closeCountryPicker(){countryPicker.hidden=true;countryPicker.style.display="none";countrySearch.value="";countryInput.focus();}countryInput.readOnly=true;countryInput.setCustomValidity(copy.countryPlaceholder);countryInput.onclick=openCountryPicker;countryInput.onkeydown=event=>{if(["Enter"," ","ArrowDown"].includes(event.key)){event.preventDefault();openCountryPicker();}};countrySearch.oninput=()=>renderCountryList(countrySearch.value);countryPickerClose.onclick=closeCountryPicker;countryPicker.onclick=event=>{if(event.target===countryPicker)closeCountryPicker();};document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!countryPicker.hidden)closeCountryPicker();});bindLocationSearch(cityInput,cityResults,()=>cityInput.value,(features,queryText)=>{const matching=features.filter(feature=>{const p=feature.properties||{};const code=String(p.countrycode||"").toUpperCase();return!code||code===(countryInput.dataset.countryCode||"").toUpperCase();});const found=new Map();matching.forEach(feature=>{const p=feature.properties||{};const label=p.city||p.name||p.district||"";if(!label||found.has(label.toLocaleLowerCase()))return;found.set(label.toLocaleLowerCase(),{label,detail:[p.state,p.country].filter(Boolean).join(", "),lat:feature.geometry?.coordinates?.[1],lng:feature.geometry?.coordinates?.[0],rank:label.toLocaleLowerCase().startsWith(String(queryText||"").toLocaleLowerCase())?0:1});});return[...found.values()].sort((a,b)=>a.rank-b.rank).slice(0,6);},item=>{cityInput.value=item.label;cityResults.hidden=true;locationInput.value="";locationInput.disabled=false;pickedPlace=null;pickedCity=item;locationInput.focus();},()=>{locationInput.value="";locationInput.disabled=cityInput.value.trim().length<2;pickedPlace=null;pickedCity=null;},query=>photonFeatures(query,countryInput.dataset.countryCode||"",countryInput.value||""));bindLocationSearch(locationInput,locationResults,()=>locationInput.value,features=>features.filter(feature=>{const code=String(feature.properties?.countrycode||"").toUpperCase();return!code||code===(countryInput.dataset.countryCode||"").toUpperCase();}).map(feature=>{const p=feature.properties||{};const parts=[p.street,p.housenumber,p.postcode,p.city||p.district,p.state,p.country].filter(Boolean);return{label:[p.name,...parts].filter(Boolean).filter((value,index,array)=>array.indexOf(value)===index).join(", "),lat:feature.geometry?.coordinates?.[1],lng:feature.geometry?.coordinates?.[0]};}).filter(item=>item.label).slice(0,6),item=>{pickedPlace=item;locationInput.value=item.label;locationResults.hidden=true;},()=>{pickedPlace=null;},query=>photonFeatures(`${query}, ${cityInput.value}, ${countryInput.value}`,countryInput.dataset.countryCode||"",countryInput.value||""));document.getElementById("eventPreviewButton").onclick=async()=>{errorBox.textContent="";if(!form.reportValidity())return;if(!eventDate.value){errorBox.textContent=copy.chooseDate;openDatePicker();return;}if(!selectedPhoto){errorBox.textContent=copy.choosePhoto;return;}let bitmap;try{bitmap=await createImageBitmap(selectedPhoto);const canvas=document.createElement("canvas");let scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));let quality=.82;let photo="";for(let attempt=0;attempt<12;attempt++){canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));const context=canvas.getContext("2d");if(!context)throw new Error("Canvas unavailable");context.clearRect(0,0,canvas.width,canvas.height);context.drawImage(bitmap,0,0,canvas.width,canvas.height);photo=canvas.toDataURL("image/jpeg",quality);if(photo.length<=1350000)break;if(quality>.55)quality=Math.max(.55,quality-.08);else scale*=.82;}if(!photo||photo.length>1350000)throw new Error("Image is too large");photoData=photo;const image=document.getElementById("eventPreviewImage");image.src=photoData;image.style.display="block";document.getElementById("eventPreviewTitle").textContent=form.elements.title.value.trim();document.getElementById("eventPreviewDescription").textContent=form.elements.description.value.trim();document.getElementById("eventPreviewLocation").textContent=formatLocation();document.getElementById("eventPreviewDate").textContent=new Intl.DateTimeFormat(lang,{dateStyle:"medium",timeStyle:"short"}).format(new Date(form.elements.event_start.value));const point=pickedPlace||pickedCity;const query=point&&Number.isFinite(point.lat)&&Number.isFinite(point.lng)?point.lat+","+point.lng:formatLocation();document.getElementById("eventPreviewRoute").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query);entry.hidden=true;preview.hidden=false;}catch(error){console.error("Event photo preview error:",error);errorBox.textContent=copy.choosePhoto;}finally{if(bitmap&&typeof bitmap.close==="function")bitmap.close();}};document.getElementById("eventEditButton").onclick=()=>{preview.hidden=true;entry.hidden=false;};document.getElementById("eventSendButton").onclick=async event=>{const button=event.currentTarget;const error=document.getElementById("eventPreviewError");button.disabled=true;error.textContent="";const eventPoint=pickedPlace||pickedCity;try{await requestEvents("POST",{title:form.elements.title.value.trim(),description:form.elements.description.value.trim(),location:formatLocation(),event_start:new Date(form.elements.event_start.value).toISOString(),animal_types:[],latitude:eventPoint&&Number.isFinite(eventPoint.lat)?eventPoint.lat:null,longitude:eventPoint&&Number.isFinite(eventPoint.lng)?eventPoint.lng:null,image:photoData});closeForm();alert(copy.success);}catch{error.textContent=copy.error;button.disabled=false;}};}function bind(){document.querySelectorAll(".cat").forEach(button=>{button.onclick=async()=>{cat=button.dataset.cat;document.querySelectorAll(".cat").forEach(item=>{item.classList.toggle("active",item===button);});await search();};});document.getElementById("sort").onchange=render;document.getElementById("radius").oninput=event=>{radius=+event.target.value;document.getElementById("radiusValue").textContent=radius+" km";};document.getElementById("radius").onchange=search;document.getElementById("more").onclick=()=>{limit+=12;render();};document.getElementById("locBtn").onclick=()=>locate(true);const openAddForm=()=>{if(cat==="events"){openEventForm();return;}alert(t("policyHelp"));};document.getElementById("addTop").onclick=openAddForm;document.getElementById("addMap").onclick=openAddForm;document.querySelectorAll("[data-close]").forEach(button=>{button.onclick=()=>closeOverlay(button.dataset.close);});document.querySelectorAll(".overlay").forEach(overlay=>{overlay.onclick=event=>{if(event.target===overlay){closeOverlay(overlay.id);}};});document.getElementById("policySave").onclick=async()=>{if(!policyPlace){return;}const inside=document.getElementById("policyInside").checked;const outside=document.getElementById("policyOutside").checked;if(!inside&&!outside){return;}const saveButton=document.getElementById("policySave");saveButton.disabled=true;try{await saveCommunityPolicy(policyPlace,inside,outside);closeOverlay("policyOverlay");render();setStatus(t("confirmed"));setTimeout(()=>setStatus(""),3500);}catch(error){console.error(error);setStatus(error.message||"Could not save policy.");}finally{saveButton.disabled=false;}};document.getElementById("locationInput").oninput=event=>{clearTimeout(searchTimer);const query=event.target.value.trim();if(query.length<2){document.getElementById("suggestions").hidden=true;return;}searchTimer=setTimeout(async()=>{try{showSuggestions(await locationAutocomplete(query));}catch(error){console.warn(error);}},280);};document.getElementById("mapFull").onclick=()=>{document.getElementById("fullOverlay").classList.add("open");document.body.classList.add("lock");setTimeout(initFull,60);};document.getElementById("fullLocate").onclick=()=>{if(userPosition&&fullMap){fullMap.setView([userPosition.lat,userPosition.lng],17);}else{locate(false).then(()=>{if(userPosition&&fullMap){fullMap.setView([userPosition.lat,userPosition.lng],17);}});}};document.getElementById("fullClose").onclick=()=>{document.getElementById("fullOverlay").classList.remove("open");document.body.classList.remove("lock");if(fullMap){fullMap.remove();fullMap=null;fullLayer=null;fullUserMarker=null;}};document.getElementById("goGoogle").onclick=()=>{if(routePlace){window.open(`https://www.google.com/maps/dir/?api=1&destination=${routePlace.location.lat},${routePlace.location.lng}`,"_blank","noopener");}};document.getElementById("goWaze").onclick=()=>{if(routePlace){window.open(`https://www.waze.com/ul?ll=${routePlace.location.lat}%2C${routePlace.location.lng}&navigate=yes`,"_blank","noopener");}};document.getElementById("goApple").onclick=()=>{if(routePlace){window.open(`https://maps.apple.com/?daddr=${routePlace.location.lat},${routePlace.location.lng}`,"_blank","noopener");}};document.getElementById("speakPage").onclick=()=>{if(!("speechSynthesis"in window)){return;}window.speechSynthesis.cancel();const text=[t("heroTitle"),t("heroText"),document.getElementById("locationOk").textContent,`${t("found")} ${current().length} ${t("places")}`].filter(Boolean).join(". ");const utterance=new SpeechSynthesisUtterance(text);utterance.lang=lang==="uk"?"uk-UA":lang==="ru"?"ru-RU":lang==="ar"?"ar-SA":lang;window.speechSynthesis.speak(utterance);};window.addEventListener("petsdogue:languagechange",event=>{const next=aliases[event?.detail?.language]||event?.detail?.language;if(next&&supported.includes(next)){try{localStorage.setItem(LANGUAGE_KEY,next);}catch{}applyLang();}});}async function init(){const requestedCategory=new URLSearchParams(window.location.search).get("category");if(requestedCategory==="events"){cat="events";document.querySelectorAll(".cat").forEach(button=>{button.classList.toggle("active",button.dataset.cat==="events");});}lang=detectLang();applyLang();locationUI();initMap();bind();await loadCommunity();const located=await locate(true);if(!located){await search();}}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",init,{once:true});}else{init();}</script>
<script src="/pet-friendly-enhancements.js?v=20261201-card-reference-1"></script>
 <script src="/pet-friendly-events-ui.js?v=20261115-help-1"></script>
 <style id="pd-final-layout-style">
.pd-final-page{
  padding:8px 14px 48px !important;
}

.pd-final-page .copy{
  text-align:center !important;
}

.pd-final-page .copy h1{
  max-width:100% !important;
  margin:0 0 5px !important;
  font-size:clamp(25px,5.8vw,34px) !important;
  line-height:1.02 !important;
  letter-spacing:-.7px !important;
  text-align:center !important;
}

.pd-final-page .copy p{
  position:absolute !important;
  width:1px !important;
  height:1px !important;
  padding:0 !important;
  margin:-1px !important;
  overflow:hidden !important;
  clip:rect(0,0,0,0) !important;
  white-space:nowrap !important;
  border:0 !important;
}

.pd-final-page .hero-title-row{
  justify-content:center !important;
  align-items:center !important;
  gap:6px !important;
}

.pd-final-page .speak-btn{
  flex:0 0 34px !important;
  width:34px !important;
  height:34px !important;
  font-size:16px !important;
}

.pd-final-page .discovery{
  gap:7px !important;
}

.pd-final-page .search-row{
  grid-template-columns:minmax(0,1fr) 48px !important;
  gap:7px !important;
  margin-top:7px !important;
}

.pd-final-page .search-box,
.pd-final-page #locBtn{
  height:46px !important;
}

.pd-final-page .search-box{
  padding:0 12px !important;
}

.pd-final-page #locBtn{
  display:grid !important;
  place-items:center !important;
  border:1px solid #4285f4 !important;
  border-radius:14px !important;
  background:#eaf2ff !important;
  color:#4285f4 !important;
  font-size:0 !important;
}

.pd-final-page #locBtn svg{
  width:27px !important;
  height:27px !important;
  display:block !important;
}

.pd-final-page .location-ok{
  margin-top:0 !important;
  font-size:12px !important;
}

.pd-final-page .radius{
  margin-top:2px !important;
  padding:7px 5px 5px !important;
}

.pd-final-page .radius-top{
  display:flex !important;
  align-items:center !important;
  justify-content:space-between !important;
  gap:8px !important;
}

.pd-final-page #radiusValue{
  white-space:nowrap !important;
  font-size:clamp(13px,3.5vw,17px) !important;
}

.pd-final-page #radius{
  width:100% !important;
  height:20px !important;
  margin:5px 0 0 !important;
  padding:0 !important;
  appearance:none !important;
  -webkit-appearance:none !important;
  background:transparent !important;
  accent-color:#111 !important;
}

.pd-final-page #radius::-webkit-slider-runnable-track{
  height:5px !important;
  border-radius:99px !important;
  background:#111 !important;
}

.pd-final-page #radius::-webkit-slider-thumb{
  width:19px !important;
  height:19px !important;
  margin-top:-7px !important;
  appearance:none !important;
  -webkit-appearance:none !important;
  border:2px solid #fff !important;
  border-radius:50% !important;
  background:#111 !important;
  box-shadow:0 0 0 1px #111 !important;
}

.pd-final-page #radius::-moz-range-track,
.pd-final-page #radius::-moz-range-progress{
  height:5px !important;
  border-radius:99px !important;
  background:#111 !important;
}

.pd-final-page #radius::-moz-range-thumb{
  width:15px !important;
  height:15px !important;
  border:2px solid #fff !important;
  border-radius:50% !important;
  background:#111 !important;
  box-shadow:0 0 0 1px #111 !important;
}

.pd-final-page .categories{
  display:grid !important;
  grid-template-rows:repeat(2,38px) !important;
  grid-auto-flow:column !important;
  grid-auto-columns:max-content !important;
  grid-auto-rows:38px !important;
  align-content:start !important;
  align-items:start !important;
  gap:5px 7px !important;
  width:100% !important;
  height:85px !important;
  min-height:85px !important;
  max-height:85px !important;
  margin:2px 0 0 !important;
  padding:0 2px 5px !important;
  overflow-x:auto !important;
  overflow-y:hidden !important;
  scrollbar-width:thin !important;
  -webkit-overflow-scrolling:touch;
}

.pd-final-page .cat{
  display:flex !important;
  align-items:center !important;
  justify-content:center !important;
  width:max-content !important;
  height:38px !important;
  min-width:0 !important;
  min-height:38px !important;
  max-height:38px !important;
  padding:0 11px !important;
  gap:6px !important;
  border:1px solid #111 !important;
  border-radius:999px !important;
  background:#fffdf7 !important;
  color:#111 !important;
  font-size:11px !important;
  line-height:1 !important;
  white-space:nowrap !important;
}

.pd-final-page .cat span{
  white-space:nowrap !important;
}

.pd-final-page .cat i{
  width:auto !important;
  min-width:18px !important;
  font-size:18px !important;
  font-style:normal !important;
  font-weight:900 !important;
  line-height:1 !important;
}

.pd-final-page .cat.active{
  border:2px solid #111 !important;
  background:#111 !important;
  color:#fff !important;
  box-shadow:inset 0 0 0 1px #c99729 !important;
}

.pd-final-page .cat[data-cat="cafe"] i,
.pd-final-page .cat[data-cat="pub"] i{
  color:#ffad00 !important;
}

.pd-final-page .cat[data-cat="restaurant"] i,
.pd-final-page .cat[data-cat="pizzeria"] i{
  color:#f4511e !important;
}

.pd-final-page .cat[data-cat="hotel"] i{
  color:#1677ff !important;
}

.pd-final-page .cat[data-cat="park"] i{
  color:#16a34a !important;
}

.pd-final-page .cat[data-cat="beach"] i{
  color:#00a9d6 !important;
}

.pd-final-page .cat[data-cat="veterinary"]{
  border-color:#f21b3f !important;
}

.pd-final-page .cat[data-cat="veterinary"] i{
  color:#f21b3f !important;
  font-size:23px !important;
}

.pd-final-page .cat[data-cat="pet-shop"] i{
  color:#e91e63 !important;
}

.pd-final-page .cat[data-cat="events"]{
  border-color:#00bcd4 !important;
}

.pd-final-page .cat[data-cat="events"] i{
  color:#00bcd4 !important;
}

.pd-final-page .cat[data-cat="grooming"] i{
  color:#e87800 !important;
}

.pd-final-page .map-shell{
  order:initial !important;
  grid-column:span 2 !important;
  align-self:stretch !important;
  min-width:0 !important;
  min-height:420px !important;
  margin:0 !important;
  overflow:hidden !important;
  border:1.5px solid #111 !important;
  border-radius:10px !important;
  box-shadow:none !important;
}

.pd-final-page #map{
  width:100% !important;
  height:100% !important;
  min-height:420px !important;
}

.pd-final-page .map-add{
  display:none !important;
}

.pd-final-page .results-head{
  margin-top:9px !important;
  padding-top:8px !important;
  gap:8px !important;
}

.pd-final-page .pd-final-results-layout{
  display:grid !important;
  grid-template-columns:repeat(3,minmax(0,1fr)) !important;
  align-items:stretch !important;
  gap:10px !important;
  width:100% !important;
  margin-top:8px !important;
}

.pd-final-page #cards{
  display:contents !important;
}

.pd-final-page #cards > .empty{
  grid-column:1 / -1 !important;
}

.pd-final-page #cards .card{
  position:relative !important;
  display:flex !important;
  flex-direction:column !important;
  align-self:stretch !important;
  min-width:0 !important;
  min-height:0 !important;
  overflow:hidden !important;
  border:1.5px solid #111 !important;
  border-radius:10px !important;
  background:#f4efe4 !important;
  box-shadow:none !important;
}

.pd-final-page #cards .card-bg{
  position:relative !important;
  inset:auto !important;
  z-index:0 !important;
  display:grid !important;
  flex:0 0 125px !important;
  width:100% !important;
  height:125px !important;
  overflow:hidden !important;
}

.pd-final-page #cards .card-photo{
  position:absolute !important;
  z-index:1 !important;
  top:0 !important;
  right:0 !important;
  bottom:auto !important;
  left:0 !important;
  width:100% !important;
  height:125px !important;
  object-fit:cover !important;
}

.pd-final-page #cards .heart{
  z-index:3 !important;
  top:7px !important;
  right:7px !important;
  width:34px !important;
  height:34px !important;
  border:1px solid #111 !important;
  border-radius:50% !important;
  background:#fffdf7 !important;
  color:#f21b3f !important;
  font-size:22px !important;
}

.pd-final-page #cards .card-body{
  position:relative !important;
  inset:auto !important;
  z-index:2 !important;
  flex:1 1 auto !important;
  padding:8px !important;
  color:#111 !important;
  background:#f4efe4 !important;
}

.pd-final-page #cards .card h2{
  margin:5px 0 4px !important;
  color:#111 !important;
  font-size:clamp(13px,2.5vw,18px) !important;
  line-height:1.05 !important;
  overflow-wrap:anywhere !important;
}

.pd-final-page #cards .address,
.pd-final-page #cards .meta{
  color:#111 !important;
  font-size:10px !important;
  line-height:1.25 !important;
  overflow-wrap:anywhere !important;
}

.pd-final-page #cards .badge{
  max-width:100% !important;
  font-size:9px !important;
}

.pd-final-page #cards .pet{
  max-width:100% !important;
  min-height:25px !important;
  padding:4px 7px !important;
  border-radius:6px !important;
  color:#111 !important;
  font-size:9px !important;
  line-height:1.15 !important;
  white-space:normal !important;
}

.pd-final-page #cards .pd-vote-row{
  flex-wrap:wrap !important;
  gap:4px !important;
  padding:5px 0 !important;
  font-size:9px !important;
}

.pd-final-page #cards .pd-vote-row strong{
  white-space:normal !important;
  font-size:9px !important;
}

.pd-final-page #cards .pd-vote-btn{
  min-height:25px !important;
  height:25px !important;
  padding:0 6px !important;
  font-size:9px !important;
}

.pd-final-page #cards .pd-community-state{
  margin-top:4px !important;
  font-size:8px !important;
}

.pd-final-page #cards .actions{
  display:flex !important;
  flex-wrap:wrap !important;
  gap:4px !important;
  margin-top:7px !important;
}

.pd-final-page #cards .actions button{
  flex:1 1 42% !important;
  min-width:0 !important;
  min-height:27px !important;
  padding:0 5px !important;
  border-radius:7px !important;
  font-size:9px !important;
}

.pd-final-page #cards .pd-pet-photo-btn{
  flex-basis:100% !important;
}

.pd-final-page #cards .card[data-pd-status="allowed"] .card-body{
  background:#69e61d !important;
}

.pd-final-page #cards .card[data-pd-status="partial"] .card-body{
  background:#ffc928 !important;
}

.pd-final-page #cards .card[data-pd-status="no"] .card-body{
  background:#f04452 !important;
}

.pd-final-page #cards .card[data-pd-status="unknown"] .card-body{
  background:#f4efe4 !important;
}

.pd-final-page .pd-final-event-bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  margin:8px 0 4px;
  padding:9px 11px;
  border:1px solid #111;
  border-radius:9px;
  background:#fffdf7;
}

.pd-final-page .pd-final-event-bar[hidden]{
  display:none !important;
}

.pd-final-page .pd-final-event-bar h2{
  margin:0;
  color:#111;
  font:600 clamp(15px,3.6vw,20px)/1.1 Georgia,serif;
}

.pd-final-page .pd-final-event-bar button{
  flex:0 0 auto;
  min-height:38px;
  padding:0 12px;
  border:1px solid #111;
  border-radius:8px;
  background:#65e51f;
  color:#071007;
  font-size:12px;
  font-weight:900;
}

.pd-final-page #more{
  width:100% !important;
  margin-top:10px !important;
}

@media(max-width:850px){
  .pd-final-page{
    padding:6px 10px 42px !important;
  }

  .pd-final-page .pd-final-results-layout{
    gap:7px !important;
  }

  .pd-final-page .map-shell,
  .pd-final-page #map{
    min-height:340px !important;
  }

  .pd-final-page #cards .card-bg,
  .pd-final-page #cards .card-photo{
    height:105px !important;
    flex-basis:105px !important;
  }

  .pd-final-page #cards .card-body{
    padding:6px !important;
  }

  .pd-final-page #cards .card h2{
    font-size:clamp(12px,2.8vw,16px) !important;
  }

  .pd-final-page #cards .address,
  .pd-final-page #cards .meta{
    font-size:9px !important;
  }

  .pd-final-page #cards .actions button{
    font-size:8px !important;
  }
}
</style>

<script id="pd-final-layout-script">
(()=>{
  const page=document.querySelector("main.page");
  const cards=document.getElementById("cards");
  const mapShell=document.querySelector(".map-shell");
  const status=document.getElementById("status");
  const resultsHead=document.querySelector(".results-head");

  if(!page||!cards||!mapShell||!status||!resultsHead)return;

  page.classList.add("pd-final-page");

  let layout=document.getElementById("pdFinalResultsLayout");
  if(!layout){
    layout=document.createElement("div");
    layout.id="pdFinalResultsLayout";
    layout.className="pd-final-results-layout";
    status.insertAdjacentElement("afterend",layout);
    layout.append(mapShell,cards);
  }

  const eventBar=document.createElement("section");
  eventBar.className="pd-final-event-bar";
  eventBar.hidden=true;
  eventBar.innerHTML="<h2></h2><button type=\"button\"></button>";
  resultsHead.insertAdjacentElement("afterend",eventBar);

  const eventButton=eventBar.querySelector("button");
  const eventLabel={
    en:"Add your own event",
    ru:"Добавить своё событие",
    uk:"Додати свою подію",
    es:"Añadir tu evento",
    fr:"Ajouter votre événement",
    de:"Eigenes Event hinzufügen",
    it:"Aggiungi il tuo evento",
    pt:"Adicionar seu evento",
    nl:"Voeg je evenement toe",
    pl:"Dodaj własne wydarzenie",
    sv:"Lägg till ditt evenemang",
    da:"Tilføj din begivenhed",
    no:"Legg til ditt arrangement",
    fi:"Lisää oma tapahtumasi",
    tr:"Kendi etkinliğini ekle",
    ar:"أضف فعاليتك",
    hi:"अपना कार्यक्रम जोड़ें"
  };

  function currentLanguage(){
    return(document.documentElement.lang||"en").toLowerCase().split("-")[0];
  }

  function syncEventBar(){
    const active=document.querySelector(".cat.active");
    const isEvents=active&&active.dataset.cat==="events";
    eventBar.hidden=!isEvents;

    if(isEvents){
      const label=active.querySelector("span");
      eventBar.querySelector("h2").textContent=label?label.textContent:"Events";
      eventButton.textContent="＋ "+(eventLabel[currentLanguage()]||eventLabel.en);
    }
  }

  eventButton.addEventListener("click",()=>{
    const addButton=document.getElementById("addMap");
    if(addButton)addButton.click();
  });

  document.addEventListener("click",event=>{
    if(event.target.closest(".cat"))setTimeout(syncEventBar,0);
  },true);

  const icons={pub:"🍺",veterinary:"✚",events:"▦"};

  Object.keys(icons).forEach(category=>{
    const icon=document.querySelector('.cat[data-cat="'+category+'"] i');
    if(icon)icon.textContent=icons[category];
  });

  const shortTitle={
    en:"Pet-friendly places",
    ru:"Места, где рады питомцам",
    uk:"Місця, де раді улюбленцям",
    es:"Lugares pet-friendly",
    fr:"Lieux accueillants pour les animaux",
    de:"Haustierfreundliche Orte",
    it:"Luoghi pet-friendly",
    pt:"Lugares pet-friendly",
    nl:"Huisdiervriendelijke plekken",
    pl:"Miejsca przyjazne zwierzętom",
    sv:"Djurvänliga platser",
    da:"Kæledyrsvenlige steder",
    no:"Kjæledyrvennlige steder",
    fi:"Lemmikkiystävälliset paikat",
    tr:"Evcil hayvan dostu yerler",
    ar:"أماكن ترحب بالحيوانات الأليفة",
    hi:"पालतू-अनुकूल स्थान"
  };

  function compactTitle(){
    const heading=page.querySelector(".copy h1");
    const value=shortTitle[currentLanguage()]||shortTitle.en;
    if(heading&&heading.textContent.trim()!==value)heading.textContent=value;
  }

  function updateRadius(){
    const slider=document.getElementById("radius");
    const output=document.getElementById("radiusValue");
    if(!slider||!output)return;

    const km=Number(slider.value)||0;
    const code=currentLanguage();
    const miles=new Intl.NumberFormat(code,{maximumFractionDigits:1})
      .format(km*0.621371);

    if(code==="ru")output.textContent=km+" км · "+miles+" миль";
    else if(code==="uk")output.textContent=km+" км · "+miles+" милі";
    else output.textContent=km+" km · "+miles+" mi";
  }

  document.addEventListener("input",event=>{
    if(event.target&&event.target.id==="radius")setTimeout(updateRadius,0);
  },true);

  const geoPin=document.getElementById("locBtn");

  function updateGeoLabel(){
    if(geoPin&&typeof t==="function")geoPin.setAttribute("aria-label",t("locationFound"));
  }

  if(geoPin){
    geoPin.innerHTML=
      '<svg viewBox="0 0 24 24" aria-hidden="true">'+
      '<path fill="#4285F4" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>'+
      '<circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>';
    geoPin.style.background="#eaf2ff";
    updateGeoLabel();
  }

  async function reverseLocation(){
    if(typeof userPosition==="undefined"||!userPosition||
       typeof center==="undefined"||!center)return;

    const lat=Number(userPosition.lat);
    const lon=Number(userPosition.lng);
    if(!Number.isFinite(lat)||!Number.isFinite(lon))return;

    const key=lat.toFixed(3)+","+lon.toFixed(3);
    if(reverseLocation.lastKey===key)return;
    reverseLocation.lastKey=key;

    try{
      const url=
        "https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=10&lat="+
        encodeURIComponent(lat)+"&lon="+encodeURIComponent(lon);

      const response=await fetch(url,{
        headers:{
          "Accept":"application/json",
          "Accept-Language":document.documentElement.lang||"en"
        }
      });

      if(!response.ok)return;

      const data=await response.json();
      const address=data.address||{};
      let district=
        address.suburb||
        address.neighbourhood||
        address.city_district||
        address.borough||
        "";

      district=district.replace(/^London Borough of /i,"");

      const city=
        address.city||
        address.municipality||
        address.town||
        address.village||
        "";

      const parts=[...new Set([district,city].filter(Boolean))];
      const label=parts.join(", ")||data.name||"";
      if(!label)return;

      center=Object.assign({},center,{label});

      const input=document.getElementById("locationInput");
      if(input)input.value=label;

      if(typeof locationUI==="function")locationUI();
    }catch(error){
      console.warn("Could not resolve the current place name:",error);
    }
  }

  const originalLocate=window.locate;

  if(typeof originalLocate==="function"){
    window.locate=function(recenter){
      const result=originalLocate.apply(this,arguments);
      Promise.resolve(result).then(ok=>{
        if(ok&&recenter!==false)reverseLocation();
      });
      return result;
    };
  }

  function colorizeCards(){
    if(typeof findPlace!=="function"||typeof policyInfo!=="function")return;

    cards.querySelectorAll(".card:not(.event-card)").forEach(card=>{
      const place=findPlace(card.dataset.open||"");

      if(!place){
        card.dataset.pdStatus="unknown";
        return;
      }

      const policy=policyInfo(place);

      if(place.allowsDogs===false&&!policy.confirmed){
        card.dataset.pdStatus="no";
      }else if(policy.value==="inside_outside"||policy.value==="confirmed"){
        card.dataset.pdStatus="allowed";
      }else if(policy.value==="inside"||policy.value==="outside"){
        card.dataset.pdStatus="partial";
      }else{
        card.dataset.pdStatus="unknown";
      }
    });
  }

  const cardObserver=new MutationObserver(colorizeCards);
  cardObserver.observe(cards,{childList:true,subtree:true});

  function initializeFinalPage(){
    compactTitle();
    updateRadius();
    updateGeoLabel();
    syncEventBar();
    colorizeCards();

    const heading=page.querySelector(".copy h1");
    if(heading){
      new MutationObserver(compactTitle)
        .observe(heading,{childList:true,subtree:true,characterData:true});
    }

    new MutationObserver(()=>{
      compactTitle();
      updateRadius();
      updateGeoLabel();
      syncEventBar();
    }).observe(document.documentElement,{
      attributes:true,
      attributeFilter:["lang"]
    });
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",initializeFinalPage,{once:true});
  }else{
    initializeFinalPage();
  }
})();
</script>
 <style id="pd-final-grid-order-fix">
.pd-final-page .pd-final-results-layout{
  display:grid !important;
  grid-template-columns:repeat(12,minmax(0,1fr)) !important;
  grid-auto-flow:row !important;
  align-items:stretch !important;
  gap:10px !important;
}

.pd-final-page .map-shell{
  grid-column:1 / span 8 !important;
  grid-row:1 !important;
  order:-2 !important;
  align-self:stretch !important;
  min-width:0 !important;
  min-height:340px !important;
  margin:0 !important;
  overflow:hidden !important;
}

.pd-final-page #map{
  width:100% !important;
  height:100% !important;
  min-height:340px !important;
}

.pd-final-page #cards{
  display:contents !important;
}

.pd-final-page #cards > .card:first-child{
  grid-column:9 / span 4 !important;
  grid-row:1 !important;
  order:-1 !important;
  align-self:stretch !important;
  min-width:0 !important;
  min-height:340px !important;
}

.pd-final-page #cards > .card:not(:first-child){
  grid-column:span 6 !important;
  grid-row:auto !important;
  order:0 !important;
}

.pd-final-page #cards .card{
  min-width:0 !important;
  overflow:hidden !important;
}

.pd-final-page #cards .card-bg,
.pd-final-page #cards .card-photo{
  height:125px !important;
  flex-basis:125px !important;
}

.pd-final-page #cards .card-body{
  display:flex !important;
  flex-direction:column !important;
  gap:7px !important;
  min-width:0 !important;
  padding:10px !important;
  overflow-wrap:anywhere !important;
}

.pd-final-page #cards .card-top{
  position:static !important;
  display:flex !important;
  justify-content:flex-start !important;
  align-items:flex-start !important;
  min-height:0 !important;
  margin:0 !important;
}

.pd-final-page #cards .badge{
  position:static !important;
  display:inline-flex !important;
  width:max-content !important;
  max-width:100% !important;
  min-height:25px !important;
  padding:5px 9px !important;
  font-size:11px !important;
  line-height:1.15 !important;
  white-space:normal !important;
  text-align:center !important;
}

.pd-final-page #cards .card h2{
  position:static !important;
  margin:0 !important;
  color:#111 !important;
  font-size:clamp(15px,4vw,21px) !important;
  line-height:1.1 !important;
  overflow-wrap:anywhere !important;
}

.pd-final-page #cards .address,
.pd-final-page #cards .meta{
  min-width:0 !important;
  color:#171717 !important;
  font-size:12px !important;
  line-height:1.3 !important;
  overflow-wrap:anywhere !important;
}

.pd-final-page #cards .pet-row{
  display:block !important;
  min-width:0 !important;
}

.pd-final-page #cards .pet{
  display:block !important;
  width:100% !important;
  max-width:100% !important;
  padding:9px !important;
  font-size:12px !important;
  line-height:1.2 !important;
  white-space:normal !important;
  overflow-wrap:anywhere !important;
}

.pd-final-page #cards .pd-vote-row{
  display:flex !important;
  flex-wrap:nowrap !important;
  align-items:center !important;
  gap:6px !important;
  min-width:0 !important;
}

.pd-final-page #cards .pd-vote-btn{
  flex:1 1 0 !important;
  min-width:0 !important;
  min-height:36px !important;
  padding:5px 7px !important;
  font-size:12px !important;
  white-space:nowrap !important;
}

.pd-final-page #cards .pd-community-state{
  font-size:10px !important;
  line-height:1.2 !important;
}

.pd-final-page #cards .actions{
  display:grid !important;
  grid-template-columns:repeat(2,minmax(0,1fr)) !important;
  gap:6px !important;
  min-width:0 !important;
  margin-top:4px !important;
}

.pd-final-page #cards .actions button,
.pd-final-page #cards .actions a{
  width:100% !important;
  min-width:0 !important;
  min-height:36px !important;
  padding:6px 5px !important;
  font-size:11px !important;
  line-height:1.15 !important;
  white-space:normal !important;
  overflow-wrap:anywhere !important;
}

.pd-final-page #cards .pd-pet-photo-btn{
  grid-column:1 / -1 !important;
}

.pd-final-page #locationInput{
  min-width:0 !important;
  overflow:hidden !important;
  text-overflow:ellipsis !important;
}

@media(max-width:850px){
  .pd-final-page .pd-final-results-layout{
    gap:7px !important;
  }

  .pd-final-page .map-shell,
  .pd-final-page #map{
    min-height:340px !important;
  }

  .pd-final-page #cards > .card:first-child{
    min-height:340px !important;
  }

  .pd-final-page #cards > .card:not(:first-child){
    grid-column:span 6 !important;
  }

  .pd-final-page #cards .card-body{
    gap:6px !important;
    padding:8px !important;
  }

  .pd-final-page #cards .address,
  .pd-final-page #cards .meta{
    font-size:11px !important;
  }

  .pd-final-page #cards .pd-vote-btn{
    min-height:32px !important;
    padding:4px !important;
    font-size:11px !important;
  }

  .pd-final-page #cards .actions button,
  .pd-final-page #cards .actions a{
    min-height:33px !important;
    font-size:10px !important;
  }
}
</style>
 <style id="pd-map-compact-carousel">
.pd-final-page .copy h1{
  margin-bottom:2px !important;
  font-size:clamp(25px,6vw,32px) !important;
  line-height:1 !important;
  letter-spacing:-.6px !important;
}

.pd-final-page .hero-title-row{
  gap:5px !important;
}

.pd-final-page .search-row{
  gap:7px !important;
  margin-top:8px !important;
}

.pd-final-page .search-box,
.pd-final-page .icon-btn{
  height:46px !important;
}

.pd-final-page .search-box{
  padding:0 12px !important;
}

.pd-final-page .search-box input{
  min-width:0 !important;
  font-size:15px !important;
}

.pd-final-page .location-ok{
  min-height:0 !important;
  margin-top:3px !important;
  line-height:1.2 !important;
}

.pd-final-page .radius{
  margin-top:6px !important;
  padding:7px 4px 3px !important;
}

.pd-final-page .radius input{
  margin-top:7px !important;
}

.pd-final-page .categories{
  display:flex !important;
  flex-wrap:nowrap !important;
  align-items:center !important;
  gap:7px !important;
  width:100% !important;
  height:auto !important;
  min-height:0 !important;
  max-height:none !important;
  margin:4px 0 0 !important;
  padding:3px 2px 6px !important;
  overflow-x:auto !important;
  overflow-y:hidden !important;
  scroll-behavior:smooth;
  scroll-snap-type:x mandatory;
  scrollbar-width:none !important;
  -webkit-overflow-scrolling:touch;
}

.pd-final-page .categories::-webkit-scrollbar{
  display:none !important;
}

.pd-final-page .categories .cat{
  --category-icon:#9b762d;
  flex:0 0 auto !important;
  width:max-content !important;
  min-height:38px !important;
  padding:0 12px !important;
  gap:7px !important;
  border:1px solid #aaa79f !important;
  border-radius:999px !important;
  background:linear-gradient(180deg,#fffef9 0%,#e8e6df 100%) !important;
  color:#181818 !important;
  scroll-snap-align:start;
  white-space:nowrap !important;
  font-size:12px !important;
  font-weight:900 !important;
  box-shadow:
    0 2px 0 #c6c2b8,
    0 4px 8px rgba(0,0,0,.12) !important;
  transition:transform .16s ease,box-shadow .16s ease;
}

.pd-final-page .categories .cat:active{
  transform:translateY(2px);
  box-shadow:
    0 1px 0 #c6c2b8,
    0 2px 4px rgba(0,0,0,.12) !important;
}

.pd-final-page .categories .cat i{
  display:inline-grid !important;
  flex:0 0 24px !important;
  width:24px !important;
  height:24px !important;
  place-items:center !important;
  border:1px solid #d5d1c7 !important;
  border-radius:50% !important;
  background:#fffdf8 !important;
  color:var(--category-icon) !important;
  font-size:16px !important;
  font-style:normal !important;
  line-height:1 !important;
}

.pd-final-page .categories .cat[data-cat="all"]{
  --category-icon:#e0b744;
}

.pd-final-page .categories .cat[data-cat="cafe"]{
  --category-icon:#8b5b40;
}

.pd-final-page .categories .cat[data-cat="restaurant"]{
  --category-icon:#bd5939;
}

.pd-final-page .categories .cat[data-cat="pub"]{
  --category-icon:#c28a12;
}

.pd-final-page .categories .cat[data-cat="pizzeria"]{
  --category-icon:#e6534b;
}

.pd-final-page .categories .cat[data-cat="hotel"]{
  --category-icon:#2e78d5;
}

.pd-final-page .categories .cat[data-cat="park"]{
  --category-icon:#218d46;
}

.pd-final-page .categories .cat[data-cat="beach"]{
  --category-icon:#168ca4;
}

.pd-final-page .categories .cat[data-cat="veterinary"]{
  --category-icon:#cc374b;
}

.pd-final-page .categories .cat[data-cat="pet-shop"]{
  --category-icon:#8050bd;
}

.pd-final-page .categories .cat[data-cat="grooming"]{
  --category-icon:#bd4d8d;
}

.pd-final-page .categories .cat[data-cat="events"]{
  --category-icon:#ad6b0b;
}

.pd-final-page .categories .cat[data-cat="saved"]{
  --category-icon:#e52450;
}

.pd-final-page .categories .cat.active{
  border-color:#c99729 !important;
  background:linear-gradient(180deg,#242424 0%,#080808 100%) !important;
  color:#fff !important;
  outline:1px solid #111 !important;
  outline-offset:1px !important;
  box-shadow:
    inset 0 2px 4px rgba(0,0,0,.55),
    0 2px 0 #9b762d,
    0 5px 10px rgba(0,0,0,.2) !important;
}

.pd-final-page .categories .cat.active i{
  border-color:#d6b653 !important;
  background:#fffaf0 !important;
}

.pd-final-page .pd-category-dots{
  grid-column:2;
  order:6;
  justify-self:center;
}

.pd-category-dots{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:7px;
  min-height:14px;
  margin:0 auto 1px;
}

.pd-category-dots button{
  width:7px;
  height:7px;
  padding:0;
  border:0;
  border-radius:50%;
  background:#b9ad91;
  box-shadow:0 1px 2px rgba(0,0,0,.16);
  transition:width .2s ease,background-color .2s ease;
}

.pd-category-dots button[aria-current="true"]{
  width:19px;
  border-radius:99px;
  background:#c99729;
}

.pd-final-page .results-head{
  min-height:54px !important;
  margin:6px 0 0 !important;
  padding:6px 0 0 !important;
  gap:7px !important;
}

.pd-final-page .count{
  font-size:clamp(15px,4vw,18px) !important;
}

.pd-final-page .sort{
  min-height:44px !important;
  padding:0 12px !important;
  font-size:13px !important;
  box-shadow:
    0 2px 0 #d3cfc5,
    0 4px 8px rgba(0,0,0,.08) !important;
}

.pd-final-page .status{
  min-height:0 !important;
  margin:2px 0 !important;
  line-height:1.2 !important;
}

.pd-final-page .pd-final-results-layout{
  margin-top:0 !important;
  gap:8px !important;
}

.pd-final-page .map-shell{
  border:1px solid #222 !important;
  border-radius:15px !important;
  box-shadow:
    0 3px 0 rgba(0,0,0,.12),
    0 7px 15px rgba(0,0,0,.16) !important;
}

.pd-final-page #cards .card{
  border:1px solid #282621 !important;
  border-radius:15px !important;
  background:#f4efe4 !important;
  box-shadow:
    0 3px 0 rgba(0,0,0,.12),
    0 7px 15px rgba(0,0,0,.15) !important;
  transition:transform .18s ease,box-shadow .18s ease;
}

.pd-final-page #cards .card:active{
  transform:translateY(2px);
  box-shadow:
    0 1px 0 rgba(0,0,0,.12),
    0 3px 8px rgba(0,0,0,.14) !important;
}

.pd-final-page #cards .card-bg{
  border-radius:14px 14px 0 0 !important;
}

.pd-final-page #cards .card-photo{
  border-radius:14px 14px 0 0 !important;
}

.pd-final-page #cards .card-body,
.pd-final-page #cards .card[data-pd-status] .card-body{
  background:#f4efe4 !important;
  color:#171717 !important;
}

.pd-final-page #cards .card h2{
  color:#203d20 !important;
}

.pd-final-page #cards .address,
.pd-final-page #cards .meta{
  color:#35332e !important;
}

.pd-final-page #cards .badge{
  border:1px solid rgba(137,99,20,.25) !important;
  box-shadow:
    0 2px 0 rgba(115,77,12,.22),
    0 3px 6px rgba(0,0,0,.1) !important;
}

.pd-final-page #cards .pet{
  border:1px solid rgba(45,105,28,.18) !important;
  border-radius:9px !important;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.55),
    0 2px 4px rgba(0,0,0,.08) !important;
}

.pd-final-page #cards .heart{
  border:1px solid #d5d0c5 !important;
  background:#fffdf8 !important;
  color:#ef334f !important;
  box-shadow:
    0 2px 0 rgba(0,0,0,.12),
    0 4px 8px rgba(0,0,0,.16) !important;
}

#fullOverlay .fullbar{
  z-index:700 !important;
  min-height:52px !important;
  padding:6px 58px !important;
  background:rgba(7,7,7,.78) !important;
  color:#fff !important;
}

#fullOverlay #fullMapTitle{
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}

@media(max-width:850px){
  .pd-final-page{
    padding-top:4px !important;
    padding-bottom:32px !important;
  }

  .pd-final-page .copy h1{
    font-size:clamp(25px,6.5vw,31px) !important;
  }

  .pd-final-page .search-row{
    grid-template-columns:minmax(0,1fr) 46px 46px !important;
    margin-top:7px !important;
  }

  .pd-final-page .search-box,
  .pd-final-page .icon-btn{
    height:44px !important;
  }

  .pd-final-page .categories{
    margin-top:3px !important;
    padding-bottom:3px !important;
  }

  .pd-final-page .categories .cat{
    min-height:38px !important;
    padding:0 10px !important;
  }

  .pd-final-page .pd-category-dots{
    grid-column:1;
    order:6;
  }

  .pd-category-dots{
    min-height:12px;
    margin-bottom:0;
  }

  .pd-final-page .results-head{
    min-height:50px !important;
    margin-top:4px !important;
    padding-top:5px !important;
  }

  .pd-final-page .sort{
    min-height:40px !important;
  }

  .pd-final-page .pd-final-results-layout{
    display:grid !important;
    grid-template-columns:repeat(20,minmax(0,1fr)) !important;
    gap:7px !important;
  }

  .pd-final-page .map-shell{
    grid-column:1 / span 12 !important;
    grid-row:1 !important;
    min-height:320px !important;
  }

  .pd-final-page #map{
    min-height:320px !important;
  }

  .pd-final-page #cards > .card:first-child{
    grid-column:13 / span 8 !important;
    grid-row:1 !important;
    min-height:320px !important;
  }

  .pd-final-page #cards > .card:not(:first-child){
    grid-column:span 10 !important;
  }

  .pd-final-page #cards .card-bg,
  .pd-final-page #cards .card-photo{
    height:100px !important;
    flex-basis:100px !important;
  }

  .pd-final-page #cards .card-body{
    gap:5px !important;
    padding:7px !important;
  }

  .pd-final-page #cards .card h2{
    font-size:clamp(12px,3.1vw,17px) !important;
  }

  .pd-final-page #cards .address,
  .pd-final-page #cards .meta{
    font-size:10px !important;
    line-height:1.2 !important;
  }
}

@media(max-width:390px){
  .pd-final-page .categories .cat{
    min-height:36px !important;
    padding:0 10px !important;
    font-size:11px !important;
  }

  .pd-final-page .map-shell,
  .pd-final-page #map,
  .pd-final-page #cards > .card:first-child{
    min-height:290px !important;
  }
}
  @media(max-width:850px){
  .pd-final-page{
    padding-top:0 !important;
    padding-bottom:22px !important;
  }

  .pd-final-page .copy h1{
    margin-bottom:0 !important;
    font-size:clamp(23px,6vw,28px) !important;
    line-height:1 !important;
  }

  .pd-final-page .hero-title-row{
    gap:4px !important;
  }

  .pd-final-page .search-row{
    gap:6px !important;
    margin-top:3px !important;
  }

  .pd-final-page .search-box,
  .pd-final-page .icon-btn{
    height:40px !important;
  }

  .pd-final-page .location-ok{
    min-height:0 !important;
    margin-top:1px !important;
    font-size:11px !important;
    line-height:1.1 !important;
  }

  .pd-final-page .radius{
    margin-top:2px !important;
    padding:4px 4px 0 !important;
  }

  .pd-final-page .radius input{
    margin-top:4px !important;
  }

  .pd-final-page .categories{
    margin-top:0 !important;
    padding:1px 2px 2px !important;
  }

  .pd-final-page .categories .cat{
    min-height:35px !important;
    padding:0 9px !important;
  }

  .pd-final-page .pd-category-dots,
  .pd-category-dots{
    min-height:9px !important;
    margin-top:0 !important;
    margin-bottom:0 !important;
  }

  .pd-final-page .results-head{
    min-height:43px !important;
    margin-top:2px !important;
    padding-top:3px !important;
  }

  .pd-final-page .sort{
    min-height:36px !important;
  }

  .pd-final-page .status{
    min-height:0 !important;
    margin:0 !important;
    font-size:11px !important;
    line-height:1.15 !important;
  }

  .pd-final-page .pd-final-results-layout{
    margin-top:0 !important;
    gap:6px !important;
  }

  .pd-final-page .map-shell,
  .pd-final-page #map,
  .pd-final-page #cards > .card:first-child{
    min-height:250px !important;
    height:250px !important;
  }

  .pd-final-page #cards .card-bg,
  .pd-final-page #cards .card-photo{
    height:92px !important;
    flex-basis:92px !important;
  }

  .pd-final-page #cards .card-body{
    gap:4px !important;
    padding:6px !important;
  }

  .pd-final-page #cards .card h2{
    font-size:clamp(12px,3vw,16px) !important;
    line-height:1.05 !important;
  }

  .pd-final-page #cards .address,
  .pd-final-page #cards .meta{
    font-size:9px !important;
    line-height:1.15 !important;
  }
}

@media(max-width:390px){
  .pd-final-page .map-shell,
  .pd-final-page #map,
  .pd-final-page #cards > .card:first-child{
    min-height:235px !important;
    height:235px !important;
  }
}
</style>

<script id="pd-map-category-carousel">
(()=>{
  function initializeCategoryCarousel(){
    const categories=document.querySelector(".pd-final-page .categories");
    if(!categories || categories.dataset.carouselReady==="true")return;

    categories.dataset.carouselReady="true";

    const dots=document.createElement("div");
    dots.className="pd-category-dots";
    dots.setAttribute("aria-label","Category pages");

    const buttons=[];

    for(let index=0;index<3;index++){
      const dot=document.createElement("button");
      dot.type="button";
      dot.setAttribute("aria-label",String(index+1)+" / 3");
      dot.setAttribute("aria-current",index===0?"true":"false");
      dot.addEventListener("click",()=>{
        const maxScroll=Math.max(0,categories.scrollWidth-categories.clientWidth);
        categories.scrollTo({
          left:maxScroll*(index/2),
          behavior:"smooth"
        });
      });
      dots.appendChild(dot);
      buttons.push(dot);
    }

    categories.insertAdjacentElement("afterend",dots);

    function updateDots(){
      const maxScroll=Math.max(1,categories.scrollWidth-categories.clientWidth);
      const position=Math.min(2,Math.round((categories.scrollLeft/maxScroll)*2));

      buttons.forEach((button,index)=>{
        button.setAttribute("aria-current",index===position?"true":"false");
      });

      dots.hidden=categories.scrollWidth<=categories.clientWidth+4;
    }

    categories.addEventListener("scroll",updateDots,{passive:true});
    window.addEventListener("resize",updateDots);
    new ResizeObserver(updateDots).observe(categories);
    updateDots();
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",initializeCategoryCarousel,{once:true});
  }else{
    initializeCategoryCarousel();
  }
})();
</script>
<script id="pd-discovery-filter-enhancements">
"use strict";
(()=>{
  const translations={
    en:{nearbyToMe:"Nearby to me",catBarber:"Barber shops",catBeauty:"Beauty salons",policyFilterLabel:"Pet policy",policyAll:"All",policyAllowed:"Allowed",policyUnknownPartial:"Not confirmed / partial",policyProhibited:"Pets not allowed"},
    uk:{nearbyToMe:"Поруч зі мною",catBarber:"Барбершопи",catBeauty:"Салони краси",policyFilterLabel:"Правила для тварин",policyAll:"Усі",policyAllowed:"Дозволено",policyUnknownPartial:"Не підтверджено / частково",policyProhibited:"Тварин не дозволено"},
    ru:{nearbyToMe:"Ближайшие ко мне",catBarber:"Барбершопы",catBeauty:"Салоны красоты",policyFilterLabel:"Правила для животных",policyAll:"Все",policyAllowed:"Разрешено",policyUnknownPartial:"Не подтверждено / частично",policyProhibited:"Животных не пускают"},
    fr:{nearbyToMe:"Près de moi",catBarber:"Barbiers",catBeauty:"Instituts de beauté",policyFilterLabel:"Animaux",policyAll:"Tous",policyAllowed:"Autorisés",policyUnknownPartial:"Non confirmé / partiel",policyProhibited:"Animaux interdits"},
    de:{nearbyToMe:"In meiner Nähe",catBarber:"Barbershops",catBeauty:"Schönheitssalons",policyFilterLabel:"Haustiere",policyAll:"Alle",policyAllowed:"Erlaubt",policyUnknownPartial:"Unbestätigt / teilweise",policyProhibited:"Haustiere verboten"},
    es:{nearbyToMe:"Cerca de mí",catBarber:"Barberías",catBeauty:"Salones de belleza",policyFilterLabel:"Mascotas",policyAll:"Todos",policyAllowed:"Permitidas",policyUnknownPartial:"Sin confirmar / parcial",policyProhibited:"No se admiten mascotas"},
    it:{nearbyToMe:"Vicino a me",catBarber:"Barbieri",catBeauty:"Centri estetici",policyFilterLabel:"Animali",policyAll:"Tutti",policyAllowed:"Ammessi",policyUnknownPartial:"Non confermato / parziale",policyProhibited:"Animali non ammessi"},
    pt:{nearbyToMe:"Perto de mim",catBarber:"Barbearias",catBeauty:"Salões de beleza",policyFilterLabel:"Animais",policyAll:"Todos",policyAllowed:"Permitidos",policyUnknownPartial:"Não confirmado / parcial",policyProhibited:"Animais não permitidos"},
    nl:{nearbyToMe:"Dicht bij mij",catBarber:"Barbershops",catBeauty:"Schoonheidssalons",policyFilterLabel:"Huisdieren",policyAll:"Alle",policyAllowed:"Toegestaan",policyUnknownPartial:"Niet bevestigd / gedeeltelijk",policyProhibited:"Huisdieren niet toegestaan"},
    pl:{nearbyToMe:"Blisko mnie",catBarber:"Barberzy",catBeauty:"Salony urody",policyFilterLabel:"Zwierzęta",policyAll:"Wszystkie",policyAllowed:"Dozwolone",policyUnknownPartial:"Niepotwierdzone / częściowo",policyProhibited:"Zwierzęta niedozwolone"},
    cs:{nearbyToMe:"Blízko mě",catBarber:"Barbershopy",catBeauty:"Kosmetické salony",policyFilterLabel:"Zvířata",policyAll:"Vše",policyAllowed:"Povolena",policyUnknownPartial:"Nepotvrzeno / částečně",policyProhibited:"Zvířata nejsou povolena"},
    sk:{nearbyToMe:"Blízko mňa",catBarber:"Barbershopy",catBeauty:"Salóny krásy",policyFilterLabel:"Zvieratá",policyAll:"Všetko",policyAllowed:"Povolené",policyUnknownPartial:"Nepotvrdené / čiastočne",policyProhibited:"Zvieratá nie sú povolené"},
    hu:{nearbyToMe:"A közelemben",catBarber:"Barbershopok",catBeauty:"Szépségszalonok",policyFilterLabel:"Háziállatok",policyAll:"Mind",policyAllowed:"Engedélyezett",policyUnknownPartial:"Nem megerősített / részleges",policyProhibited:"Háziállat nem engedélyezett"},
    ro:{nearbyToMe:"Lângă mine",catBarber:"Frizerii pentru bărbați",catBeauty:"Saloane de înfrumusețare",policyFilterLabel:"Animale",policyAll:"Toate",policyAllowed:"Permise",policyUnknownPartial:"Neconfirmat / parțial",policyProhibited:"Animalele nu sunt permise"},
    bg:{nearbyToMe:"Близо до мен",catBarber:"Бръснарници",catBeauty:"Салони за красота",policyFilterLabel:"Домашни любимци",policyAll:"Всички",policyAllowed:"Разрешени",policyUnknownPartial:"Непотвърдено / частично",policyProhibited:"Домашни любимци не се допускат"},
    el:{nearbyToMe:"Κοντά μου",catBarber:"Κουρεία",catBeauty:"Κέντρα αισθητικής",policyFilterLabel:"Κατοικίδια",policyAll:"Όλα",policyAllowed:"Επιτρέπονται",policyUnknownPartial:"Μη επιβεβαιωμένο / μερικώς",policyProhibited:"Δεν επιτρέπονται κατοικίδια"},
    sv:{nearbyToMe:"Nära mig",catBarber:"Barberare",catBeauty:"Skönhetssalonger",policyFilterLabel:"Husdjur",policyAll:"Alla",policyAllowed:"Tillåtna",policyUnknownPartial:"Obekräftat / delvis",policyProhibited:"Husdjur är inte tillåtna"},
    da:{nearbyToMe:"Tæt på mig",catBarber:"Barbershops",catBeauty:"Skønhedssaloner",policyFilterLabel:"Kæledyr",policyAll:"Alle",policyAllowed:"Tilladt",policyUnknownPartial:"Ikke bekræftet / delvist",policyProhibited:"Kæledyr er ikke tilladt"},
    no:{nearbyToMe:"Nær meg",catBarber:"Barbersalonger",catBeauty:"Skjønnhetssalonger",policyFilterLabel:"Kjæledyr",policyAll:"Alle",policyAllowed:"Tillatt",policyUnknownPartial:"Ikke bekreftet / delvis",policyProhibited:"Kjæledyr er ikke tillatt"},
    fi:{nearbyToMe:"Lähellä minua",catBarber:"Parturit",catBeauty:"Kauneushoitolat",policyFilterLabel:"Lemmikit",policyAll:"Kaikki",policyAllowed:"Sallittu",policyUnknownPartial:"Ei vahvistettu / osittain",policyProhibited:"Lemmikit eivät ole sallittuja"},
    tr:{nearbyToMe:"Yakınımda",catBarber:"Berberler",catBeauty:"Güzellik salonları",policyFilterLabel:"Evcil hayvanlar",policyAll:"Tümü",policyAllowed:"İzin veriliyor",policyUnknownPartial:"Doğrulanmadı / kısmen",policyProhibited:"Evcil hayvanlara izin verilmiyor"},
    ar:{nearbyToMe:"بالقرب مني",catBarber:"صالونات حلاقة رجالية",catBeauty:"صالونات التجميل",policyFilterLabel:"الحيوانات الأليفة",policyAll:"الكل",policyAllowed:"مسموح",policyUnknownPartial:"غير مؤكد / مسموح جزئياً",policyProhibited:"الحيوانات الأليفة غير مسموح بها"},
    hi:{nearbyToMe:"मेरे पास",catBarber:"पुरुषों के बार्बरशॉप",catBeauty:"ब्यूटी सैलून",policyFilterLabel:"पालतू जानवर",policyAll:"सभी",policyAllowed:"अनुमति है",policyUnknownPartial:"पुष्टि नहीं / आंशिक",policyProhibited:"पालतू जानवरों की अनुमति नहीं"}
  };

  Object.entries(translations).forEach(([code,values])=>{
    if(TEXT[code])Object.assign(TEXT[code],values);
  });

  const previousNormCat=normCat;
  normCat=function(value){
    const text=String(value||"").toLowerCase().replaceAll("_"," ");
    if(/\b(barber|barbershop|barber shop|barbering)\b/.test(text))return"barber";
    if(/\b(beauty|hairdresser|hair salon|spa|cosmetology|cosmetic|nail salon|massage|tanning)\b/.test(text)||text.includes("service.beauty")||text.includes("leisure.spa"))return"beauty";
    return previousNormCat(value);
  };

  const previousCatLabel=catLabel;
  catLabel=function(category){
    if(category==="barber")return t("catBarber");
    if(category==="beauty")return t("catBeauty");
    return previousCatLabel(category);
  };

  const previousCategoryIcon=categoryIcon;
  categoryIcon=function(category){
    if(category==="barber")return"✂";
    if(category==="beauty")return"✦";
    return previousCategoryIcon(category);
  };

  osmQuery=function(){
    const around=`(around:${Math.round(radius*1000)},${center.lat},${center.lng})`;
    const q={
      cafe:[`nwr["amenity"="cafe"]${around};`],
      restaurant:[`nwr["amenity"="restaurant"]${around};`],
      pub:[`nwr["amenity"="pub"]${around};`,`nwr["amenity"="bar"]${around};`],
      pizzeria:[`nwr["amenity"="restaurant"]["cuisine"~"pizza",i]${around};`],
      hotel:[`nwr["tourism"~"^(hotel|guest_house|hostel|motel|apartment|camp_site|caravan_site)$"]${around};`],
      park:[`nwr["leisure"="dog_park"]${around};`,`nwr["leisure"="park"]${around};`],
      beach:[`nwr["natural"="beach"]${around};`,`nwr["leisure"="beach_resort"]${around};`],
      veterinary:[`nwr["amenity"="veterinary"]${around};`],
      "pet-shop":[`nwr["shop"="pet"]${around};`],
      grooming:[`nwr["shop"="pet_grooming"]${around};`],
      barber:[`nwr["shop"="barber"]${around};`,`nwr["shop"="hairdresser"]["hairdresser"="barber"]${around};`],
      beauty:[`nwr["shop"~"^(hairdresser|beauty|cosmetics|massage|nail_salon)$"]${around};`,`nwr["leisure"="spa"]${around};`,`nwr["healthcare"="cosmetic"]${around};`],
      events:[`nwr["amenity"="events_venue"]${around};`]
    };
    const lines=cat==="all"?Object.values(q).flat():(q[cat]||[]);
    return lines.length?`[out:json][timeout:20];(${lines.join("")});out center tags;`:"";
  };

  normOsm=function(element){
    const tags=element.tags||{};
    const lat=num(element.lat??element.center?.lat);
    const lng=num(element.lon??element.center?.lon);
    if(lat===null||lng===null)return null;
    const rawCategory=tags.shop==="barber"||tags.hairdresser==="barber"?"barber":
      tags.amenity||tags.tourism||tags.leisure||tags.natural||tags.shop||tags.healthcare;
    let category=normCat(rawCategory);
    if(String(tags.cuisine||"").toLowerCase().includes("pizza"))category="pizzeria";
    if(tags.amenity==="pub"||tags.amenity==="bar")category="pub";
    if(tags.shop==="pet_grooming")category="grooming";
    const dog=String(tags.dog||tags.dogs||tags["dog:access"]||tags["access:dog"]||tags.pets||tags.pet||"").toLowerCase().trim();
    const explicitlyNo=["no","not_allowed","forbidden","private"].includes(dog);
    const explicitlyYes=["yes","leashed","designated","permissive","outside","limited","conditional","customers","allowed"].includes(dog);
    const notes=[tags.note,tags.description,tags["dog:conditional"],tags["access:conditional"]].filter(Boolean).join(" ").toLowerCase();
    const textSaysNo=/\b(no dogs|dogs prohibited|dogs not allowed|no pets|pets not allowed)\b/.test(notes);
    const textSaysYes=/\b(dogs welcome|dogs allowed|pet friendly|pets welcome)\b/.test(notes);
    const intrinsic=category==="veterinary"||category==="pet-shop"||category==="grooming"||tags.leisure==="dog_park";
    const allowsDogs=explicitlyNo||textSaysNo?false:explicitlyYes||textSaysYes||intrinsic?true:null;
    return norm({
      providerId:`osm-${element.type}-${element.id}`,
      name:tags.name||tags.brand||"Place",
      address:[tags["addr:housenumber"],tags["addr:street"],tags["addr:city"],tags["addr:postcode"]].filter(Boolean).join(" "),
      category,lat,lng,
      website:tags.website||tags["contact:website"],
      phone:tags.phone||tags["contact:phone"],
      photo:tags.image||tags.wikimedia_commons||"",
      allowsDogs
    },"osm",category);
  };

  merge=function(groups){
    const result=new Map();
    groups.flat().filter(Boolean).forEach(raw=>{
      const place=withDist(raw);
      if(!place||place.distance>radius+1)return;
      const identity=localKey(place);
      const existing=result.get(identity);
      if(!existing){result.set(identity,place);return;}
      const photoFirst=photoFor(existing)?existing:place;
      const other=photoFirst===existing?place:existing;
      result.set(identity,{
        ...other,...photoFirst,
        photo:photoFirst.photo||other.photo||"",
        photos:photoFirst.photos?.length?photoFirst.photos:other.photos||[],
        website:photoFirst.website||other.website||"",
        phone:photoFirst.phone||other.phone||"",
        allowsDogs:existing.allowsDogs===false||place.allowsDogs===false?false:
          existing.allowsDogs===true||place.allowsDogs===true?true:null,
        distance:Math.min(existing.distance??999999,place.distance??999999)
      });
    });
    return[...result.values()];
  };

  policyInfo=function(place){
    if(place.allowsDogs===false)return{confirmed:false,value:"prohibited",text:t("policyProhibited")};
    const shared=communityPolicy(place);
    if(shared){
      if(shared.inside&&shared.outside)return{confirmed:true,value:"inside_outside",text:t("insideOutside")};
      if(shared.inside)return{confirmed:true,value:"inside",text:t("inside")};
      if(shared.outside)return{confirmed:true,value:"outside",text:t("outside")};
    }
    if(place.allowsDogs===true)return{confirmed:true,value:"confirmed",text:t("policyConfirmed")};
    return{confirmed:false,value:"unknown",text:t("policyUnknown")};
  };

  let selectedPolicy="all";
  const previousCurrent=current;
  current=function(){
    let list=previousCurrent();
    list=list.filter(place=>{
      const value=policyInfo(place).value;
      if(selectedPolicy==="allowed")return["confirmed","inside","inside_outside"].includes(value);
      if(selectedPolicy==="unknown")return["unknown","outside"].includes(value);
      if(selectedPolicy==="prohibited")return value==="prohibited";
      return true;
    });
    const mode=document.getElementById("sort")?.value||"distance";
    list.sort((a,b)=>{
      if(mode==="rating"){
        const rating=(b.rating||0)-(a.rating||0);
        if(rating)return rating;
      }
      return(a.distance??999999)-(b.distance??999999);
    });
    return list;
  };

  const policyFilters=document.getElementById("petPolicyFilters");
  policyFilters?.querySelectorAll("[data-policy-filter]").forEach(button=>{
    button.addEventListener("click",()=>{
      selectedPolicy=button.dataset.policyFilter||"all";
      policyFilters.querySelectorAll("[data-policy-filter]").forEach(item=>{
        const active=item===button;
        item.classList.toggle("active",active);
        item.setAttribute("aria-pressed",String(active));
      });
      render();
    });
  });

  document.getElementById("nearbyFilter")?.addEventListener("click",async event=>{
    const button=event.currentTarget;
    const success=await locate(true);
    button.setAttribute("aria-pressed",String(success));
  });

  const locationInput=document.getElementById("locationInput");
  locationInput?.addEventListener("input",()=>{
    document.getElementById("nearbyFilter")?.setAttribute("aria-pressed","false");
  });

  applyLang();
})();
</script>

<style id="pd-approved-card-finish">
/* Final card touches: keep the approved status frame and thin black photo inset. */
main.page.pd-final-page #cards .card.pd-venue-card{
  box-sizing:border-box!important;
}
main.page.pd-final-page #cards .card.pd-venue-card .pd-card-media{
  border:1.5px solid #111!important;
}
@media(max-width:600px){
  main.page.pd-final-page #cards .card.pd-venue-card .actions button,
  main.page.pd-final-page #cards .card.pd-venue-card .pd-vote-btn{
    min-height:44px!important;
    height:auto!important;
    padding:5px 5px!important;
    line-height:1.1!important;
  }
}
</style>
<script id="pd-popularity-sort">
(()=>{
  const sort=document.getElementById("sort");
  if(!sort || sort.querySelector('option[value="popular"]')?.dataset.labelReady==="true") return;
  const option=sort.querySelector('option[value="popular"]');
  if(!option) return;

  const labels={
    en:"Most popular",uk:"Найпопулярніші",ru:"Самые популярные",
    fr:"Les plus populaires",de:"Am beliebtesten",es:"Más populares",
    it:"Più popolari",pt:"Mais populares",nl:"Populairste",
    pl:"Najpopularniejsze",cs:"Nejoblíbenější",sk:"Najobľúbenejšie",
    hu:"Legnépszerűbbek",ro:"Cele mai populare",bg:"Най-популярни",
    el:"Δημοφιλέστερα",sv:"Populärast",da:"Mest populære",
    no:"Mest populære",fi:"Suosituimmat",tr:"En popüler",
    ar:"الأكثر شعبية",hi:"सबसे लोकप्रिय"
  };
  option.dataset.labelReady="true";

  function updateLabel(){
    const language=(document.documentElement.lang||"en").toLowerCase().split("-")[0];
    option.textContent=labels[language]||labels.en;
  }
  updateLabel();
  window.addEventListener("petsdogue:languagechange",updateLabel);

  const baseCurrent=window.current;
  if(typeof baseCurrent!=="function") return;
  window.current=function(){
    const list=baseCurrent.apply(this,arguments);
    if(sort.value!=="popular") return list;
    const positiveVotes=place=>{
      try{
        const summary=typeof pdVoteInfo==="function"?pdVoteInfo(place):null;
        return Number(summary?.yes)||0;
      }catch{
        return 0;
      }
    };
    list.sort((a,b)=>
      positiveVotes(b)-positiveVotes(a) ||
      (Number(b.rating)||0)-(Number(a.rating)||0) ||
      ((a.distance??999999)-(b.distance??999999))
    );
    return list;
  };
})();
</script>
</body>
</html>


