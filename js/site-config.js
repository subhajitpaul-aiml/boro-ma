/**
 * Boro Maa Naihati — Editable Site Configuration & Verified Content Data
 * ---------------------------------------------------------------------
 * COMMITTEE / MAINTAINER GUIDE:
 * - Verified historical & geographic facts are included below.
 * - Any item marked `editable: true` or `[Pending Official Verification]`
 *   contains placeholder text that MUST be replaced with official details
 *   from the Naihati Barakali Puja Samity Trust before public launch.
 */

window.SITE_CONFIG = {
  // Upcoming Kali Puja target date & time (Dipannwita Amavasya 2027 tentative Panjika date: Oct 28, 2027)
  // Replace with officially announced date/time in ISO-8601 format (+05:30 IST).
  kaliPujaTargetISO: "2027-10-28T22:55:00+05:30",
  countdownDateLabel: {
    en: "Tentative Panjika Date: Oct 28, 2027 (Pending Official Trust Confirmation)",
    bn: "সম্ভাব্য পঞ্জিকা তারিখ: ২৮ অক্টোবর, ২০২৭ (ট্রাস্টের আনুষ্ঠানিক ঘোষণার অপেক্ষায়)"
  },

  // Official Contact & Donation Placeholders (DO NOT use unverified info in production)
  contact: {
    addressEn: "Shyam Road, Thakur Para, Naihati, North 24 Parganas, West Bengal (Approx. 550m from Naihati Railway Station)",
    addressBn: "শ্যাম রোড, ঠাকুরপাড়া, নৈহাটি, উত্তর ২৪ পরগনা, পশ্চিমবঙ্গ (নৈহাটি রেল স্টেশন থেকে আনুমানিক ৫৫০ মিটার)",
    coordinates: { lat: 22.8886, lng: 88.4144 },
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=22.8886,88.4144",
    mapEmbedUrl: "https://maps.google.com/maps?q=Boro+Maa+Temple+Naihati+West+Bengal&t=&z=16&ie=UTF8&iwloc=&output=embed",
    phonePlaceholder: "[Editable: Official Trust Helpline Number]",
    emailPlaceholder: "[Editable: official-email@example.org]",
    officeHoursPlaceholder: "[Editable: Daily Darshan & Office Timings — Pending Confirmation]",
    donationPlaceholderEn: "[Editable Placeholder: Official Trust Bank / UPI details will be published here only after verified authorization from Naihati Barakali Puja Samity Trust. Beware of unverified links.]",
    donationPlaceholderBn: "[সম্পাদনাযোগ্য স্থান: নৈহাটি বড়কালী পূজা সমিতি ট্রাস্টের অনুমোদিত ব্যাংক/ইউপিআই তথ্য যাচাইয়ের পর এখানে যুক্ত করা হবে। অযাচাইকৃত মাধ্যমে অনুদান থেকে বিরত থাকুন।]"
  },

  // Official Social Links (Set verified URLs when available)
  social: [
    { id: "facebook", label: "Facebook", url: "#contact", verified: false, handlePlaceholder: "[Add Official Facebook Page]" },
    { id: "youtube", label: "YouTube", url: "#gallery", verified: false, handlePlaceholder: "[Add Official YouTube Channel]" },
    { id: "instagram", label: "Instagram", url: "#contact", verified: false, handlePlaceholder: "[Add Official Instagram]" }
  ],

  // Puja Schedule & Religious Events (Editable Templates)
  schedule: [
    {
      id: "nitya-puja",
      category: "daily",
      editable: true,
      timeEn: "[Editable: Morning & Evening Timings]",
      timeBn: "[সম্পাদনাযোগ্য: প্রাতঃকালীন ও সান্ধ্য সময়সূচী]",
      titleEn: "Daily Nitya Puja & Sandhya Arati",
      titleBn: "দৈনিক নিত্য পূজা ও সন্ধ্যা আরতি",
      descEn: "Regular daily worship of the permanent stone deity at the Naihati temple complex (established around 2023). Please confirm exact darshan hours with the Trust office.",
      descBn: "নৈহাটি স্থায়ী মন্দিরে (২০২৩-এ প্রতিষ্ঠিত) পাথরের মূর্তির নিত্য পূজা ও আরতি। সঠিক দর্শন সময়সূচী ট্রাস্ট অফিস থেকে যাচাইযোগ্য।"
    },
    {
      id: "amavasya-puja",
      category: "festival",
      editable: true,
      timeEn: "[Editable: Nishita Kaal / Midnight Muhurta]",
      timeBn: "[সম্পাদনাযোগ্য: নিশীথ কাল / মধ্যরাত্রি মুহূর্ত]",
      titleEn: "Dipannwita Kali Puja & Maha Arati",
      titleBn: "দীপান্বিতা কালী পূজা ও মহা আরতি",
      descEn: "Annual worship of the 21–22 ft towering clay idol following traditional Vaishnava-influenced rituals without animal sacrifice.",
      descBn: "প্রায় ২১–২২ ফুট উচ্চতার মৃন্ময়ী বড়োমা প্রতিমার বাৎসরিক পূজা, যেখানে বৈষ্ণব ভাবধারায় পশুবলি ব্যতীত নিষ্ঠার সাথে পূজা সম্পন্ন হয়।"
    },
    {
      id: "pushpanjali",
      category: "festival",
      editable: true,
      timeEn: "[Editable: Festival Morning / Scheduled Slot]",
      timeBn: "[সম্পাদনাযোগ্য: উৎসবের সকাল / নির্ধারিত সময়]",
      titleEn: "Pushpanjali & Prasad Distribution",
      titleBn: "পুষ্পাঞ্জলি ও প্রসাদ বিতরণ",
      descEn: "Devotees gather with flowers and prayers for Maa's blessings. Exact batch timings and queue guidelines are announced annually by the Samity.",
      descBn: "ভক্তদের পুষ্পাঞ্জলি অর্পণ ও প্রসাদ গ্রহণ। পুষ্পাঞ্জলির সঠিক সময় ও শৃঙ্খলাবিধি প্রতি বছর সমিতির পক্ষ থেকে ঘোষণা করা হয়।"
    },
    {
      id: "visarjan",
      category: "festival",
      editable: true,
      timeEn: "[Editable: Immersion Procession Date & Time]",
      timeBn: "[সম্পাদনাযোগ্য: বিসর্জন শোভাযাত্রার তারিখ ও সময়]",
      titleEn: "Grand Trolley Shobhayatra & Hooghly Immersion",
      titleBn: "বর্ণাঢ্য শোভাযাত্রা ও গঙ্গায় বিসর্জন",
      descEn: "The monumental clay idol is carried on a specially built wheeled trolley through Naihati streets to the Hooghly River amidst lakhs of devotees.",
      descBn: "বিশেষ চাকাযুক্ত ট্রলিতে বড়োমার বিশাল প্রতিমা নিয়ে নৈহাটির রাজপথ হয়ে হুগলি (গঙ্গা) নদীতে ঐতিহ্যবাহী বিসর্জন শোভাযাত্রা।"
    }
  ],

  // Live Updates & Announcements (Editable Placeholders)
  announcements: [
    {
      id: "ann-1",
      tag: "notice",
      tagEn: "Important Notice",
      tagBn: "জরুরি বিজ্ঞপ্তি",
      dateEn: "[Editable Date]",
      dateBn: "[সম্পাদনাযোগ্য তারিখ]",
      titleEn: "Official Verification & Editable Information Notice",
      titleBn: "তথ্য যাচাই ও আনুষ্ঠানিক ঘোষণা সংক্রান্ত বিজ্ঞপ্তি",
      bodyEn: "Official puja timings, queue passes, and Trust helpline details should be updated here directly from verified announcements of the Naihati Barakali Puja Samity Trust.",
      bodyBn: "পূজার সঠিক নির্ঘণ্ট, দর্শন নির্দেশিকা এবং ট্রাস্টের হেল্পলাইন নম্বর কেবলমাত্র নৈহাটি বড়কালী পূজা সমিতি ট্রাস্টের অনুমোদিত ঘোষণা অনুযায়ী এখানে হালনাগাদ করা হবে।"
    },
    {
      id: "ann-2",
      tag: "puja",
      tagEn: "Puja Update",
      tagBn: "পূজা আপডেট",
      dateEn: "[Editable Date]",
      dateBn: "[সম্পাদনাযোগ্য তারিখ]",
      titleEn: "Annual Dipannwita Kali Puja Preparations",
      titleBn: "বাৎসরিক দীপান্বিতা কালী পূজার প্রস্তুতি",
      bodyEn: "Placeholder for idol crafting updates (Kathamo Puja), pandal illumination milestones, and volunteer crowd-management briefings.",
      bodyBn: "কাঠামো পূজা, প্রতিমা নির্মাণ, আলোকসজ্জা এবং ভক্তদের সুশৃঙ্খল দর্শন ব্যবস্থাপনার আনুষ্ঠানিক আপডেট প্রকাশের নির্ধারিত স্থান।"
    },
    {
      id: "ann-3",
      tag: "festival",
      tagEn: "Festival Advisory",
      tagBn: "উৎসব নির্দেশিকা",
      dateEn: "[Editable Date]",
      dateBn: "[সম্পাদনাযোগ্য তারিখ]",
      titleEn: "Devotee Queue, Railway Access & Safety Guidelines",
      titleBn: "ভক্তদের লাইন, রেল যোগাযোগ ও নিরাপত্তা নির্দেশিকা",
      bodyEn: "Naihati Railway Station is ~550m from the temple area. Add verified local administration traffic routes, drinking water points, and medical camp locations here.",
      bodyBn: "নৈহাটি স্টেশন থেকে মন্দিরের দূরত্ব আনুমানিক ৫৫০ মিটার। প্রশাসনিক ট্রাফিক রুট, পানীয় জল ও চিকিৎসা শিবিরের যাচাইকৃত তথ্য এখানে যুক্ত করুন।"
    },
    {
      id: "ann-4",
      tag: "special",
      tagEn: "Special Announcement",
      tagBn: "বিশেষ ঘোষণা",
      dateEn: "[Editable Date]",
      dateBn: "[সম্পাদনাযোগ্য তারিখ]",
      titleEn: "Permanent Temple Darshan & Online Seva Information",
      titleBn: "স্থায়ী মন্দিরে দর্শন ও পূজা সেবা তথ্য",
      bodyEn: "Placeholder for verified Nitya Puja darshan schedules, bhog booking policies, and authentic Trust communication channels.",
      bodyBn: "স্থায়ী মন্দিরে নিত্য দর্শনের সময়, ভোগ ও পূজা সংক্রান্ত অনুমোদিত নিয়মাবলী এবং ট্রাস্টের সরকারি যোগাযোগ মাধ্যম এখানে যুক্ত হবে।"
    }
  ],

  // Photo Gallery Items (Authentic Photographs of Boro Maa & Naihati Celebrations)
  photos: [
    {
      id: "p1",
      category: "idol",
      src: "assets/images/hero-boromaa.webp",
      titleEn: "Sri Sri Boro Maa — Naihati Temple",
      titleBn: "শ্রীশ্রী বড়োমা — নৈহাটি মন্দির",
      captionEn: "Boro Maa Kali at the Naihati temple beneath the ornate silver arch, adorned with golden mukut and fresh red hibiscus garlands.",
      captionBn: "নৈহাটি মন্দিরে রৌপ্য চালচিত্রের নিচে স্বর্ণমুকুট ও রক্তজবার মালায় সজ্জিত শ্রীশ্রী বড়োমা।"
    },
    {
      id: "p2",
      category: "idol",
      src: "assets/images/real-boromaa-2022.jpg",
      titleEn: "Annual 21–22 ft Boro Maa Clay Idol",
      titleBn: "বাৎসরিক ২১–২২ ফুট মৃন্ময়ী বড়োমা প্রতিমা",
      captionEn: "The towering clay idol of Boro Maa during Dipannwita Kali Puja in Naihati (Photo: Melanomia, CC0 via Wikimedia Commons).",
      captionBn: "দীপান্বিতা কালী পূজায় নৈহাটির বিশালকায় মৃন্ময়ী বড়োমা প্রতিমা (আলোকচিত্র: Melanomia, CC0)।"
    },
    {
      id: "p3",
      category: "idol",
      src: "assets/images/real-naihati-boromaa.jpg",
      titleEn: "Close View of Boro Maa Kali",
      titleBn: "বড়োমা কালীর মুখমণ্ডল ও অলংকার",
      captionEn: "Traditional Shyama Puja adornment of Boro Maa Kali in Naihati (Photo: Dani Jodipa, CC BY 4.0 via Wikimedia Commons).",
      captionBn: "ঐতিহ্যবাহী স্বর্ণ ও রৌপ্যালঙ্কারে সজ্জিত নৈহাটির বড়োমা (আলোকচিত্র: Dani Jodipa, CC BY 4.0)।"
    },
    {
      id: "p4",
      category: "decorations",
      src: "assets/images/real-baromaa-idol.jpg",
      titleEn: "Boro Maa Temple Entrance, Naihati",
      titleBn: "নৈহাটি বড়োমা মন্দিরের প্রবেশদ্বার",
      captionEn: "Temple facade bearing the famous motto 'Dharmo hok jar jar, Boro Maa sobar' (Photo: Girl with hashtags, CC BY-SA 4.0 via Wikimedia Commons).",
      captionBn: "'ধর্ম হোক যার যার, বড়মা সবার' — নৈহাটি মন্দিরের প্রবেশদ্বার (আলোকচিত্র: Wikimedia Commons, CC BY-SA 4.0)।"
    },
    {
      id: "p5",
      category: "celebration",
      src: "assets/images/real-centenary-1.jpg",
      titleEn: "Centenary Kali Puja Illumination",
      titleBn: "শতবর্ষের কালী পূজা ও আলোকসজ্জা",
      captionEn: "Night celebration and temple lighting during the centenary year of Boro Maa Puja in Naihati (Photo: Saradindu Bhattacharya, CC BY-SA 4.0).",
      captionBn: "নৈহাটি বড়োমা পূজার শতবর্ষ উদযাপনের আলোকসজ্জা (আলোকচিত্র: শরদিন্দু ভট্টাচার্য্য, CC BY-SA 4.0)।"
    },
    {
      id: "p6",
      category: "devotees",
      src: "assets/images/real-boroma-rituals.jpg",
      titleEn: "Devotees Offering Dandavat Prayers",
      titleBn: "ভক্তদের দণ্ডী কাটা ও প্রার্থনা",
      captionEn: "Devotees performing traditional Dandavat prayers before Maa Kali in Naihati (Photo: Biswas Dipayan, CC BY 4.0 via Wikimedia Commons).",
      captionBn: "বড়োমার প্রাঙ্গণে ভক্তদের ভক্তিপূর্ণ দণ্ডী ও প্রার্থনা (আলোকচিত্র: Biswas Dipayan, CC BY 4.0)।"
    }
  ],

  // Video Gallery Items (Replace `youtubeId` with official verified YouTube IDs when available)
  videos: [
    {
      id: "v1",
      poster: "assets/images/real-centenary-1.jpg",
      duration: "Editable Clip",
      youtubeId: "",
      titleEn: "Dipannwita Sandhya Arati & Maha Puja Highlights",
      titleBn: "দীপান্বিতা সন্ধ্যা আরতি ও মহাপূজার ঝলক",
      descEn: "Configure an official verified YouTube video ID in js/site-config.js to stream recorded Arati highlights directly in this theater.",
      descBn: "সরকারি অনুমোদিত ইউটিউব ভিডিও আইডি js/site-config.js-এ যুক্ত করলে এখানে সরাসরি সন্ধ্যা আরতির ভিডিও প্রদর্শিত হবে।"
    },
    {
      id: "v2",
      poster: "assets/images/real-boromaa-2022.jpg",
      duration: "Editable Clip",
      youtubeId: "",
      titleEn: "Naihati Kali Puja Illumination & Procession Heritage",
      titleBn: "নৈহাটি কালী পূজার আলোকসজ্জা ও ঐতিহ্যবাহী শোভাযাত্রা",
      descEn: "Showcase verified festival coverage, crowd arrangements, and the iconic Hooghly River immersion procession.",
      descBn: "নৈহাটির উৎসবমুখর আলোকসজ্জা ও গঙ্গায় বিসর্জন শোভাযাত্রার অনুমোদিত ভিডিও এখানে যুক্ত করুন।"
    },
    {
      id: "v3",
      poster: "assets/images/real-baromaa-idol.jpg",
      duration: "Editable Clip",
      youtubeId: "",
      titleEn: "Centenary Legacy: From 1923 to Today",
      titleBn: "শতবর্ষের ঐতিহ্য: ১৯২৩ থেকে বর্তমান",
      descEn: "Documentary slot for the inspiring story of founder Bhavesh Chakraborty and over a century of devotion in Naihati.",
      descBn: "প্রতিষ্ঠাতা ভবেশ চক্রবর্তী ও নৈহাটির শতাব্দী প্রাচীন ভক্তির ইতিহাস নিয়ে তথ্যচিত্রের স্থান।"
    }
  ],

  // Initial Devotee Testimonials / Wishes
  devoteeWishes: [
    {
      id: "w1",
      nameEn: "Devotee from Naihati",
      nameBn: "নৈহাটির এক ভক্ত",
      locationEn: "North 24 Parganas",
      locationBn: "উত্তর ২৪ পরগনা",
      messageEn: "Standing before Boro Maa fills the heart with indescribable peace and courage. Every Kali Puja feels like coming home to the Mother.",
      messageBn: "বড়োমার সামনে দাঁড়ালে হৃদয়ে এক অদ্ভুত শান্তি ও সাহস জেগে ওঠে। প্রতি কালী পূজায় মনে হয় মায়ের কোলে ফিরে এসেছি।"
    },
    {
      id: "w2",
      nameEn: "Pilgrim Family",
      nameBn: "ভক্ত পরিবার",
      locationEn: "Kolkata",
      locationBn: "কলকাতা",
      messageEn: "Even amidst lakhs of devotees, the moment you catch a glimpse of Maa's compassionate eyes, all exhaustion vanishes. Joy Boro Maa!",
      messageBn: "লক্ষ ভক্তের মাঝেও একবার মায়ের করুণাময় দৃষ্টি পেলে সমস্ত ক্লান্তি দূর হয়ে যায়। জয় বড়োমা!"
    },
    {
      id: "w3",
      nameEn: "Devotee Visitor",
      nameBn: "দূর-দূরান্তের ভক্ত",
      locationEn: "Hooghly",
      locationBn: "হুগলি",
      messageEn: "From the 1923 beginnings of Bhavesh Chakraborty to the permanent temple today, Boro Maa continues to unite people in pure devotion.",
      messageBn: "১৯২৩ সালে ভবেশ চক্রবর্তীর শুরু করা সেই পূজা আজ লক্ষ মানুষের ভক্তি ও বিশ্বাসের মিলনক্ষেত্র।"
    }
  ],

  // Donation & Contribution Configuration (Editable Placeholders — Keep paymentActive: false until verified)
  donation: {
    whatsappNumber: "917003193494",
    paymentActive: false,
    onVerifiedSubmit: null, // Attach verified payment gateway handler only after organiser approval
    categories: [
      {
        id: "puja",
        icon: "puja",
        titleEn: "Puja & Festival Contributions",
        titleBn: "পূজা ও উৎসবের অনুদান",
        descEn: "[Editable] Support authorised annual Dipannwita Kali Puja arrangements, floral offerings, and ritual observances confirmed by the organisers.",
        descBn: "[সম্পাদনাযোগ্য] আয়োজকদের অনুমোদিত দীপান্বিতা কালী পূজা, পুষ্প ও ধর্মীয় আচার অনুষ্ঠানে সহায়তার জন্য।"
      },
      {
        id: "seva",
        icon: "seva",
        titleEn: "Temple Seva & Maintenance",
        titleBn: "মন্দির সেবা ও রক্ষণাবেক্ষণ",
        descEn: "[Editable] Assist with officially approved daily temple upkeep, lighting, cleanliness, and pilgrim queue facilities.",
        descBn: "[সম্পাদনাযোগ্য] মন্দিরের দৈনিক পরিচর্যা, আলোকসজ্জা, পরিচ্ছন্নতা এবং ভক্তদের সুবিধার অনুমোদিত সেবায়।"
      },
      {
        id: "welfare",
        icon: "welfare",
        titleEn: "Community Welfare",
        titleBn: "জনকল্যাণ ও সামাজিক সেবা",
        descEn: "[Editable] Contribute toward verified charitable and community assistance initiatives conducted by the organisers.",
        descBn: "[সম্পাদনাযোগ্য] আয়োজকদের পক্ষ থেকে পরিচালিত যাচাইকৃত জনসেবা ও সামাজিক কল্যাণমূলক কর্মকাণ্ডে।"
      },
      {
        id: "devotional",
        icon: "devotional",
        titleEn: "Devotional Activities",
        titleBn: "ভক্তিমূলক ও সাংস্কৃতিক কার্যক্রম",
        descEn: "[Editable] Support authorised spiritual, cultural, and devotional programmes held at the shrine.",
        descBn: "[সম্পাদনাযোগ্য] মন্দির প্রাঙ্গণে আয়োজিত অনুমোদিত আধ্যাত্মিক ও ভক্তিমূলক কর্মসূচিতে সহায়তার জন্য।"
      }
    ],
    paymentMethods: {
      upi: {
        upiIdPlaceholder: "[Editable: Official UPI ID — Pending Verification]",
        merchantPlaceholder: "[Editable: Official Trust / Samity Name]",
        qrPlaceholder: "[Editable: Official QR Code — Pending Verification]"
      },
      bank: {
        accountHolder: "[Editable: Official Account Holder Name]",
        bankName: "[Editable: Official Bank Name]",
        accountNumber: "[Editable: Official Account Number]",
        ifscCode: "[Editable: Official IFSC Code]",
        branchName: "[Editable: Official Branch Name]"
      },
      neft: {
        accountHolder: "[Editable: Official Account Holder Name]",
        bankName: "[Editable: Official Bank Name]",
        accountNumber: "[Editable: Official Account Number]",
        ifscCode: "[Editable: Official IFSC Code]",
        branchName: "[Editable: Official Branch Name]"
      }
    },
    benefits: [
      {
        id: "receipt",
        titleEn: "Official Acknowledgement (If Authorised)",
        titleBn: "অনুমোদিত স্বীকৃতি বা রসিদ (প্রযোজ্য ক্ষেত্রে)",
        descEn: "Official contribution receipts or acknowledgements are issued only if authorised and confirmed by the Naihati Barakali Puja Samity Trust. No unverified tax or special perks are implied.",
        descBn: "নৈহাটি বড়কালী পূজা সমিতি ট্রাস্টের অনুমোদন সাপেক্ষেই কেবলমাত্র আনুষ্ঠানিক রসিদ বা স্বীকৃতি প্রদান করা হতে পারে। কোনো অযাচাইকৃত কর ছাড় বা বিশেষ সুবিধার প্রতিশ্রুতি দেওয়া হচ্ছে না।"
      },
      {
        id: "purpose",
        titleEn: "Supporting Officially Approved Activities",
        titleBn: "অনুমোদিত ধর্মীয় ও সেবামূলক কার্যে ব্যয়",
        descEn: "Once official payment channels are verified and enabled, contributions are directed strictly toward activities formally approved by the organisers.",
        descBn: "সরকারিভাবে অনুমোদিত মাধ্যম সক্রিয় হলে সমস্ত অবদান আয়োজকদের নির্ধারিত ও অনুমোদিত সেবাকার্যে ব্যয় করা হবে।"
      }
    ]
  }
};
