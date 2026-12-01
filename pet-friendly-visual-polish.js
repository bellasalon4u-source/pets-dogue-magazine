(function(){
  "use strict";

  if(window.__pdVisualPolish20261201) return;
  window.__pdVisualPolish20261201 = true;

  const translations = {
    en:{all:"All venues",pet:"Pet-friendly only"},
    uk:{all:"Усі заклади",pet:"Лише pet-friendly"},
    ru:{all:"Все заведения",pet:"Только pet-friendly"},
    fr:{all:"Tous les lieux",pet:"Pet-friendly uniquement"},
    de:{all:"Alle Orte",pet:"Nur pet-friendly"},
    es:{all:"Todos los lugares",pet:"Solo pet-friendly"},
    it:{all:"Tutti i luoghi",pet:"Solo pet-friendly"},
    pt:{all:"Todos os locais",pet:"Apenas pet-friendly"},
    nl:{all:"Alle locaties",pet:"Alleen pet-friendly"},
    pl:{all:"Wszystkie miejsca",pet:"Tylko pet-friendly"},
    cs:{all:"Všechna místa",pet:"Pouze pet-friendly"},
    sk:{all:"Všetky miesta",pet:"Iba pet-friendly"},
    hu:{all:"Minden hely",pet:"Csak pet-friendly"},
    ro:{all:"Toate locurile",pet:"Doar pet-friendly"},
    bg:{all:"Всички места",pet:"Само pet-friendly"},
    el:{all:"Όλα τα μέρη",pet:"Μόνο pet-friendly"},
    sv:{all:"Alla platser",pet:"Endast pet-friendly"},
    da:{all:"Alle steder",pet:"Kun pet-friendly"},
    no:{all:"Alle steder",pet:"Kun pet-friendly"},
    fi:{all:"Kaikki paikat",pet:"Vain pet-friendly"},
    tr:{all:"Tüm mekanlar",pet:"Yalnızca pet-friendly"},
    ar:{all:"كل الأماكن",pet:"الأماكن الصديقة للحيوانات فقط"},
    hi:{all:"सभी जगहें",pet:"केवल pet-friendly"}
  };

  const aliases = {ua:"uk",cz:"cs",gr:"el",se:"sv",dk:"da"};

  function language(){
    const raw = String(document.documentElement.lang || "en")
      .toLowerCase()
      .split("-")[0];
    return aliases[raw] || raw;
  }

  function labels(){
    return translations[language()] || translations.en;
  }

  function addFilterOptions(){
    const select = document.getElementById("sort");
    if(!select) return;

    const text = labels();

    let allOption = select.querySelector('[value="__pd_all_venues"]');
    if(!allOption){
      allOption = document.createElement("option");
      allOption.value = "__pd_all_venues";
      allOption.dataset.pdFilterOption = "all";
      select.appendChild(allOption);
    }
    allOption.textContent = text.all;

    let petOption = select.querySelector('[value="__pd_pet_friendly"]');
    if(!petOption){
      petOption = document.createElement("option");
      petOption.value = "__pd_pet_friendly";
      petOption.dataset.pdFilterOption = "pet";
      select.appendChild(petOption);
    }
    petOption.textContent = text.pet;

    if(select.dataset.pdFilterOptionsReady !== "true"){
      select.dataset.pdFilterOptionsReady = "true";

      select.addEventListener("change", event=>{
        const value = event.currentTarget.value;
        if(value !== "__pd_all_venues" && value !== "__pd_pet_friendly") return;

        const policy = value === "__pd_pet_friendly" ? "allowed" : "all";
        const filter = document.querySelector(
          `#petPolicyFilters [data-policy-filter="${policy}"]`
        );

        if(filter && !filter.classList.contains("active")){
          filter.click();
        }
      });
    }

    select.dispatchEvent(new Event("change", {bubbles:true}));
  }

  function updatePolicyLabels(){
    const text = labels();
    const allButton = document.querySelector(
      '#petPolicyFilters [data-policy-filter="all"]'
    );
    const petButton = document.querySelector(
      '#petPolicyFilters [data-policy-filter="allowed"]'
    );

    if(allButton) allButton.textContent = text.all;
    if(petButton) petButton.textContent = text.pet;

    addFilterOptions();
  }

  function updateAddButtons(){
    const activeCategory = document.querySelector(
      ".categories .cat.active[data-cat]"
    )?.dataset.cat;

    const eventsSelected = activeCategory === "events";

    ["addTop","addMap"].forEach(id=>{
      const button = document.getElementById(id);
      if(button) button.hidden = !eventsSelected;
    });
  }

  function updateCardIcons(){
    document.querySelectorAll("#cards .pd-venue-card .actions [data-route]")
      .forEach(button=>button.classList.add("pd-polish-route-action"));

    document.querySelectorAll("#cards .pd-venue-card .actions [data-site]")
      .forEach(button=>{
        const isGoogleMaps = /google maps/i.test(button.textContent || "");
        button.classList.toggle("pd-polish-maps-action", isGoogleMaps);
      });
  }

  function install(){
    if(!document.getElementById("pd-visual-polish-style-20261201")){
      const style = document.createElement("style");
      style.id = "pd-visual-polish-style-20261201";
      style.textContent = `
        /* Page title: clear, bright red. */
        .pd-final-page .copy h1{
          color:#e51f3f!important;
        }

        /* Search input and location button use the available row width.
           Remove the duplicate green location caption; keep the radius. */
        .pd-final-page .search-row{
          grid-template-columns:minmax(0,1fr) 54px!important;
          gap:8px!important;
          width:100%!important;
        }
        .pd-final-page .search-row #addTop{
          display:none!important;
        }
        .pd-final-page .location-ok{
          display:none!important;
        }

        /* Brighter category outline; hide the three decorative page dots. */
        .pd-final-page .pd-compact-category > .pd-compact-trigger,
        .pd-final-page .pd-category-group-tab,
        .pd-final-page .pd-category-group-subfilter{
          border-color:#c99729!important;
        }
        .pd-final-page .pd-compact-category > .pd-compact-trigger{
          border-width:2px!important;
        }
        .pd-final-page .pd-category-dots{
          display:none!important;
        }

        /* Keep just the two requested policy choices. */
        #petPolicyFilters [data-policy-filter="unknown"],
        #petPolicyFilters [data-policy-filter="prohibited"]{
          display:none!important;
        }
        #petPolicyFilters .pet-policy-filter-label{
          color:#111!important;
          font-weight:900!important;
        }
        #petPolicyFilters [data-policy-filter="all"].active{
          background:#171717!important;
          border-color:#171717!important;
          color:#fff!important;
        }
        #petPolicyFilters [data-policy-filter="allowed"].active{
          background:#168443!important;
          border-color:#087238!important;
          color:#fff!important;
        }

        /* Smaller blue full-screen map control. Map and help panel layout stay intact. */
        .pd-final-page #mapFull.map-full{
          width:38px!important;
          height:38px!important;
          min-width:38px!important;
          min-height:38px!important;
          border-radius:11px!important;
          font-size:21px!important;
          box-shadow:0 3px 10px rgba(0,75,190,.3)!important;
        }

        /* Compact, vivid Yes / No controls on the place cards. */
        .pd-final-page #cards .pd-venue-card .pd-vote-btn{
          min-height:34px!important;
          height:34px!important;
          padding:0 7px!important;
          border-width:1.5px!important;
          border-radius:9px!important;
          font-size:11px!important;
        }
        .pd-final-page #
