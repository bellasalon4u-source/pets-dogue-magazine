(function () {
  "use strict";

  const translations = {
    en: {
      fee: "One-time publishing fee: £1. Your listing appears after payment is confirmed.",
      starting: "Opening secure payment…",
      verifying: "Confirming your payment…",
      published: "Payment confirmed. Your listing is now published.",
      notPaid: "Payment is not confirmed yet. Your listing has not been published.",
      cancelled: "Payment cancelled. Your listing has not been published.",
      paymentError: "We could not start or confirm the payment. Your listing has not been published. Please try again.",
      loadError: "Published listings could not be loaded. Please try again."
    },

    uk: {
      fee: "Разова плата за публікацію: £1. Оголошення з’явиться після підтвердження оплати.",
      starting: "Відкриваємо захищену оплату…",
      verifying: "Підтверджуємо оплату…",
      published: "Оплату підтверджено. Оголошення опубліковано.",
      notPaid: "Оплату ще не підтверджено. Оголошення не опубліковано.",
      cancelled: "Оплату скасовано. Оголошення не опубліковано.",
      paymentError: "Не вдалося почати або підтвердити оплату. Оголошення не опубліковано. Спробуйте ще раз.",
      loadError: "Не вдалося завантажити опубліковані оголошення. Спробуйте ще раз."
    },

    ru: {
      fee: "Разовая плата за публикацию: £1. Объявление появится после подтверждения оплаты.",
      starting: "Открываем безопасную оплату…",
      verifying: "Подтверждаем оплату…",
      published: "Оплата подтверждена. Объявление опубликовано.",
      notPaid: "Оплата пока не подтверждена. Объявление не опубликовано.",
      cancelled: "Оплата отменена. Объявление не опубликовано.",
      paymentError: "Не удалось начать или подтвердить оплату. Объявление не опубликовано. Попробуйте ещё раз.",
      loadError: "Не удалось загрузить опубликованные объявления. Попробуйте ещё раз."
    },

    fr: {
      fee: "Frais de publication uniques : £1. Votre annonce sera publiée après confirmation du paiement.",
      starting: "Ouverture du paiement sécurisé…",
      verifying: "Confirmation de votre paiement…",
      published: "Paiement confirmé. Votre annonce est publiée.",
      notPaid: "Le paiement n’est pas encore confirmé. Votre annonce n’a pas été publiée.",
      cancelled: "Paiement annulé. Votre annonce n’a pas été publiée.",
      paymentError: "Impossible de démarrer ou de confirmer le paiement. Votre annonce n’a pas été publiée. Réessayez.",
      loadError: "Impossible de charger les annonces publiées. Réessayez."
    },

    de: {
      fee: "Einmalige Veröffentlichungsgebühr: £1. Ihre Anzeige erscheint nach bestätigter Zahlung.",
      starting: "Sichere Zahlung wird geöffnet…",
      verifying: "Zahlung wird bestätigt…",
      published: "Zahlung bestätigt. Ihre Anzeige ist jetzt veröffentlicht.",
      notPaid: "Die Zahlung ist noch nicht bestätigt. Ihre Anzeige wurde nicht veröffentlicht.",
      cancelled: "Zahlung abgebrochen. Ihre Anzeige wurde nicht veröffentlicht.",
      paymentError: "Die Zahlung konnte nicht gestartet oder bestätigt werden. Ihre Anzeige wurde nicht veröffentlicht. Bitte versuchen Sie es erneut.",
      loadError: "Veröffentlichte Anzeigen konnten nicht geladen werden. Bitte versuchen Sie es erneut."
    },

    es: {
      fee: "Tarifa única de publicación: £1. El anuncio aparecerá cuando se confirme el pago.",
      starting: "Abriendo el pago seguro…",
      verifying: "Confirmando el pago…",
      published: "Pago confirmado. Tu anuncio ya está publicado.",
      notPaid: "El pago aún no está confirmado. El anuncio no se ha publicado.",
      cancelled: "Pago cancelado. El anuncio no se ha publicado.",
      paymentError: "No se pudo iniciar o confirmar el pago. El anuncio no se ha publicado. Inténtalo de nuevo.",
      loadError: "No se pudieron cargar los anuncios publicados. Inténtalo de nuevo."
    },

    it: {
      fee: "Costo una tantum di pubblicazione: £1. L’annuncio apparirà dopo la conferma del pagamento.",
      starting: "Apertura del pagamento sicuro…",
      verifying: "Conferma del pagamento…",
      published: "Pagamento confermato. Il tuo annuncio è stato pubblicato.",
      notPaid: "Il pagamento non è ancora confermato. L’annuncio non è stato pubblicato.",
      cancelled: "Pagamento annullato. L’annuncio non è stato pubblicato.",
      paymentError: "Non è stato possibile avviare o confermare il pagamento. L’annuncio non è stato pubblicato. Riprova.",
      loadError: "Non è stato possibile caricare gli annunci pubblicati. Riprova."
    },

    pt: {
      fee: "Taxa única de publicação: £1. O anúncio será publicado após a confirmação do pagamento.",
      starting: "A abrir o pagamento seguro…",
      verifying: "A confirmar o pagamento…",
      published: "Pagamento confirmado. O seu anúncio foi publicado.",
      notPaid: "O pagamento ainda não foi confirmado. O anúncio não foi publicado.",
      cancelled: "Pagamento cancelado. O anúncio não foi publicado.",
      paymentError: "Não foi possível iniciar ou confirmar o pagamento. O anúncio não foi publicado. Tente novamente.",
      loadError: "Não foi possível carregar os anúncios publicados. Tente novamente."
    },

    nl: {
      fee: "Eenmalige plaatsingskosten: £1. Je advertentie verschijnt nadat de betaling is bevestigd.",
      starting: "Beveiligde betaling openen…",
      verifying: "Betaling bevestigen…",
      published: "Betaling bevestigd. Je advertentie is geplaatst.",
      notPaid: "De betaling is nog niet bevestigd. Je advertentie is niet geplaatst.",
      cancelled: "Betaling geannuleerd. Je advertentie is niet geplaatst.",
      paymentError: "De betaling kon niet worden gestart of bevestigd. Je advertentie is niet geplaatst. Probeer het opnieuw.",
      loadError: "Geplaatste advertenties konden niet worden geladen. Probeer het opnieuw."
    },

    pl: {
      fee: "Jednorazowa opłata za publikację: £1. Ogłoszenie pojawi się po potwierdzeniu płatności.",
      starting: "Otwieranie bezpiecznej płatności…",
      verifying: "Potwierdzanie płatności…",
      published: "Płatność potwierdzona. Twoje ogłoszenie zostało opublikowane.",
      notPaid: "Płatność nie została jeszcze potwierdzona. Ogłoszenie nie zostało opublikowane.",
      cancelled: "Płatność anulowana. Ogłoszenie nie zostało opublikowane.",
      paymentError: "Nie udało się rozpocząć ani potwierdzić płatności. Ogłoszenie nie zostało opublikowane. Spróbuj ponownie.",
      loadError: "Nie udało się wczytać opublikowanych ogłoszeń. Spróbuj ponownie."
    },

    cs: {
      fee: "Jednorázový poplatek za zveřejnění: £1. Inzerát se zobrazí po potvrzení platby.",
      starting: "Otevírání bezpečné platby…",
      verifying: "Potvrzování platby…",
      published: "Platba potvrzena. Váš inzerát je zveřejněn.",
      notPaid: "Platba zatím nebyla potvrzena. Inzerát nebyl zveřejněn.",
      cancelled: "Platba zrušena. Inzerát nebyl zveřejněn.",
      paymentError: "Platbu se nepodařilo zahájit ani potvrdit. Inzerát nebyl zveřejněn. Zkuste to znovu.",
      loadError: "Nepodařilo se načíst zveřejněné inzeráty. Zkuste to znovu."
    },

    sk: {
      fee: "Jednorazový poplatok za zverejnenie: £1. Inzerát sa zobrazí po potvrdení platby.",
      starting: "Otvára sa bezpečná platba…",
      verifying: "Potvrdzuje sa platba…",
      published: "Platba je potvrdená. Váš inzerát bol zverejnený.",
      notPaid: "Platba zatiaľ nebola potvrdená. Inzerát nebol zverejnený.",
      cancelled: "Platba bola zrušená. Inzerát nebol zverejnený.",
      paymentError: "Platbu sa nepodarilo začať ani potvrdiť. Inzerát nebol zverejnený. Skúste to znova.",
      loadError: "Nepodarilo sa načítať zverejnené inzeráty. Skúste to znova."
    },

    hu: {
      fee: "Egyszeri közzétételi díj: £1. A hirdetés a fizetés megerősítése után jelenik meg.",
      starting: "Biztonságos fizetés megnyitása…",
      verifying: "Fizetés megerősítése…",
      published: "A fizetés megerősítve. A hirdetésed megjelent.",
      notPaid: "A fizetés megerősítése még nem történt meg. A hirdetés nem jelent meg.",
      cancelled: "A fizetés megszakítva. A hirdetés nem jelent meg.",
      paymentError: "A fizetést nem sikerült elindítani vagy megerősíteni. A hirdetés nem jelent meg. Próbáld újra.",
      loadError: "A közzétett hirdetések betöltése nem sikerült. Próbáld újra."
    },

    ro: {
      fee: "Taxă unică de publicare: £1. Anunțul va apărea după confirmarea plății.",
      starting: "Se deschide plata securizată…",
      verifying: "Se confirmă plata…",
      published: "Plata a fost confirmată. Anunțul tău a fost publicat.",
      notPaid: "Plata nu a fost încă confirmată. Anunțul nu a fost publicat.",
      cancelled: "Plata a fost anulată. Anunțul nu a fost publicat.",
      paymentError: "Plata nu a putut fi inițiată sau confirmată. Anunțul nu a fost publicat. Încearcă din nou.",
      loadError: "Anunțurile publicate nu au putut fi încărcate. Încearcă din nou."
    },

    bg: {
      fee: "Еднократна такса за публикуване: £1. Обявата ще се появи след потвърждение на плащането.",
      starting: "Отваряне на защитено плащане…",
      verifying: "Потвърждаване на плащането…",
      published: "Плащането е потвърдено. Обявата е публикувана.",
      notPaid: "Плащането все още не е потвърдено. Обявата не е публикувана.",
      cancelled: "Плащането е отменено. Обявата не е публикувана.",
      paymentError: "Плащането не можа да бъде започнато или потвърдено. Обявата не е публикувана. Опитайте отново.",
      loadError: "Публикуваните обяви не можаха да бъдат заредени. Опитайте отново."
    },

    el: {
      fee: "Εφάπαξ τέλος δημοσίευσης: £1. Η αγγελία θα εμφανιστεί μετά την επιβεβαίωση της πληρωμής.",
      starting: "Άνοιγμα ασφαλούς πληρωμής…",
      verifying: "Επιβεβαίωση πληρωμής…",
      published: "Η πληρωμή επιβεβαιώθηκε. Η αγγελία σας δημοσιεύτηκε.",
      notPaid: "Η πληρωμή δεν έχει επιβεβαιωθεί ακόμη. Η αγγελία δεν δημοσιεύτηκε.",
      cancelled: "Η πληρωμή ακυρώθηκε. Η αγγελία δεν δημοσιεύτηκε.",
      paymentError: "Δεν ήταν δυνατή η έναρξη ή η επιβεβαίωση της πληρωμής. Η αγγελία δεν δημοσιεύτηκε. Δοκιμάστε ξανά.",
      loadError: "Δεν ήταν δυνατή η φόρτωση των δημοσιευμένων αγγελιών. Δοκιμάστε ξανά."
    },

    sv: {
      fee: "Engångsavgift för publicering: £1. Annonsen visas när betalningen har bekräftats.",
      starting: "Öppnar säker betalning…",
      verifying: "Bekräftar betalningen…",
      published: "Betalningen är bekräftad. Din annons har publicerats.",
      notPaid: "Betalningen har inte bekräftats ännu. Annonsen har inte publicerats.",
      cancelled: "Betalningen avbröts. Annonsen har inte publicerats.",
      paymentError: "Det gick inte att starta eller bekräfta betalningen. Annonsen har inte publicerats. Försök igen.",
      loadError: "Det gick inte att läsa in publicerade annonser. Försök igen."
    },

    da: {
      fee: "Engangsgebyr for offentliggørelse: £1. Annoncen vises, når betalingen er bekræftet.",
      starting: "Åbner sikker betaling…",
      verifying: "Bekræfter betalingen…",
      published: "Betalingen er bekræftet. Din annonce er offentliggjort.",
      notPaid: "Betalingen er endnu ikke bekræftet. Annoncen er ikke offentliggjort.",
      cancelled: "Betalingen blev annulleret. Annoncen er ikke offentliggjort.",
      paymentError: "Betalingen kunne ikke startes eller bekræftes. Annoncen er ikke offentliggjort. Prøv igen.",
      loadError: "De offentliggjorte annoncer kunne ikke indlæses. Prøv igen."
    },

    no: {
      fee: "Engangsgebyr for publisering: £1. Annonsen vises når betalingen er bekreftet.",
      starting: "Åpner sikker betaling…",
      verifying: "Bekrefter betalingen…",
      published: "Betalingen er bekreftet. Annonsen din er publisert.",
      notPaid: "Betalingen er ikke bekreftet ennå. Annonsen er ikke publisert.",
      cancelled: "Betalingen ble avbrutt. Annonsen er ikke publisert.",
      paymentError: "Betalingen kunne ikke startes eller bekreftes. Annonsen er ikke publisert. Prøv igjen.",
      loadError: "Kunne ikke laste inn publiserte annonser. Prøv igjen."
    },

    fi: {
      fee: "Kertajulkaisumaksu: £1. Ilmoitus näkyy, kun maksu on vahvistettu.",
      starting: "Avataan suojattua maksua…",
      verifying: "Vahvistetaan maksua…",
      published: "Maksu vahvistettu. Ilmoituksesi on julkaistu.",
      notPaid: "Maksua ei ole vielä vahvistettu. Ilmoitusta ei ole julkaistu.",
      cancelled: "Maksu peruutettiin. Ilmoitusta ei ole julkaistu.",
      paymentError: "Maksua ei voitu aloittaa tai vahvistaa. Ilmoitusta ei ole julkaistu. Yritä uudelleen.",
      loadError: "Julkaistuja ilmoituksia ei voitu ladata. Yritä uudelleen."
    },

    tr: {
      fee: "Tek seferlik yayın ücreti: £1. İlan, ödeme onaylandıktan sonra yayımlanır.",
      starting: "Güvenli ödeme açılıyor…",
      verifying: "Ödeme doğrulanıyor…",
      published: "Ödeme onaylandı. İlanınız yayımlandı.",
      notPaid: "Ödeme henüz onaylanmadı. İlan yayımlanmadı.",
      cancelled: "Ödeme iptal edildi. İlan yayımlanmadı.",
      paymentError: "Ödeme başlatılamadı veya doğrulanamadı. İlan yayımlanmadı. Lütfen tekrar deneyin.",
      loadError: "Yayımlanan ilanlar yüklenemedi. Lütfen tekrar deneyin."
    },

    ar: {
      fee: "رسوم نشر لمرة واحدة: £1. سيظهر الإعلان بعد تأكيد الدفع.",
      starting: "جارٍ فتح صفحة الدفع الآمن…",
      verifying: "جارٍ تأكيد عملية الدفع…",
      published: "تم تأكيد الدفع. تم نشر إعلانك الآن.",
      notPaid: "لم يتم تأكيد الدفع بعد. لم يتم نشر إعلانك.",
      cancelled: "تم إلغاء الدفع. لم يتم نشر إعلانك.",
      paymentError: "تعذّر بدء الدفع أو تأكيده. لم يتم نشر إعلانك. يُرجى المحاولة مرة أخرى.",
      loadError: "تعذّر تحميل الإعلانات المنشورة. يُرجى المحاولة مرة أخرى."
    },

    hi: {
      fee: "एक बार का प्रकाशन शुल्क: £1। भुगतान की पुष्टि के बाद आपकी सूची दिखाई देगी।",
      starting: "सुरक्षित भुगतान खोला जा रहा है…",
      verifying: "आपके भुगतान की पुष्टि की जा रही है…",
      published: "भुगतान की पुष्टि हो गई। आपकी सूची प्रकाशित हो गई है।",
      notPaid: "भुगतान की पुष्टि अभी नहीं हुई है। आपकी सूची प्रकाशित नहीं हुई।",
      cancelled: "भुगतान रद्द कर दिया गया। आपकी सूची प्रकाशित नहीं हुई।",
      paymentError: "भुगतान शुरू या पुष्टि नहीं हो सका। आपकी सूची प्रकाशित नहीं हुई। कृपया फिर से प्रयास करें।",
      loadError: "प्रकाशित सूचियाँ लोड नहीं हो सकीं। कृपया फिर से प्रयास करें।"
    }
  };

  const aliases = {
    ua: "uk",
    cz: "cs",
    gr: "el",
    se: "sv",
    dk: "da"
  };

  function normalizeLanguage(language) {
    const code = String(language || "en")
      .toLowerCase()
      .replace("_", "-")
      .split("-")[0];

    const normalized = aliases[code] || code;

    return translations[normalized] ? normalized : "en";
  }

  window.PetsDogueMarketplacePayment = {
    get(language, key) {
      const lang = normalizeLanguage(language);

      return (
        translations[lang]?.[key] ||
        translations.en[key] ||
        key
      );
    }
  };
})();
