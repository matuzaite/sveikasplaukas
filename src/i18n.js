import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  lt: {
    translation: {
      brand: "sveikasplaukas",
      nav: { home: "Pradžia", shop: "Parduotuvė", cart: "Krepšelis", contact: "Kontaktai" },
      lang: { lt: "LT", en: "EN" },
      home: {
        heroTitle: "Profesionali plaukų priežiūra namuose",
        heroSubtitle:
          "Rinktiniai šampūnai, kaukės, aliejai ir formavimo priemonės – viskas tavo plaukų grožiui.",
        shopNow: "Apsipirkti",
        categoriesTitle: "Kategorijos",
        featuredTitle: "Populiariausi produktai",
        perkFreeShipping: "Nemokamas pristatymas nuo 30 €",
        perkAuthentic: "100 % originalūs produktai",
        perkSupport: "Konsultacijos klientams",
      },
      shop: {
        title: "Parduotuvė",
        filters: "Filtrai",
        search: "Paieška",
        searchPlaceholder: "Ieškoti produktų...",
        categories: "Kategorijos",
        allCategories: "Visos kategorijos",
        brands: "Prekių ženklai",
        priceRange: "Kainų intervalas",
        sort: "Rūšiuoti",
        sortFeatured: "Pagal populiarumą",
        sortPriceAsc: "Kaina: nuo mažiausios",
        sortPriceDesc: "Kaina: nuo didžiausios",
        sortRating: "Pagal įvertinimą",
        clear: "Išvalyti filtrus",
        results: "Rasta produktų: {{count}}",
        empty: "Pagal pasirinktus filtrus produktų nerasta.",
      },
      product: {
        addToCart: "Į krepšelį",
        added: "Pridėta!",
        back: "Grįžti į parduotuvę",
        brand: "Prekės ženklas",
        volume: "Talpa",
        category: "Kategorija",
        description: "Aprašymas",
        related: "Panašūs produktai",
        inStock: "Yra sandėlyje",
      },
      cart: {
        title: "Krepšelis",
        empty: "Jūsų krepšelis tuščias.",
        continue: "Tęsti apsipirkimą",
        product: "Produktas",
        price: "Kaina",
        quantity: "Kiekis",
        total: "Suma",
        remove: "Pašalinti",
        subtotal: "Tarpinė suma",
        shipping: "Pristatymas",
        freeShipping: "Nemokamas",
        grandTotal: "Iš viso",
        checkout: "Apmokėti",
        itemCount: "{{count}} prekė(-ės)",
      },
      checkout: {
        title: "Užsakymo apmokėjimas",
        contact: "Kontaktinė informacija",
        shipping: "Pristatymo adresas",
        firstName: "Vardas",
        lastName: "Pavardė",
        email: "El. paštas",
        phone: "Telefonas",
        address: "Adresas",
        city: "Miestas",
        postalCode: "Pašto kodas",
        country: "Šalis",
        payment: "Mokėjimo būdas",
        paymentNote: "Tai demonstracinė parduotuvė – tikras mokėjimas nevykdomas.",
        placeOrder: "Pateikti užsakymą",
        orderSummary: "Užsakymo santrauka",
        required: "Privalomas laukas",
        invalidEmail: "Neteisingas el. pašto adresas",
      },
      confirmation: {
        title: "Ačiū už užsakymą!",
        subtitle: "Jūsų užsakymas sėkmingai pateiktas.",
        orderNumber: "Užsakymo numeris",
        emailInfo: "Patvirtinimą išsiuntėme el. paštu:",
        continue: "Tęsti apsipirkimą",
      },
      footer: {
        rights: "Visos teisės saugomos.",
        shop: "Parduotuvė",
        info: "Informacija",
        shipping: "Pristatymas",
        returns: "Grąžinimai",
        terms: "Pirkimo taisyklės",
        privacy: "Privatumo politika",
        contact: "Kontaktai",
        details: "Rekvizitai",
        followUs: "Sekite mus",
      },
      cookies: {
        title: "Slapukai",
        text: "Būtinus slapukus naudojame, kad svetainė veiktų. Analitinius ir rinkodaros slapukus įjungsime tik su jūsų sutikimu.",
        more: "Plačiau",
        accept: "Sutinku su visais",
        reject: "Tik būtini",
      },
      pages: {
        shipping: {
          title: "Pristatymas",
          intro:
            "Užsakymus siunčiame visoje Lietuvoje. Užsakymai, pateikti iki 14:00 darbo dienomis, paprastai išsiunčiami tą pačią arba kitą darbo dieną.",
          methodsTitle: "Pristatymo būdai ir kainos",
          methods: [
            { name: "Pristatymas į paštomatą", time: "1–2 darbo dienos", price: "2,99 €" },
            { name: "Pristatymas kurjeriu į namus", time: "1–3 darbo dienos", price: "3,99 €" },
          ],
          freeNote: "Nemokamas pristatymas, kai užsakymo suma siekia 30 € ir daugiau.",
          trackingTitle: "Užsakymo sekimas",
          tracking:
            "Išsiuntus prekes, siuntos sekimo numerį atsiųsime el. paštu, nurodytu pateikiant užsakymą.",
          questionsTitle: "Turite klausimų?",
          questions: "Susisiekite su mumis",
        },
        returns: {
          title: "Grąžinimai",
          intro:
            "Vadovaujantis ES vartotojų teisėmis, turite teisę atsisakyti pirkimo sutarties per 14 kalendorinių dienų nuo prekių gavimo dienos, nenurodydami priežasties.",
          conditionsTitle: "Grąžinimo sąlygos",
          conditions: [
            "Prekė turi būti nenaudota, originalioje pakuotėje.",
            "Dėl higienos priežasčių kosmetikos ir plaukų priežiūros priemonių (šampūnų, kaukių, aliejų) grąžinti negalime, jei buvo pažeista apsauginė plomba ar atidaryta pakuotė.",
            "Grąžinimo pašto/siuntimo išlaidas apmoka pirkėjas, išskyrus atvejus, kai prekė buvo pažeista ar netinkama.",
          ],
          processTitle: "Kaip grąžinti prekę",
          process: [
            "Susisiekite su mumis el. paštu arba WhatsApp ir nurodykite užsakymo numerį.",
            "Atsiųsime grąžinimo instrukcijas ir adresą.",
            "Pinigus grąžinsime per 14 dienų nuo prekės gavimo atgal, tuo pačiu mokėjimo būdu, kuriuo buvo atsiskaityta.",
          ],
          contactTitle: "Norite grąžinti prekę?",
          contact: "Susisiekite su mumis",
        },
        contact: {
          title: "Kontaktai",
          intro: "Turite klausimų apie produktus ar užsakymą? Mielai jums padėsime.",
          email: "El. paštas",
          call: "Skambinti",
          whatsapp: "WhatsApp",
          viber: "Viber",
          social: "Socialiniai tinklai",
          viewProfile: "Peržiūrėti profilį",
        },
        terms: {
          title: "Pirkimo–pardavimo taisyklės",
          intro:
            "Šios taisyklės nustato pirkėjo ir pardavėjo teises, pareigas bei atsakomybę perkant prekes šioje elektroninėje parduotuvėje. Pateikdami užsakymą patvirtinate, kad susipažinote su taisyklėmis ir jų laikysitės.",
          sellerTitle: "Pardavėjo duomenys",
          sellerName: "Pavadinimas",
          sellerCode: "Įmonės kodas",
          sellerAddress: "Adresas",
          sellerVat: "PVM kodas",
          sellerEmail: "El. paštas",
          sellerPhone: "Telefonas",
          pricesTitle: "Kainos",
          prices:
            "Visos prekių kainos nurodytos eurais (€) su įskaičiuotu PVM. Pristatymo mokestis skaičiuojamas atskirai ir aiškiai parodomas krepšelyje bei užsakymo apmokėjimo lange prieš patvirtinant užsakymą.",
          orderingTitle: "Užsakymas ir sutarties sudarymas",
          ordering:
            "Užsakymas laikomas pateiktu, kai pirkėjas suformuoja krepšelį, nurodo pristatymo duomenis ir patvirtina užsakymą. Pirkimo–pardavimo sutartis įsigalioja nuo užsakymo patvirtinimo momento.",
          paymentTitle: "Apmokėjimas",
          payment:
            "Už prekes atsiskaitoma užsakymo pateikimo metu pasirinktu mokėjimo būdu. Užsakymas pradedamas vykdyti gavus apmokėjimą.",
          deliveryTitle: "Pristatymas",
          delivery:
            "Prekės pristatomos visoje Lietuvoje. Pristatymo būdai, terminai ir kainos nurodyti skiltyje",
          deliveryLink: "Pristatymas",
          withdrawalTitle: "Teisė atsisakyti sutarties (14 dienų)",
          withdrawal:
            "Vartotojas turi teisę, nenurodydamas priežasties, per 14 kalendorinių dienų nuo prekių gavimo dienos atsisakyti pirkimo–pardavimo sutarties. Apie sprendimą atsisakyti sutarties pirkėjas praneša el. paštu arba pateikdamas pavyzdinę atsisakymo formą.",
          hygiene:
            "Svarbu: vadovaujantis ES Vartotojų teisių direktyva (2011/83/ES) ir LR civiliniu kodeksu, teisė atsisakyti sutarties netaikoma supakuotoms higienos ir sveikatos apsaugos prekėms (šampūnams, kaukėms, aliejams ir kitai plaukų priežiūros kosmetikai), jeigu po pristatymo buvo pažeista apsauginė plomba ar atidaryta pakuotė.",
          withdrawalForm:
            "Pavyzdinę sutarties atsisakymo formą rasite žemiau arba VVTAT svetainėje",
          returnsLinkIntro: "Grąžinimo tvarka aprašyta skiltyje",
          returnsLink: "Grąžinimai",
          guaranteeTitle: "Prekių kokybės garantija (2 metai)",
          guarantee:
            "Prekėms taikoma įstatyminė 2 metų kokybės garantija. Pirkėjas turi teisę į nemokamą netinkamos kokybės ar sutarties neatitinkančios prekės pakeitimą, taisymą, kainos sumažinimą arba sumokėtų pinigų grąžinimą teisės aktų nustatyta tvarka.",
          complaintsTitle: "Skundai ir ginčų sprendimas",
          complaints:
            "Pretenzijas dėl prekių kokybės ar užsakymo pateikite el. paštu – atsakysime per 14 dienų. Jei ginčo nepavyksta išspręsti taikiai, vartotojas gali kreiptis į:",
          disputeBodies: [
            "Valstybinę vartotojų teisių apsaugos tarnybą (VVTAT), Vilniaus g. 25, Vilnius, www.vvtat.lt;",
            "Elektroninę ginčų sprendimo (EGS) platformą: ec.europa.eu/odr.",
          ],
          formTitle: "Pavyzdinė sutarties atsisakymo forma",
          formNote:
            "Užpildykite ir atsiųskite šią formą tik tuo atveju, jei norite atsisakyti sutarties.",
          formLines: [
            "Kam: [pardavėjo pavadinimas, adresas, el. paštas]",
            "Aš / mes pranešu / pranešame, kad atsisakau / atsisakome pirkimo–pardavimo sutarties dėl šių prekių:",
            "Užsakymo data / gavimo data:",
            "Vartotojo vardas, pavardė:",
            "Vartotojo adresas:",
            "Vartotojo parašas (jei forma pateikiama popierine forma):",
            "Data:",
          ],
        },
        privacy: {
          title: "Privatumo politika",
          intro:
            "Ši privatumo politika paaiškina, kaip renkame, naudojame ir saugome jūsų asmens duomenis pagal Bendrąjį duomenų apsaugos reglamentą (BDAR).",
          controllerTitle: "Duomenų valdytojas",
          dataTitle: "Kokius duomenis renkame",
          data: [
            "Kontaktinius duomenis: vardą, pavardę, el. paštą, telefono numerį;",
            "Pristatymo duomenis: adresą, miestą, pašto kodą, šalį;",
            "Užsakymų duomenis: pirktas prekes, sumas, datas;",
            "Techninius duomenis: IP adresą ir slapukų informaciją.",
          ],
          purposesTitle: "Kokiais tikslais tvarkome duomenis",
          purposes: [
            "Užsakymams vykdyti ir prekėms pristatyti (sutarties vykdymas);",
            "Buhalterinei apskaitai ir teisinėms prievolėms (teisinė prievolė);",
            "Klientų aptarnavimui ir užklausoms atsakyti (teisėtas interesas);",
            "Naujienlaiškiams siųsti – tik gavus aiškų sutikimą (sutikimas).",
          ],
          retentionTitle: "Duomenų saugojimo laikotarpis",
          retention:
            "Užsakymų ir apskaitos duomenis saugome teisės aktų nustatytą laikotarpį (iki 10 metų). Rinkodaros tikslais tvarkomus duomenis saugome iki sutikimo atšaukimo.",
          recipientsTitle: "Kam teikiame duomenis",
          recipients:
            "Duomenis teikiame tik tiek, kiek būtina: kurjerių ir paštomatų paslaugų teikėjams, mokėjimų tarpininkams bei apskaitos paslaugų teikėjams. Duomenų neparduodame tretiesiems asmenims.",
          rightsTitle: "Jūsų teisės",
          rights: [
            "Susipažinti su savo duomenimis ir juos ištaisyti;",
            "Prašyti ištrinti duomenis („teisė būti pamirštam“);",
            "Apriboti arba nesutikti su duomenų tvarkymu;",
            "Atšaukti sutikimą bet kuriuo metu;",
            "Į duomenų perkeliamumą.",
          ],
          rightsNote:
            "Dėl savo teisių kreipkitės el. paštu. Taip pat turite teisę pateikti skundą Valstybinei duomenų apsaugos inspekcijai (vdai.lrv.lt).",
          cookiesTitle: "Slapukai",
          cookies:
            "Naudojame būtinus slapukus, reikalingus svetainės veikimui (pvz., krepšeliui ir kalbos pasirinkimui). Analitinius ir rinkodaros slapukus įjungiame tik gavę jūsų sutikimą per slapukų juostą. Sutikimą galite bet kada pakeisti išvalę naršyklės duomenis.",
          newsletterTitle: "Naujienlaiškiai",
          newsletter:
            "Naujienlaiškius ir rinkodaros pranešimus siunčiame tik gavę aiškų jūsų sutikimą. Sutikimą galite atšaukti bet kuriuo metu paspaudę atsisakymo nuorodą laiške arba parašę mums el. paštu.",
        },
        details: {
          title: "Rekvizitai",
          intro: "Čia rasite įmonės registracijos ir kontaktinius duomenis.",
        },
      },
      currency: "€",
    },
  },
  en: {
    translation: {
      brand: "sveikasplaukas",
      nav: { home: "Home", shop: "Shop", cart: "Cart", contact: "Contact" },
      lang: { lt: "LT", en: "EN" },
      home: {
        heroTitle: "Professional hair care at home",
        heroSubtitle:
          "Curated shampoos, masks, oils and styling products — everything for beautiful hair.",
        shopNow: "Shop now",
        categoriesTitle: "Categories",
        featuredTitle: "Featured products",
        perkFreeShipping: "Free shipping over €30",
        perkAuthentic: "100% authentic products",
        perkSupport: "Customer consultations",
      },
      shop: {
        title: "Shop",
        filters: "Filters",
        search: "Search",
        searchPlaceholder: "Search products...",
        categories: "Categories",
        allCategories: "All categories",
        brands: "Brands",
        priceRange: "Price range",
        sort: "Sort",
        sortFeatured: "Featured",
        sortPriceAsc: "Price: low to high",
        sortPriceDesc: "Price: high to low",
        sortRating: "By rating",
        clear: "Clear filters",
        results: "{{count}} products found",
        empty: "No products match the selected filters.",
      },
      product: {
        addToCart: "Add to cart",
        added: "Added!",
        back: "Back to shop",
        brand: "Brand",
        volume: "Volume",
        category: "Category",
        description: "Description",
        related: "Related products",
        inStock: "In stock",
      },
      cart: {
        title: "Cart",
        empty: "Your cart is empty.",
        continue: "Continue shopping",
        product: "Product",
        price: "Price",
        quantity: "Quantity",
        total: "Total",
        remove: "Remove",
        subtotal: "Subtotal",
        shipping: "Shipping",
        freeShipping: "Free",
        grandTotal: "Grand total",
        checkout: "Checkout",
        itemCount: "{{count}} item(s)",
      },
      checkout: {
        title: "Checkout",
        contact: "Contact information",
        shipping: "Shipping address",
        firstName: "First name",
        lastName: "Last name",
        email: "Email",
        phone: "Phone",
        address: "Address",
        city: "City",
        postalCode: "Postal code",
        country: "Country",
        payment: "Payment method",
        paymentNote: "This is a demo store — no real payment is processed.",
        placeOrder: "Place order",
        orderSummary: "Order summary",
        required: "Required field",
        invalidEmail: "Invalid email address",
      },
      confirmation: {
        title: "Thank you for your order!",
        subtitle: "Your order has been placed successfully.",
        orderNumber: "Order number",
        emailInfo: "We've sent a confirmation to:",
        continue: "Continue shopping",
      },
      footer: {
        rights: "All rights reserved.",
        shop: "Shop",
        info: "Information",
        shipping: "Shipping",
        returns: "Returns",
        terms: "Terms & conditions",
        privacy: "Privacy policy",
        contact: "Contact",
        details: "Company details",
        followUs: "Follow us",
      },
      cookies: {
        title: "Cookies",
        text: "We use essential cookies to make the site work. Analytics and marketing cookies are only enabled with your consent.",
        more: "Learn more",
        accept: "Accept all",
        reject: "Essential only",
      },
      pages: {
        shipping: {
          title: "Shipping",
          intro:
            "We ship orders throughout Lithuania. Orders placed before 2 PM on business days are usually dispatched the same or the next business day.",
          methodsTitle: "Shipping methods and prices",
          methods: [
            { name: "Parcel locker delivery", time: "1–2 business days", price: "€2.99" },
            { name: "Courier delivery to your door", time: "1–3 business days", price: "€3.99" },
          ],
          freeNote: "Free shipping on orders of €30 or more.",
          trackingTitle: "Order tracking",
          tracking:
            "Once your order ships, we'll email the tracking number to the address you provided at checkout.",
          questionsTitle: "Have questions?",
          questions: "Get in touch",
        },
        returns: {
          title: "Returns",
          intro:
            "Under EU consumer rights, you may withdraw from your purchase within 14 calendar days of receiving the goods, without giving a reason.",
          conditionsTitle: "Return conditions",
          conditions: [
            "Items must be unused and in their original packaging.",
            "For hygiene reasons, we cannot accept returns of cosmetics and hair care products (shampoos, masks, oils) once the protective seal has been broken or the packaging opened.",
            "Return shipping costs are covered by the customer, unless the item was damaged or incorrect.",
          ],
          processTitle: "How to return an item",
          process: [
            "Contact us by email or WhatsApp with your order number.",
            "We'll send you return instructions and an address.",
            "We'll refund you within 14 days of receiving the returned item, using your original payment method.",
          ],
          contactTitle: "Need to return something?",
          contact: "Get in touch",
        },
        contact: {
          title: "Contact",
          intro: "Have a question about our products or your order? We're happy to help.",
          email: "Email",
          call: "Call",
          whatsapp: "WhatsApp",
          viber: "Viber",
          social: "Social media",
          viewProfile: "View profile",
        },
        terms: {
          title: "Terms & conditions",
          intro:
            "These terms set out the rights, obligations and responsibilities of the buyer and the seller when purchasing goods in this online shop. By placing an order you confirm that you have read and accept these terms.",
          sellerTitle: "Seller details",
          sellerName: "Name",
          sellerCode: "Company code",
          sellerAddress: "Address",
          sellerVat: "VAT code",
          sellerEmail: "Email",
          sellerPhone: "Phone",
          pricesTitle: "Prices",
          prices:
            "All prices are shown in euros (€) and include VAT. Delivery charges are calculated separately and shown clearly in the cart and at checkout before you confirm your order.",
          orderingTitle: "Ordering and contract",
          ordering:
            "An order is considered placed once the buyer has filled the cart, provided delivery details and confirmed the order. The purchase contract takes effect from the moment the order is confirmed.",
          paymentTitle: "Payment",
          payment:
            "Payment is made at the time of ordering using the selected payment method. Orders are processed once payment is received.",
          deliveryTitle: "Delivery",
          delivery:
            "We ship throughout Lithuania. Delivery methods, times and prices are listed under",
          deliveryLink: "Shipping",
          withdrawalTitle: "Right of withdrawal (14 days)",
          withdrawal:
            "Consumers have the right to withdraw from the purchase contract within 14 calendar days of receiving the goods, without giving a reason. To do so, notify us by email or by submitting the model withdrawal form.",
          hygiene:
            "Important: under the EU Consumer Rights Directive (2011/83/EU) and the Lithuanian Civil Code, the right of withdrawal does not apply to sealed hygiene and health-protection goods (shampoos, masks, oils and other hair-care cosmetics) if the protective seal has been broken or the packaging opened after delivery.",
          withdrawalForm:
            "You can find the model withdrawal form below or on the VVTAT website",
          returnsLinkIntro: "The return procedure is described under",
          returnsLink: "Returns",
          guaranteeTitle: "Legal guarantee (2 years)",
          guarantee:
            "Goods are covered by a statutory 2-year legal guarantee. The buyer is entitled to a free replacement, repair, price reduction or refund for defective or non-conforming goods in accordance with the law.",
          complaintsTitle: "Complaints and dispute resolution",
          complaints:
            "Submit complaints about product quality or your order by email — we will respond within 14 days. If a dispute cannot be resolved amicably, consumers may contact:",
          disputeBodies: [
            "The State Consumer Rights Protection Authority (VVTAT), Vilniaus g. 25, Vilnius, www.vvtat.lt;",
            "The EU Online Dispute Resolution (ODR) platform: ec.europa.eu/odr.",
          ],
          formTitle: "Model withdrawal form",
          formNote:
            "Complete and return this form only if you wish to withdraw from the contract.",
          formLines: [
            "To: [seller name, address, email]",
            "I / we hereby give notice that I / we withdraw from the contract of sale of the following goods:",
            "Ordered on / received on:",
            "Name of consumer:",
            "Address of consumer:",
            "Signature of consumer (only if this form is submitted on paper):",
            "Date:",
          ],
        },
        privacy: {
          title: "Privacy policy",
          intro:
            "This privacy policy explains how we collect, use and protect your personal data in accordance with the General Data Protection Regulation (GDPR).",
          controllerTitle: "Data controller",
          dataTitle: "What data we collect",
          data: [
            "Contact details: name, surname, email, phone number;",
            "Delivery details: address, city, postal code, country;",
            "Order details: purchased items, amounts, dates;",
            "Technical data: IP address and cookie information.",
          ],
          purposesTitle: "Why we process your data",
          purposes: [
            "To fulfil orders and deliver goods (performance of a contract);",
            "For accounting and legal obligations (legal obligation);",
            "For customer service and responding to enquiries (legitimate interest);",
            "To send newsletters — only with your explicit consent (consent).",
          ],
          retentionTitle: "How long we keep your data",
          retention:
            "Order and accounting data are kept for the period required by law (up to 10 years). Data processed for marketing is kept until you withdraw your consent.",
          recipientsTitle: "Who we share data with",
          recipients:
            "We share data only as necessary: with courier and parcel-locker providers, payment intermediaries and accounting service providers. We never sell your data to third parties.",
          rightsTitle: "Your rights",
          rights: [
            "To access and rectify your data;",
            "To request erasure (the “right to be forgotten”);",
            "To restrict or object to processing;",
            "To withdraw consent at any time;",
            "To data portability.",
          ],
          rightsNote:
            "To exercise your rights, contact us by email. You also have the right to lodge a complaint with the State Data Protection Inspectorate (vdai.lrv.lt).",
          cookiesTitle: "Cookies",
          cookies:
            "We use essential cookies required for the site to work (e.g. the cart and language choice). Analytics and marketing cookies are only enabled after you consent via the cookie banner. You can change your choice at any time by clearing your browser data.",
          newsletterTitle: "Newsletters",
          newsletter:
            "We only send newsletters and marketing messages with your explicit consent. You can withdraw consent at any time via the unsubscribe link in the email or by contacting us.",
        },
        details: {
          title: "Company details",
          intro: "Here you'll find our company registration and contact details.",
        },
      },
      currency: "€",
    },
  },
};

// Always initialise with Lithuanian so the server and the first client render
// match (avoids a hydration mismatch). The visitor's saved language is applied
// after mount in app/providers.jsx.
i18n.use(initReactI18next).init({
  resources,
  lng: "lt",
  fallbackLng: "lt",
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  try {
    localStorage.setItem("lang", lng);
  } catch {
    /* ignore */
  }
});

export default i18n;
