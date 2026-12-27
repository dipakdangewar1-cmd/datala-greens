export type Language = 'en' | 'mr';

export const TRANSLATIONS = {
  en: {
    langSwitchLabel: 'मराठी',
    langSwitchTitle: 'Switch website to Marathi',
    projectNameDefault: 'Datala Greens',
    khasraShort: 'KH. NO. 286/2/64 & 286/2/65',
    mouzaCity: 'Mouza Datala, Chandrapur',
    state: 'Maharashtra',

    // Navigation & Top Bar
    navInteractiveMap: 'Interactive Map',
    navLayoutPage: '3D Layout Page',
    navAreaStatement: 'Area Statement',
    navGallery: 'Gallery',
    navLocation: 'Location',
    open3DMap: 'Open 3D Map',
    home: 'Home',
    fullScreenPage: 'Full-Screen Page',
    plotSchedule: 'Plot Schedule',
    admin: 'Admin',
    adminLive: 'Admin Live',

    // Hero
    heroHeadline: '59 Residential Plots in Datala, Chandrapur',
    heroDescription:
      'A 1.68-hectare sanctioned residential layout fronting an 18.00-meter wide main approach road with 9.00-meter internal concrete avenues, a 1,682.89 Sq.m landscaped central park, and live plot-by-plot availability.',
    ctaFullScreenLayout: 'Open Full-Screen 3D Layout',
    ctaExploreBelow: 'Explore Below',
    ctaBookSiteVisit: 'Book Site Visit',
    heroFootnote1: 'Scale 1:500 Approved CAD Survey',
    heroFootnote2: 'Pro-Rata FSI 1.402',
    heroFootnote3: 'Instant WhatsApp & Direct Booking',
    heroCardKicker: '1.68 Hectares · 59 Plotted Residences',
    heroCardTitle: '18.00m Main Approach Road & Central Park Masterplan',

    // KPI Strip
    kpiLiveInventory: 'Live Inventory',
    kpiAvailable: 'Available',
    kpiBooked: 'Booked',
    kpiSold: 'Sold',
    kpiTotal: 'Total',
    kpiTotalArea: 'Total Layout Area',
    kpiTotalAreaSub: '1.68 Hectares · 11,981.95 Sq.m Plotable',
    kpiOpenSpace: 'Central Open Space',
    kpiOpenSpaceSub: 'Landscaped Park, Jogging Track & Gazebo',
    kpiRoads: 'Road Infrastructure',
    kpiRoadsSub: 'Main Approach Frontage & Internal Avenues',

    // Embedded Map Section
    embeddedKicker: 'Live WebGL 3D Plot Explorer',
    embeddedTitle: 'Interactive 3D Plot Masterplan',
    embeddedDesc:
      'Orbit in 3D or switch to 2D top-down mode, filter by status, search any plot from 1 to 59, and click a plot to view exact dimensions, FSI built-up area, and pricing.',
    openDedicatedLayoutPage: 'Open Dedicated 3D Layout Page',
    masterplanSubtitle: '3D Masterplan',

    // Map Controls & HUD
    searchPlaceholder: 'Find plot # (1–59)...',
    locate: 'LOCATE',
    searchInvalid: 'Enter a plot number between 1 and 59',
    plotStatus: 'PLOT STATUS',
    statusAvailable: 'Available',
    statusBooked: 'Booked',
    statusSold: 'Sold',
    statusAll: 'All',
    totalLabel: 'Total',
    showAllPlots: 'Show All 59 Plots',
    galleryBtn: 'GALLERY',
    locationBtn: 'LOCATION',

    // Area Statement Section
    areaKicker: 'Official CAD Area Statement · Scale 1:500',
    areaTitle: 'Transparent Land Allocation',
    areaDesc:
      'Measured directly from the sanctioned AutoCAD submission for KH. NO. 286/2/64 & 286/2/65, Mouza Datala, Chandrapur.',
    areaRows: [
      { label: 'Gross Layout Area', value: '16,797.51 Sq.m', note: '1.68 Hectares' },
      { label: 'Net Plotable Area (59 Plots)', value: '11,981.95 Sq.m', note: '71.33%' },
      { label: 'Central Recreational Open Space', value: '1,682.89 Sq.m', note: '10.02%' },
      { label: 'Internal 9.00m Wide Roads', value: '3,132.67 Sq.m', note: '18.65%' },
      { label: 'Permissible FSI Allocation', value: '1.402 Pro-Rata', note: 'Basic 1.1' },
      { label: 'Sanction Proposal Code', value: 'MHADA-26-116587', note: 'Gaurav Prakash Podchalwar' },
    ],
    viewAll59Plots: 'View All 59 Plot Areas',
    originalCadPdf: 'Original CAD Blueprint PDF',

    // Infrastructure Highlights
    infraItems: [
      {
        num: '01',
        title: '18.00-Meter Main Approach Frontage',
        desc: 'Direct access from the 18.00m wide main road along the western boundary, giving corner plots #1–9 and #59 high visibility and smooth entry.',
      },
      {
        num: '02',
        title: '9.00-Meter Internal Concrete Avenues',
        desc: 'Five interconnected 9.00m wide internal roads engineered with corner rounding chamfers, LED streetlighting, and easy two-way vehicle movement.',
      },
      {
        num: '03',
        title: '1,682.89 Sq.m Central Landscaped Park',
        desc: 'Positioned at the heart of the layout with a cobblestone jogging loop, shaded octagonal gazebo pavilion, and safe play zone surrounded by plots.',
      },
      {
        num: '04',
        title: 'Dedicated MSEB & Grey Water Infrastructure',
        desc: 'Pre-allocated 25 Sq.m MSEB electrical transformer enclosure and 25 Sq.m grey water treatment zone built into the sanctioned plan.',
      },
    ],

    // Gallery Section
    galleryKicker: 'Architectural Renders',
    galleryTitle: 'Township Visual Gallery',
    galleryCategories: {
      All: 'All',
      Masterplan: 'Masterplan',
      Infrastructure: 'Infrastructure',
      Amenities: 'Amenities',
    },
    galleryItems: {
      'aerial-masterplan': {
        title: '59-Plot Residential Masterplan',
        badge: '11,981.95 Sq.m Plots',
        description:
          '1.68 Hectare (16,797.51 Sq.m) residential layout at Kh. No. 286/2/64 & 286/2/65, Mouza Datala, Chandrapur.',
      },
      'entrance-gate': {
        title: '18.00 Meter Wide Main Approach Frontage',
        badge: '18.00m Approach Road',
        description:
          'Grand gated entrance arch with 24/7 security cabin, palm-lined avenue, and direct connectivity along the Nagpur Road corridor.',
      },
      'central-park': {
        title: '1,682.89 Sq.m Central Landscaped Park',
        badge: '46.34m × 34.35m Open Space',
        description:
          'Dedicated recreational open space with cobblestone jogging tracks, shaded wooden gazebo pavilion, and children’s play park.',
      },
      'road-network': {
        title: '9.00 Meter Wide Internal Concrete Roads',
        badge: '3,132.67 Sq.m Roads',
        description:
          'Wide 9.00m internal avenues with corner road-rounding chamfers, LED streetlighting, MSEB substation, and grey water recycling.',
      },
      'community-pavilion': {
        title: 'Open-Air Fitness & Community Pavilion',
        badge: 'Wellness & Spiritual Zone',
        description:
          'Landscaped outdoor fitness deck, senior citizen seating walkways, and peaceful temple pavilion overlooking central greenery.',
      },
    },

    // Location Section
    locationTitle: 'Prime Mouza Datala Connectivity',
    locationDesc:
      'Situated along the rapidly developing Nagpur Road corridor in Mouza Datala, Chandrapur with direct 18.00-meter highway approach and swift access to schools, hospitals, and city transit hubs.',
    siteSurveyLabel: 'Site Survey Location',
    salesOfficeLabel: 'Sales & Site Office',
    bookingDeskLabel: 'Direct Booking Desk',
    openGoogleMaps: 'Open in Google Maps',
    whatsappPin: 'WhatsApp Pin',
    callNow: 'Call Now',

    // Footer
    footerLayoutPage: '3D Layout Map Page',
    footerSchedule: '59-Plot Schedule',
    footerAdminSignedIn: 'Admin Portal (Signed In)',
    footerAdmin: 'Developer Admin',

    // Plot Detail Modal
    cornerPlot: 'Corner Plot',
    plotHash: 'Plot #',
    roadFrontage: 'Road Frontage',
    netPlotArea: 'Net Plot Area',
    areaSqYards: 'Area in Sq. Yards',
    areaSqFeet: 'Area in Sq. Feet',
    dimensions: 'Dimensions',
    frontRoadWidth: 'Front Road Width',
    wideRoad: 'Wide Road',
    facing: 'Facing',
    permissibleBua: 'Permissible BUA (FSI 1.402)',
    estimatedValue: 'Estimated Value',
    liveStatus: 'Live Status',
    whatsapp: 'WhatsApp',
    scheduleVisitPrompt: 'Schedule a Site Visit or Request Price Sheet for Plot #',
    requestReceived: 'Request received! Our Chandrapur sales team will call you shortly.',
    yourName: 'Your Name',
    phoneOrWhatsapp: 'Phone / WhatsApp',
    optionalMessage: 'Optional message or preferred visit time',
    cancel: 'Cancel',
    sending: 'Sending...',
    sendRequest: 'Send Request',

    // Info Drawer Modal
    modalGalleryTitle: 'Project Highlights & 3D Gallery',
    modalLocationTitle: 'Site Location & Area Statement',
    modalScheduleTitle: 'Schedule of Plot Areas (59 Plots)',
    sanctionedStatement: 'Sanctioned Layout Statement (Scale 1:500 · MHADA-26-116587)',
    totalLand: 'Total Land',
    plotableArea: 'Plotable Area',
    openSpace: 'Open Space',
    internalRoads: 'Internal Roads',
    surroundingBoundaries: 'Surrounding Boundaries',
    westLabel: 'West',
    northLabel: 'North',
    eastLabel: 'East',
    southLabel: 'South',
    officeLabel: 'Office',
    viewOriginalPdf: 'View Original Sanctioned CAD PDF',
    requestSitePin: 'Request Site Pin',
    callSiteOffice: 'Call Site Office',
    filterPlotPlaceholder: 'Filter plot # (1–59)',
    scheduleHint:
      'Tap any plot row below to fly the 3D camera directly to that plot and inspect its blueprint.',
    colPlot: 'Plot',
    colAreaSqM: 'Area (Sq.M)',
    colAreaSqFt: 'Area (Sq.Ft)',
    colDimensions: 'Dimensions',
    colRoad: 'Road',
    colFacing: 'Facing',
    colStatus: 'Status',
  },

  mr: {
    langSwitchLabel: 'English',
    langSwitchTitle: 'वेबसाइट इंग्रजी भाषेत बदला',
    projectNameDefault: 'दातला ग्रीन्स',
    khasraShort: 'खसरा क्र. २८६/२/६४ व २८६/२/६५',
    mouzaCity: 'मौजा दातला, चंद्रपूर',
    state: 'महाराष्ट्र',

    // Navigation & Top Bar
    navInteractiveMap: 'संवादात्मक नकाशा',
    navLayoutPage: '३डी लेआउट पृष्ठ',
    navAreaStatement: 'क्षेत्रफळ तपशील',
    navGallery: 'गॅलरी',
    navLocation: 'ठिकाण',
    open3DMap: '३डी नकाशा उघडा',
    home: 'मुख्यपृष्ठ',
    fullScreenPage: 'पूर्ण-स्क्रीन पृष्ठ',
    plotSchedule: 'भूखंड तक्ता',
    admin: 'प्रशासक',
    adminLive: 'प्रशासक सक्रिय',

    // Hero
    heroHeadline: 'दातला, चंद्रपूर येथे ५९ निवासी भूखंड',
    heroDescription:
      '१८.०० मीटर रुंद मुख्य पोहोच रस्त्याला लागून असलेला १.६८ हेक्टरचा मंजूर निवासी लेआउट — ९.०० मीटरचे अंतर्गत सिमेंट रस्ते, १,६८२.८९ चौ.मी. चे मध्यवर्ती उद्यान आणि थेट भूखंड उपलब्धता.',
    ctaFullScreenLayout: 'पूर्ण-स्क्रीन ३डी लेआउट उघडा',
    ctaExploreBelow: 'खाली पहा',
    ctaBookSiteVisit: 'साईट व्हिजिट बुक करा',
    heroFootnote1: 'स्केल १:५०० मंजूर CAD सर्व्हे',
    heroFootnote2: 'प्रो-राटा FSI १.४०२',
    heroFootnote3: 'त्वरित व्हॉट्सॲप व थेट बुकिंग',
    heroCardKicker: '१.६८ हेक्टर · ५९ निवासी भूखंड',
    heroCardTitle: '१८.०० मी. मुख्य पोहोच रस्ता आणि मध्यवर्ती उद्यान मास्टरप्लॅन',

    // KPI Strip
    kpiLiveInventory: 'थेट उपलब्धता',
    kpiAvailable: 'उपलब्ध',
    kpiBooked: 'बुक केलेले',
    kpiSold: 'विकलेले',
    kpiTotal: 'एकूण',
    kpiTotalArea: 'एकूण लेआउट क्षेत्रफळ',
    kpiTotalAreaSub: '१.६८ हेक्टर · ११,९८१.९५ चौ.मी. भूखंड क्षेत्र',
    kpiOpenSpace: 'मध्यवर्ती खुली जागा',
    kpiOpenSpaceSub: 'उद्यान, जॉगिंग ट्रॅक आणि गझिबो मंडप',
    kpiRoads: 'रस्ते पायाभूत सुविधा',
    kpiRoadsSub: '१८ मी. मुख्य रस्ता व ९ मी. अंतर्गत रस्ते',

    // Embedded Map Section
    embeddedKicker: 'थेट WebGL ३डी भूखंड नकाशा',
    embeddedTitle: 'संवादात्मक ३डी भूखंड मास्टरप्लॅन',
    embeddedDesc:
      '३डी किंवा २डी व्ह्यूमध्ये नकाशा फिरवा, स्थितीनुसार फिल्टर करा, १ ते ५९ मधील कोणताही भूखंड शोधा आणि अचूक मोजमाप, FSI बांधकाम क्षेत्र व किंमत पाहण्यासाठी भूखंडावर क्लिक करा.',
    openDedicatedLayoutPage: 'स्वतंत्र पूर्ण-स्क्रीन ३डी लेआउट पृष्ठ उघडा',
    masterplanSubtitle: '३डी मास्टरप्लॅन',

    // Map Controls & HUD
    searchPlaceholder: 'भूखंड क्र. शोधा (1–59)...',
    locate: 'शोधा',
    searchInvalid: 'कृपया 1 ते 59 दरम्यान भूखंड क्रमांक टाका',
    plotStatus: 'भूखंड स्थिती',
    statusAvailable: 'उपलब्ध',
    statusBooked: 'बुक केलेले',
    statusSold: 'विकलेले',
    statusAll: 'सर्व',
    totalLabel: 'एकूण',
    showAllPlots: 'सर्व ५९ भूखंड दाखवा',
    galleryBtn: 'गॅलरी',
    locationBtn: 'ठिकाण',

    // Area Statement Section
    areaKicker: 'अधिकृत CAD क्षेत्रफळ विवरण · स्केल १:५००',
    areaTitle: 'पारदर्शक जमीन वाटप',
    areaDesc:
      'खसरा क्र. २८६/२/६४ व २८६/२/६५, मौजा दातला, चंद्रपूर येथील मंजूर AutoCAD नकाशावरून थेट घेतलेली अचूक मोजमापे.',
    areaRows: [
      { label: 'एकूण लेआउट क्षेत्रफळ', value: '16,797.51 चौ.मी.', note: '१.६८ हेक्टर' },
      { label: 'निव्वळ भूखंड क्षेत्रफळ (५९ भूखंड)', value: '11,981.95 चौ.मी.', note: '71.33%' },
      { label: 'मध्यवर्ती खुली जागा (उद्यान)', value: '1,682.89 चौ.मी.', note: '10.02%' },
      { label: 'अंतर्गत ९.०० मी. रुंद रस्ते', value: '3,132.67 चौ.मी.', note: '18.65%' },
      { label: 'मंजूर FSI प्रमाण', value: '1.402 प्रो-राटा', note: 'मूळ 1.1' },
      { label: 'मंजुरी प्रस्ताव क्रमांक', value: 'MHADA-26-116587', note: 'गौरव प्रकाश पोडचलवार' },
    ],
    viewAll59Plots: 'सर्व ५९ भूखंडांचे क्षेत्रफळ पहा',
    originalCadPdf: 'मूळ CAD ब्लूप्रिंट PDF',

    // Infrastructure Highlights
    infraItems: [
      {
        num: '०१',
        title: '१८.०० मीटर रुंद मुख्य पोहोच रस्ता',
        desc: 'पश्चिम सीमेवरील १८.०० मीटर रुंद मुख्य रस्त्यावरून थेट प्रवेश, ज्यामुळे कॉर्नर भूखंड #१–९ आणि #५९ यांना उत्कृष्ट दर्शनी भाग मिळतो.',
      },
      {
        num: '०२',
        title: '९.०० मीटरचे अंतर्गत सिमेंट रस्ते',
        desc: 'पाच अंतर्गत ९.०० मीटर रुंद रस्ते, कोपऱ्यांवरील रोड-राऊंडिंग, एलईडी पथदिवे आणि सहज दुहेरी वाहन वाहतुकीची सोय.',
      },
      {
        num: '०३',
        title: '१,६८२.८९ चौ.मी. मध्यवर्ती उद्यान',
        desc: 'लेआउटच्या मध्यभागी जॉगिंग ट्रॅक, सावलीचा अष्टकोनी गझिबो मंडप आणि मुलांसाठी सुरक्षित खेळण्याचे क्षेत्र.',
      },
      {
        num: '०४',
        title: 'स्वतंत्र MSEB व ग्रे-वॉटर सुविधा',
        desc: 'मंजूर नकाशामध्येच २५ चौ.मी. MSEB ट्रान्सफॉर्मर जागा आणि २५ चौ.मी. ग्रे-वॉटर प्रक्रिया प्रकल्पासाठी राखीव क्षेत्र.',
      },
    ],

    // Gallery Section
    galleryKicker: '३डी वास्तू दृश्ये',
    galleryTitle: 'प्रकल्प दृश्य गॅलरी',
    galleryCategories: {
      All: 'सर्व',
      Masterplan: 'मास्टरप्लॅन',
      Infrastructure: 'पायाभूत सुविधा',
      Amenities: 'सोयीसुविधा',
    },
    galleryItems: {
      'aerial-masterplan': {
        title: '५९-भूखंडांचा निवासी मास्टरप्लॅन',
        badge: '११,९८१.९५ चौ.मी. भूखंड',
        description:
          'खसरा क्र. २८६/२/६४ व २८६/२/६५, मौजा दातला, चंद्रपूर येथे १.६८ हेक्टर (१६,७९७.५१ चौ.मी.) निवासी लेआउट.',
      },
      'entrance-gate': {
        title: '१८.०० मीटर रुंद मुख्य प्रवेशद्वार',
        badge: '१८.०० मी. पोहोच रस्ता',
        description:
          '२४/७ सुरक्षा केबिनसह भव्य प्रवेशद्वार कमान, पाम वृक्षांची रांग आणि नागपूर रोड कॉरिडॉरशी थेट जोडणी.',
      },
      'central-park': {
        title: '१,६८२.८९ चौ.मी. मध्यवर्ती उद्यान',
        badge: '४६.३४ मी. × ३४.३५ मी. खुली जागा',
        description:
          'जॉगिंग ट्रॅक, सावलीचा लाकडी गझिबो मंडप आणि लहान मुलांच्या खेळण्यासाठी स्वतंत्र हरित उद्यान.',
      },
      'road-network': {
        title: '९.०० मीटरचे अंतर्गत सिमेंट रस्ते',
        badge: '३,१३२.६७ चौ.मी. रस्ते',
        description:
          'रुंद ९.०० मी. अंतर्गत रस्ते, एलईडी स्ट्रीटलाईट्स, MSEB सबस्टेशन आणि ग्रे-वॉटर पुनर्वापर व्यवस्था.',
      },
      'community-pavilion': {
        title: 'ओपन-एअर फिटनेस व कम्युनिटी पॅव्हेलियन',
        badge: 'आरोग्य व शांतता क्षेत्र',
        description:
          'खुले व्यायाम क्षेत्र, ज्येष्ठ नागरिकांसाठी बसण्याची व्यवस्था आणि मध्यवर्ती हिरवळीसमोर शांत मंदिर मंडप.',
      },
    },

    // Location Section
    locationTitle: 'मौजा दातला येथील उत्तम कनेक्टिव्हिटी',
    locationDesc:
      'चंद्रपूर येथील वेगाने विकसित होणाऱ्या नागपूर रोड कॉरिडॉरवर मौजा दातला येथे १८.०० मीटर मुख्य रस्त्यालगत — शाळा, रुग्णालये आणि शहराच्या मुख्य केंद्रांपासून सहज अंतरावर.',
    siteSurveyLabel: 'प्रकल्प सर्व्हे ठिकाण',
    salesOfficeLabel: 'विक्री व साईट कार्यालय',
    bookingDeskLabel: 'थेट बुकिंग संपर्क',
    openGoogleMaps: 'गुगल मॅप्समध्ये उघडा',
    whatsappPin: 'व्हॉट्सॲप पिन',
    callNow: 'आता कॉल करा',

    // Footer
    footerLayoutPage: '३डी लेआउट नकाशा पृष्ठ',
    footerSchedule: '५९ भूखंडांचा तक्ता',
    footerAdminSignedIn: 'प्रशासक पोर्टल (लॉग-इन)',
    footerAdmin: 'डेव्हलपर प्रशासक',

    // Plot Detail Modal
    cornerPlot: 'कॉर्नर भूखंड',
    plotHash: 'भूखंड क्र. #',
    roadFrontage: 'रस्ता दर्शनी भाग',
    netPlotArea: 'निव्वळ भूखंड क्षेत्रफळ',
    areaSqYards: 'क्षेत्रफळ (चौ. वार)',
    areaSqFeet: 'क्षेत्रफळ (चौ. फूट)',
    dimensions: 'मोजमाप (लांबी × रुंदी)',
    frontRoadWidth: 'समोरच्या रस्त्याची रुंदी',
    wideRoad: 'रुंद रस्ता',
    facing: 'दिशा (मुख)',
    permissibleBua: 'मंजूर बांधकाम क्षेत्र (FSI 1.402)',
    estimatedValue: 'अंदाजित किंमत',
    liveStatus: 'थेट स्थिती',
    whatsapp: 'व्हॉट्सॲप',
    scheduleVisitPrompt: 'साईट व्हिजिट किंवा दरपत्रकासाठी विनंती करा — भूखंड क्र. #',
    requestReceived: 'तुमची विनंती प्राप्त झाली आहे! आमची चंद्रपूर विक्री टीम लवकरच संपर्क करेल.',
    yourName: 'तुमचे नाव',
    phoneOrWhatsapp: 'फोन / व्हॉट्सॲप क्रमांक',
    optionalMessage: 'संदेश किंवा साईट भेटीची वेळ (ऐच्छिक)',
    cancel: 'रद्द करा',
    sending: 'पाठवत आहे...',
    sendRequest: 'विनंती पाठवा',

    // Info Drawer Modal
    modalGalleryTitle: 'प्रकल्प वैशिष्ट्ये व ३डी गॅलरी',
    modalLocationTitle: 'प्रकल्प ठिकाण व क्षेत्रफळ तपशील',
    modalScheduleTitle: 'भूखंड क्षेत्रफळ तक्ता (५९ भूखंड)',
    sanctionedStatement: 'मंजूर लेआउट विवरण (स्केल १:५०० · MHADA-26-116587)',
    totalLand: 'एकूण जमीन',
    plotableArea: 'भूखंड क्षेत्र',
    openSpace: 'खुली जागा',
    internalRoads: 'अंतर्गत रस्ते',
    surroundingBoundaries: 'सभोवतालच्या सीमा',
    westLabel: 'पश्चिम',
    northLabel: 'उत्तर',
    eastLabel: 'पूर्व',
    southLabel: 'दक्षिण',
    officeLabel: 'कार्यालय',
    viewOriginalPdf: 'मूळ मंजूर CAD PDF पहा',
    requestSitePin: 'साईट लोकेशन पिन मागा',
    callSiteOffice: 'कार्यालयाला कॉल करा',
    filterPlotPlaceholder: 'भूखंड क्र. शोधा (1–59)',
    scheduleHint:
      'थेट ३डी कॅमेरा त्या भूखंडावर नेण्यासाठी आणि तपशील पाहण्यासाठी खालील कोणत्याही भूखंडावर क्लिक करा.',
    colPlot: 'भूखंड',
    colAreaSqM: 'क्षेत्र (चौ.मी.)',
    colAreaSqFt: 'क्षेत्र (चौ.फूट)',
    colDimensions: 'मोजमाप',
    colRoad: 'रस्ता',
    colFacing: 'दिशा',
    colStatus: 'स्थिती',
  },
} as const;

export type TranslationSet = (typeof TRANSLATIONS)[Language];

export function translateFacing(facing: string, lang: Language): string {
  if (lang === 'en') return facing;
  return facing
    .replace('Corner NW (Main Rd)', 'वायव्य कॉर्नर (मुख्य रस्ता)')
    .replace('Corner NE', 'ईशान्य कॉर्नर')
    .replace('Corner SW', 'नैऋत्य कॉर्नर')
    .replace('Corner SE', 'आग्नेय कॉर्नर')
    .replace('West (Main Rd)', 'पश्चिम (मुख्य रस्ता)')
    .replace('East', 'पूर्व')
    .replace('West', 'पश्चिम')
    .replace('North', 'उत्तर')
    .replace('South', 'दक्षिण');
}

export function translatePlotType(plotType: string, lang: Language): string {
  if (lang === 'en') return plotType;
  if (plotType === 'Detached') return 'स्वतंत्र (डिटॅच्ड)';
  if (plotType === 'Semi-detached') return 'अर्ध-स्वतंत्र (सेमी-डिटॅच्ड)';
  return plotType;
}
