(function () {
  "use strict";

  const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
  const CHECKOUT_ENDPOINT = "/api/create-marketplace-checkout";
  const VERIFY_ENDPOINT = "/api/verify-marketplace-payment";
  const LISTINGS_ENDPOINT = "/api/marketplace-listings";

  let checkoutInProgress = false;

  function getLanguage() {
    try {
      if (typeof window.currentLanguage === "function") {
        return window.currentLanguage();
      }
    } catch (error) {}

    return (
      document.documentElement.lang ||
      localStorage.getItem("pets_dogue_language") ||
      "en"
    );
  }

  function paymentText(key) {
    return (
      window.PetsDogueMarketplacePayment?.get(
        getLanguage(),
        key
      ) || key
    );
  }

  function loadPaymentTranslations() {
    if (window.PetsDogueMarketplacePayment) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const existing = document.querySelector(
        'script[data-marketplace-payment-i18n="true"]'
      );

      if (existing) {
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = "/i18n/marketplace-payment.js?v=1";
      script.async = true;
      script.dataset.marketplacePaymentI18n = "true";
      script.onload = resolve;
      script.onerror = reject;

      document.head.appendChild(script);
    });
  }

  function setCheckoutNote(message) {
    const note = document.getElementById("checkoutNote");

    if (note) {
      note.textContent = message;
    }
  }

  function showMessage(message) {
    window.alert(message);
  }

  function getFormValue(id) {
    return document.getElementById(id)?.value.trim() || "";
  }

  function loadImage(file) {
    if ("createImageBitmap" in window) {
      return window.createImageBitmap(file);
    }

    return new Promise((resolve, reject) => {
      const image = new Image();
      const objectUrl = URL.createObjectURL(file);

      image.onload = function () {
        URL.revokeObjectURL(objectUrl);
        resolve(image);
      };

      image.onerror = function () {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("The selected photo could not be opened."));
      };

      image.src = objectUrl;
    });
  }

  async function makeCompressedPhoto(file) {
    const image = await loadImage(file);
    let width = image.width;
    let height = image.height;

    if (!width || !height) {
      throw new Error("The selected photo could not be opened.");
    }

    const longestSide = Math.max(width, height);
    const maxSide = 1600;

    if (longestSide > maxSide) {
      const scale = maxSide / longestSide;
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Photo compression is not available.");
    }

    let dataUrl = "";

    for (let attempt = 0; attempt < 5; attempt += 1) {
      canvas.width = width;
      canvas.height = height;

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);

      const quality = [0.84, 0.76, 0.68, 0.60, 0.52][attempt];
      dataUrl = canvas.toDataURL("image/jpeg", quality);

      const base64 = dataUrl.split(",")[1] || "";
      const approximateBytes = Math.floor(
        (base64.length * 3) / 4
      );

      if (approximateBytes <= MAX_IMAGE_BYTES) {
        break;
      }

      width = Math.round(width * 0.8);
      height = Math.round(height * 0.8);
    }

    if (!dataUrl || dataUrl.length < 30) {
      throw new Error("The selected photo could not be prepared.");
    }

    const base64 = dataUrl.split(",")[1] || "";
    const approximateBytes = Math.floor(
      (base64.length * 3) / 4
    );

    if (approximateBytes > MAX_IMAGE_BYTES) {
      throw new Error("The photo must be smaller than 3 MB.");
    }

    if (typeof image.close === "function") {
      image.close();
    }

    return dataUrl;
  }

  async function postJson(endpoint, payload) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      cache: "no-store",
      body: JSON.stringify(payload)
    });

    let data = {};

    try {
      data = await response.json();
    } catch (error) {}

    if (!response.ok || data.ok === false) {
      throw new Error(data.error || "Request failed.");
    }

    return data;
  }

  function addPublishedListing(listing) {
    if (!listing || !listing.id) {
      return;
    }

    const alreadyVisible = [
      ...document.querySelectorAll(".listing-card")
    ].some(card => card.dataset.id === String(listing.id));

    if (alreadyVisible) {
      return;
    }

    if (typeof window.insertLocalListing !== "function") {
      return;
    }

    const safeListing = {
      ...listing,
      lat: listing.lat == null ? undefined : listing.lat,
      lng: listing.lng == null ? undefined : listing.lng
    };

    window.insertLocalListing(safeListing, true);

    if (typeof window.applyFilters === "function") {
      window.applyFilters();
    }
  }

  function clearPaymentReturnFromUrl() {
    const url = new URL(window.location.href);

    url.searchParams.delete("listing_payment");
    url.searchParams.delete("session_id");
    url.searchParams.delete("listing_id");

    window.history.replaceState(
      {},
      document.title,
      `${url.pathname}${url.search}${url.hash}`
    );
  }

  async function handlePaymentReturn() {
    const url = new URL(window.location.href);
    const paymentStatus = url.searchParams.get("listing_payment");

    if (!paymentStatus) {
      return;
    }

    if (paymentStatus === "cancelled") {
      clearPaymentReturnFromUrl();
      showMessage(paymentText("cancelled"));
      return;
    }

    if (paymentStatus !== "success") {
      clearPaymentReturnFromUrl();
      return;
    }

    const sessionId = url.searchParams.get("session_id");

    if (!sessionId) {
      clearPaymentReturnFromUrl();
      showMessage(paymentText("paymentError"));
      return;
    }

    setCheckoutNote(paymentText("verifying"));

    try {
      const result = await postJson(VERIFY_ENDPOINT, {
        sessionId
      });

      clearPaymentReturnFromUrl();

      if (
        result.verified === true &&
        result.published === true &&
        result.listing
      ) {
        addPublishedListing(result.listing);
        showMessage(paymentText("published"));
        return;
      }

      showMessage(paymentText("notPaid"));
    } catch (error) {
      clearPaymentReturnFromUrl();
      showMessage(paymentText("paymentError"));
    }
  }

  async function loadPublishedListings() {
    try {
      const response = await fetch(
        `${LISTINGS_ENDPOINT}?limit=50`,
        {
          method: "GET",
          headers: {
            Accept: "application/json"
          },
          cache: "no-store"
        }
      );

      if (!response.ok) {
        throw new Error("Listings could not be loaded.");
      }

      const result = await response.json();

      if (!result.ok || !Array.isArray(result.items)) {
        throw new Error("Listings could not be loaded.");
      }

      result.items.forEach(addPublishedListing);
    } catch (error) {
      setCheckoutNote(paymentText("loadError"));
    }
  }

  async function startCheckout() {
    if (checkoutInProgress) {
      return;
    }

    const title = getFormValue("newTitle");
    const location = getFormValue("newLocation");
    const contact = getFormValue("newContact");
    const photo = document.getElementById("newPhoto")?.files?.[0];

    if (!title || !location || !contact || !photo) {
      const requiredMessage =
        typeof window.ui === "function"
          ? window.ui("required")
          : "Please complete the required fields and add a photo.";

      showMessage(requiredMessage);
      return;
    }

    checkoutInProgress = true;

    const submitButton = document.querySelector(
      ".form-submit"
    );

    if (submitButton) {
      submitButton.disabled = true;
    }

    setCheckoutNote(paymentText("starting"));

    try {
      await loadPaymentTranslations();

      const imageDataUrl = await makeCompressedPhoto(photo);

      const result = await postJson(CHECKOUT_ENDPOINT, {
        listingType: getFormValue("newType"),
        animalType: getFormValue("newAnimal"),
        title,
        breed: getFormValue("newBreed"),
        location,
        price: getFormValue("newPrice") || "CONTACT",
        description: getFormValue("newDescription"),
        contact,
        language: getLanguage(),
        imageDataUrl
      });

      if (
        !result.checkoutUrl ||
        !/^https:\/\/.+/i.test(result.checkoutUrl)
      ) {
        throw new Error("Secure checkout link was not returned.");
      }

      window.location.assign(result.checkoutUrl);
    } catch (error) {
      setCheckoutNote(paymentText("fee"));
      showMessage(paymentText("paymentError"));

      checkoutInProgress = false;

      if (submitButton) {
        submitButton.disabled = false;
      }
    }
  }

  window.createLocalListing = startCheckout;

  async function initialiseMarketplacePayment() {
    try {
      await loadPaymentTranslations();
    } catch (error) {
      // The payment flow keeps an English fallback if translations fail.
    }

    setCheckoutNote(paymentText("fee"));

    await handlePaymentReturn();
    await loadPublishedListings();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialiseMarketplacePayment,
      { once: true }
    );
  } else {
    initialiseMarketplacePayment();
  }
})();
