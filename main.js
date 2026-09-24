/* =========================================================
   SKR NikKah - MAIN.JS
   PART 1 / 2
   ========================================================= */


// =====================================================
// SUPABASE CONNECTION
// =====================================================

const SUPABASE_URL = "https://aikuuqfsyoektgiowrne.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_QnBhfoSE7fK9vBovThfaKQ_KeB29vBu";
    
  
const supabaseClient =
    supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );
    
console.log("✅ Supabase connected");

const PROFILE_KEY = "skrNikkahProfile";
const LANGUAGE_KEY = "skrNikkahLanguage";


let currentLanguage =
    localStorage.getItem(LANGUAGE_KEY) || "ta";
    
    let recordedAudioDuration = 0;



/* =========================================================
   LANGUAGE TEXT
   ========================================================= */

const languageText = {

    /* =========================
       TAMIL
       ========================= */

    ta: {

        tagline:
            "இனிய வாழ்க்கை • நல்ல இணை",

        registerTitle:
            "பதிவு செய்யுங்கள்",

        registerSubtitle:
            "உங்கள் வாழ்க்கையின் புதிய அத்தியாயம் இங்கே தொடங்குகிறது...",

        nameLabel:
            "பெயர்",

        namePlaceholder:
            "உங்கள் பெயரை உள்ளிடுங்கள்",

        genderLabel:
            "பாலினம்",

        male:
            "ஆண்",

        female:
            "பெண்",

        ageLabel:
            "வயது",

        agePlaceholder:
            "வயது (18 - 80)",

        ageHelp:
            "18 முதல் 80 வயதிற்குள் மட்டும்",
            
            complexion: "நிறம்",
height: "உயரம்",
weight: "எடை",
selectComplexion: "நிறத்தை தேர்வு செய்யவும்",
selectHeight: "உயரத்தை தேர்வு செய்யவும்",
selectWeight: "எடையை தேர்வு செய்யவும்",
fair: "வெளிர்",
medium: "மாநிறம்",
dark: "கருமை",

        stateLabel:
            "மாநிலம்",

        districtLabel:
            "மாவட்டம்",

        talukLabel:
            "வட்டம்",

        motherTongueLabel:
            "தாய்மொழி",

        stepEducation:
            "கல்வி & தொழில்",

        educationLabel:
            "படிப்பு",

        educationOptions: {
            school: "பள்ளி",
            higherSecondary: "மேல்நிலைப்பள்ளி",
            diploma: "டிப்ளமோ",
            ug: "இளங்கலை",
            pg: "முதுகலை",
            professional: "தொழில்முறை படிப்பு",
            other: "மற்றவை"
        },
        
        feedbackTitle: "கருத்துக்கள் & புகார்கள்",
feedbackDescription: "உங்கள் கருத்து அல்லது புகாரை எங்களுக்கு தெரிவிக்கலாம்.",
feedbackLabel: "கருத்து / புகார்",
feedbackPlaceholder: "உங்கள் கருத்து அல்லது புகாரை இங்கே எழுதுங்கள்...",
submitFeedbackText: "சமர்ப்பிக்கவும்",
feedbackMenuText: "கருத்துக்கள் & புகார்கள்",

        occupationLabel:
            "வேலை / தொழில்",
            
            monthlyIncomeLabel: "மாத வருமானம்",
    ownHouseLabel: "சொந்த வீடு இருக்கிறதா?",
    ownHouseSelect: "தேர்வு செய்யவும்",
    ownHouseYes: "ஆம்",
    ownHouseNo: "இல்லை",
    ownHouseCountLabel: "எத்தனை சொந்த வீடுகள்?",

        motherNameLabel:
            "தாய் பெயர்",

        fatherNameLabel:
            "தந்தை பெயர்",

        phoneTitle:
            "கைபேசி சரிபார்ப்பு",

        phoneLabel:
            "கைபேசி எண்",

        audioTitle:
            "ஆடியோ அறிமுகம்",

        audioDescription:
            "அதிகபட்சம் 50 வினாடிகள்",

        recordingText:
            "பதிவு செய்யப்படுகிறது...",

        startRecordText:
            "பதிவு செய்யவும்",

        stopRecordText:
            "நிறுத்து",

        playAudioText:
            "Play",

        rulesLink:
            "📜 விதிமுறைகளைப் படிக்க",

        rulesAgreement:
            "விதிமுறைகளை ஏற்கிறேன்",

        feeTitle:
            "₹1000 பதிவு கட்டணம்",

        feeText:
            "₹1000 செலுத்தி பதிவு செய்யுங்கள்",

        payRegisterText:
            "செலுத்தி பதிவு செய்யுங்கள்",

        homeTitle:
            "உங்கள் வாழ்க்கை துணையை இன்று கண்டுபிடியுங்கள்",

        homeDescription:
            "நம்பகமான முஸ்லிம் திருமண தளம்",

        homeRegisterButton:
            "பதிவு செய்யுங்கள்",

        menuHome:
            "முகப்பு",

        menuRegister:
            "பதிவு",

        menuSearch:
            "தேடல்",

        menuProfile:
            "என் பதிவு",

        searchTitle:
            "தேடல்",

        searchGenderLabel:
            "பாலினம்",

        searchStateLabel:
            "மாநிலம்",

        searchDistrictLabel:
            "மாவட்டம்",

        searchTalukLabel:
            "வட்டம்",

        searchButtonText:
            "தேடுங்கள்",

        profileTitle:
            "என் பதிவு",

        select:
            "தேர்வு செய்யவும்",

        selectDistrict:
            "மாவட்டத்தை தேர்வு செய்யவும்",

        selectTaluk:
            "வட்டத்தை தேர்வு செய்யவும்",

        stepFamily:
            "குடும்ப தகவல்",

        noProfile:
            "இன்னும் பதிவு செய்யப்படவில்லை."
    },


    /* =========================
       MALAYALAM
       ========================= */

    ml: {

        tagline:
            "സന്തോഷകരമായ ജീവിതം • നല്ലൊരു പങ്കാളി",

        registerTitle:
            "രജിസ്റ്റർ ചെയ്യുക",

        registerSubtitle:
            "നിങ്ങളുടെ ജീവിതത്തിലെ പുതിയ അധ്യായം ഇവിടെ ആരംഭിക്കുന്നു...",

        nameLabel:
            "പേര്",

        namePlaceholder:
            "നിങ്ങളുടെ പേര് നൽകുക",

        genderLabel:
            "ലിംഗം",

        male:
            "പുരുഷൻ",

        female:
            "സ്ത്രീ",

        ageLabel:
            "പ്രായം",

        agePlaceholder:
            "പ്രായം (18 - 80)",

        ageHelp:
            "18 മുതൽ 80 വയസ്സ് വരെ മാത്രം",
            
            complexion: "നിറം",
height: "ഉയരം",
weight: "ഭാരം",
selectComplexion: "നിറം തിരഞ്ഞെടുക്കുക",
selectHeight: "ഉയരം തിരഞ്ഞെടുക്കുക",
selectWeight: "ഭാരം തിരഞ്ഞെടുക്കുക",
fair: "വെളുപ്പ്",
medium: "ഇടത്തരം",
dark: "കറുപ്പ്",

        stateLabel:
            "സംസ്ഥാനം",

        districtLabel:
            "ജില്ല",

        talukLabel:
            "താലൂക്ക്",

        motherTongueLabel:
            "മാതൃഭാഷ",

        stepEducation:
            "വിദ്യാഭ്യാസം & തൊഴിൽ",

        educationLabel:
            "വിദ്യാഭ്യാസം",

        educationOptions: {
            school: "സ്കൂൾ",
            higherSecondary: "ഹയർ സെക്കൻഡറി",
            diploma: "ഡിപ്ലോമ",
            ug: "ബിരുദം",
            pg: "ബിരുദാനന്തര ബിരുദം",
            professional: "പ്രൊഫഷണൽ പഠനം",
            other: "മറ്റുള്ളവ"
        },
        
        feedbackTitle: "അഭിപ്രായങ്ങളും പരാതികളും",
feedbackDescription: "നിങ്ങളുടെ അഭിപ്രായമോ പരാതിയോ ഞങ്ങളെ അറിയിക്കാം.",
feedbackLabel: "അഭിപ്രായം / പരാതി",
feedbackPlaceholder: "നിങ്ങളുടെ അഭിപ്രായമോ പരാതിയോ ഇവിടെ എഴുതുക...",
submitFeedbackText: "സമർപ്പിക്കുക",
feedbackMenuText: "അഭിപ്രായങ്ങളും പരാതികളും",

        occupationLabel:
            "ജോലി / തൊഴിൽ",
        
        monthlyIncomeLabel: "പ്രതിമാസ വരുമാനം",
    ownHouseLabel: "സ്വന്തമായി വീട് ഉണ്ടോ?",
    ownHouseSelect: "തിരഞ്ഞെടുക്കുക",
    ownHouseYes: "അതെ",
    ownHouseNo: "ഇല്ല",
    ownHouseCountLabel: "എത്ര സ്വന്തം വീടുകൾ?",
        
        motherNameLabel:
            "അമ്മയുടെ പേര്",

        fatherNameLabel:
            "അച്ഛന്റെ പേര്",

        phoneTitle:
            "മൊബൈൽ സ്ഥിരീകരണം",

        phoneLabel:
            "മൊബൈൽ നമ്പർ",

        audioTitle:
            "ഓഡിയോ പരിചയം",

        audioDescription:
            "പരമാവധി 50 സെക്കൻഡ്",

        recordingText:
            "റെക്കോർഡ് ചെയ്യുന്നു...",

        startRecordText:
            "റെക്കോർഡ് ചെയ്യുക",

        stopRecordText:
            "നിർത്തുക",

        playAudioText:
            "Play",

        rulesLink:
            "📜 നിയമങ്ങൾ വായിക്കുക",

        rulesAgreement:
            "നിയമങ്ങൾ അംഗീകരിക്കുന്നു",

        feeTitle:
            "₹1000 രജിസ്ട്രേഷൻ ഫീസ്",

        feeText:
            "₹1000 അടച്ച് രജിസ്റ്റർ ചെയ്യുക",

        payRegisterText:
            "അടച്ച് രജിസ്റ്റർ ചെയ്യുക",

        homeTitle:
            "നിങ്ങളുടെ ജീവിത പങ്കാളിയെ ഇന്ന് കണ്ടെത്തൂ",

        homeDescription:
            "വിശ്വസനീയമായ മുസ്ലിം മാട്രിമോണിയൽ പ്ലാറ്റ്ഫോം",

        homeRegisterButton:
            "രജിസ്റ്റർ ചെയ്യുക",

        menuHome:
            "ഹോം",

        menuRegister:
            "രജിസ്റ്റർ",

        menuSearch:
            "തിരയുക",

        menuProfile:
            "എന്റെ പ്രൊഫൈൽ",

        searchTitle:
            "തിരയുക",

        searchGenderLabel:
            "ലിംഗം",

        searchStateLabel:
            "സംസ്ഥാനം",

        searchDistrictLabel:
            "ജില്ല",

        searchTalukLabel:
            "താലൂക്ക്",

        searchButtonText:
            "തിരയുക",

        profileTitle:
            "എന്റെ പ്രൊഫൈൽ",

        select:
            "തിരഞ്ഞെടുക്കുക",

        selectDistrict:
            "ജില്ല തിരഞ്ഞെടുക്കുക",

        selectTaluk:
            "താലൂക്ക് തിരഞ്ഞെടുക്കുക",

        stepFamily:
            "കുടുംബ വിവരങ്ങൾ",

        noProfile:
            "ഇതുവരെ രജിസ്റ്റർ ചെയ്തിട്ടില്ല."
    },


    /* =========================
       TELUGU
       ========================= */

    te: {

        tagline:
            "మధురమైన జీవితం • మంచి భాగస్వామి",

        registerTitle:
            "నమోదు చేసుకోండి",

        registerSubtitle:
            "మీ జీవితంలోని కొత్త అధ్యాయం ఇక్కడ ప్రారంభమవుతుంది...",

        nameLabel:
            "పేరు",

        namePlaceholder:
            "మీ పేరును నమోదు చేయండి",

        genderLabel:
            "లింగం",

        male:
            "పురుషుడు",

        female:
            "స్త్రీ",

        ageLabel:
            "వయస్సు",

        agePlaceholder:
            "వయస్సు (18 - 80)",

        ageHelp:
            "18 నుండి 80 సంవత్సరాల మధ్య మాత్రమే",
            
            
            complexion: "చర్మవర్ణం",
height: "ఎత్తు",
weight: "బరువు",
selectComplexion: "చర్మవర్ణాన్ని ఎంచుకోండి",
selectHeight: "ఎత్తును ఎంచుకోండి",
selectWeight: "బరువును ఎంచుకోండి",
fair: "తెలుపు",
medium: "మధ్యస్థం",
dark: "నలుపు",

        stateLabel:
            "రాష్ట్రం",

        districtLabel:
            "జిల్లా",

        talukLabel:
            "మండలం",

        motherTongueLabel:
            "మాతృభాష",

        stepEducation:
            "విద్య & వృత్తి",

        educationLabel:
            "విద్య",

        educationOptions: {
            school: "పాఠశాల",
            higherSecondary: "ఉన్నత పాఠశాల",
            diploma: "డిప్లొమా",
            ug: "డిగ్రీ",
            pg: "పోస్ట్ గ్రాడ్యుయేషన్",
            professional: "వృత్తిపరమైన విద్య",
            other: "ఇతరాలు"
        },
        
        feedbackTitle: "అభిప్రాయాలు & ఫిర్యాదులు",
feedbackDescription: "మీ అభిప్రాయం లేదా ఫిర్యాదును మాకు తెలియజేయవచ్చు.",
feedbackLabel: "అభిప్రాయం / ఫిర్యాదు",
feedbackPlaceholder: "మీ అభిప్రాయం లేదా ఫిర్యాదును ఇక్కడ రాయండి...",
submitFeedbackText: "సమర్పించండి",
feedbackMenuText: "అభిప్రాయాలు & ఫిర్యాదులు",

        occupationLabel:
            "ఉద్యోగం / వృత్తి",
            
            monthlyIncomeLabel: "నెలవారీ ఆదాయం",
    ownHouseLabel: "సొంత ఇల్లు ఉందా?",
    ownHouseSelect: "ఎంచుకోండి",
    ownHouseYes: "అవును",
    ownHouseNo: "కాదు",
    ownHouseCountLabel: "ఎన్ని సొంత ఇళ్లు ఉన్నాయి?",

        motherNameLabel:
            "తల్లి పేరు",

        fatherNameLabel:
            "తండ్రి పేరు",

        phoneTitle:
            "మొబైల్ ధృవీకరణ",

        phoneLabel:
            "మొబైల్ నంబర్",

        audioTitle:
            "ఆడియో పరిచయం",

        audioDescription:
            "గరిష్టంగా 50 సెకన్లు",

        recordingText:
            "రికార్డింగ్ జరుగుతోంది...",

        startRecordText:
            "రికార్డ్ చేయండి",

        stopRecordText:
            "ఆపండి",

        playAudioText:
            "Play",

        rulesLink:
            "📜 నియమాలను చదవండి",

        rulesAgreement:
            "నియమాలను అంగీకరిస్తున్నాను",

        feeTitle:
            "₹1000 నమోదు ఫీజు",

        feeText:
            "₹1000 చెల్లించి నమోదు చేసుకోండి",

        payRegisterText:
            "చెల్లించి నమోదు చేసుకోండి",

        homeTitle:
            "మీ జీవిత భాగస్వామిని ఈరోజే కనుగొనండి",

        homeDescription:
            "విశ్వసనీయమైన ముస్లిం మ్యాట్రిమోనియల్ ప్లాట్‌ఫారమ్",

        homeRegisterButton:
            "నమోదు చేసుకోండి",

        menuHome:
            "హోమ్",

        menuRegister:
            "నమోదు",

        menuSearch:
            "వెతకండి",

        menuProfile:
            "నా ప్రొఫైల్",

        searchTitle:
            "వెతకండి",

        searchGenderLabel:
            "లింగం",

        searchStateLabel:
            "రాష్ట్రం",

        searchDistrictLabel:
            "జిల్లా",

        searchTalukLabel:
            "మండలం",

        searchButtonText:
            "వెతకండి",

        profileTitle:
            "నా ప్రొఫైల్",

        select:
            "ఎంచుకోండి",

        selectDistrict:
            "జిల్లాను ఎంచుకోండి",

        selectTaluk:
            "మండలాన్ని ఎంచుకోండి",

        stepFamily:
            "కుటుంబ వివరాలు",

        noProfile:
            "ఇంకా నమోదు చేయలేదు."
    },


    /* =========================
       KANNADA
       ========================= */

    kn: {

        tagline:
            "ಸುಂದರ ಜೀವನ • ಉತ್ತಮ ಸಂಗಾತಿ",

        registerTitle:
            "ನೋಂದಣಿ ಮಾಡಿ",

        registerSubtitle:
            "ನಿಮ್ಮ ಜೀವನದ ಹೊಸ ಅಧ್ಯಾಯ ಇಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ...",

        nameLabel:
            "ಹೆಸರು",

        namePlaceholder:
            "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",

        genderLabel:
            "ಲಿಂಗ",

        male:
            "ಪುರುಷ",

        female:
            "ಮಹಿಳೆ",

        ageLabel:
            "ವಯಸ್ಸು",

        agePlaceholder:
            "ವಯಸ್ಸು (18 - 80)",

        ageHelp:
            "18 ರಿಂದ 80 ವರ್ಷಗಳ ನಡುವೆ ಮಾತ್ರ",
            
            
            complexion: "ಬಣ್ಣ",
    height: "ಎತ್ತರ",
    weight: "ತೂಕ",
    selectComplexion: "ಬಣ್ಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    selectHeight: "ಎತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    selectWeight: "ತೂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    fair: "ತಿಳಿ",
    medium: "ಮಧ್ಯಮ",
    dark: "ಕಪ್ಪು",

        stateLabel:
            "ರಾಜ್ಯ",

        districtLabel:
            "ಜಿಲ್ಲೆ",

        talukLabel:
            "ತಾಲೂಕು",

        motherTongueLabel:
            "ಮಾತೃಭಾಷೆ",

        stepEducation:
            "ಶಿಕ್ಷಣ & ಉದ್ಯೋಗ",

        educationLabel:
            "ಶಿಕ್ಷಣ",

        educationOptions: {
            school: "ಶಾಲೆ",
            higherSecondary: "ಹೈಸ್ಕೂಲ್",
            diploma: "ಡಿಪ್ಲೊಮಾ",
            ug: "ಪದವಿ",
            pg: "ಸ್ನಾತಕೋತ್ತರ ಪದವಿ",
            professional: "ವೃತ್ತಿಪರ ಶಿಕ್ಷಣ",
            other: "ಇತರೆ"
        },
        
        feedbackTitle: "ಅಭಿಪ್ರಾಯಗಳು & ದೂರುಗಳು",
    feedbackDescription: "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಅಥವಾ ದೂರನ್ನು ನಮಗೆ ತಿಳಿಸಬಹುದು.",
    feedbackLabel: "ಅಭಿಪ್ರಾಯ / ದೂರು",
    feedbackPlaceholder: "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಅಥವಾ ದೂರನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...",
    submitFeedbackText: "ಸಲ್ಲಿಸಿ",
    feedbackMenuText: "ಅಭಿಪ್ರಾಯಗಳು & ದೂರುಗಳು",

        occupationLabel:
            "ಉದ್ಯೋಗ / ವೃತ್ತಿ",
            
            monthlyIncomeLabel: "ಮಾಸಿಕ ಆದಾಯ",
    ownHouseLabel: "ಸ್ವಂತ ಮನೆ ಇದೆಯೇ?",
    ownHouseSelect: "ಆಯ್ಕೆಮಾಡಿ",
    ownHouseYes: "ಹೌದು",
    ownHouseNo: "ಇಲ್ಲ",
    ownHouseCountLabel: "ಎಷ್ಟು ಸ್ವಂತ ಮನೆಗಳಿವೆ?",

        motherNameLabel:
            "ತಾಯಿಯ ಹೆಸರು",

        fatherNameLabel:
            "ತಂದೆಯ ಹೆಸರು",

        phoneTitle:
            "ಮೊಬೈಲ್ ಪರಿಶೀಲನೆ",

        phoneLabel:
            "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",

        audioTitle:
            "ಆಡಿಯೋ ಪರಿಚಯ",

        audioDescription:
            "ಗರಿಷ್ಠ 50 ಸೆಕೆಂಡುಗಳು",

        recordingText:
            "ರೆಕಾರ್ಡಿಂಗ್ ನಡೆಯುತ್ತಿದೆ...",

        startRecordText:
            "ರೆಕಾರ್ಡ್ ಮಾಡಿ",

        stopRecordText:
            "ನಿಲ್ಲಿಸಿ",

        playAudioText:
            "Play",

        rulesLink:
            "📜 ನಿಯಮಗಳನ್ನು ಓದಿ",

        rulesAgreement:
            "ನಿಯಮಗಳನ್ನು ಒಪ್ಪುತ್ತೇನೆ",

        feeTitle:
            "₹1000 ನೋಂದಣಿ ಶುಲ್ಕ",

        feeText:
            "₹1000 ಪಾವತಿಸಿ ನೋಂದಣಿ ಮಾಡಿ",

        payRegisterText:
            "ಪಾವತಿಸಿ ನೋಂದಣಿ ಮಾಡಿ",

        homeTitle:
            "ನಿಮ್ಮ ಜೀವನ ಸಂಗಾತಿಯನ್ನು ಇಂದು ಕಂಡುಕೊಳ್ಳಿ",

        homeDescription:
            "ವಿಶ್ವಾಸಾರ್ಹ ಮುಸ್ಲಿಂ ಮ್ಯಾಟ್ರಿಮೋನಿಯಲ್ ವೇದಿಕೆ",

        homeRegisterButton:
            "ನೋಂದಣಿ ಮಾಡಿ",

        menuHome:
            "ಮುಖಪುಟ",

        menuRegister:
            "ನೋಂದಣಿ",

        menuSearch:
            "ಹುಡುಕು",

        menuProfile:
            "ನನ್ನ ಪ್ರೊಫೈಲ್",

        searchTitle:
            "ಹುಡುಕು",

        searchGenderLabel:
            "ಲಿಂಗ",

        searchStateLabel:
            "ರಾಜ್ಯ",

        searchDistrictLabel:
            "ಜಿಲ್ಲೆ",

        searchTalukLabel:
            "ತಾಲೂಕು",

        searchButtonText:
            "ಹುಡುಕು",

        profileTitle:
            "ನನ್ನ ಪ್ರೊಫೈல்",

        select:
            "ಆಯ್ಕೆಮಾಡಿ",

        selectDistrict:
            "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        selectTaluk:
            "ತಾಲೂಕನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        stepFamily:
            "ಕುಟುಂಬದ ವಿವರಗಳು",

        noProfile:
            "ಇನ್ನೂ ನೋಂದಣಿ ಮಾಡಲಾಗಿಲ್ಲ."
    }
};

/* =========================================================
   RULES DATA
   ========================================================= */

const rulesTextData = {

    ta: {

        title:
            "📜 SKR NikKah விதிமுறைகள்",

        close:
            "✓ மூடு",

        rules: [

            [
                "1. சரியான தகவல்கள்",
                "பதிவு செய்யும் போது உங்கள் உண்மையான மற்றும் சரியான தகவல்களை மட்டுமே வழங்க வேண்டும்."
            ],

            [
                "2. புகைப்படம்",
                "பதிவேற்றும் புகைப்படம் உங்களுடையதாகவும் பொருத்தமானதாகவும் இருக்க வேண்டும்."
            ],

            [
                "3. தவறான தகவல்கள்",
                "போலியான பெயர், வயது, தொழில் அல்லது வேறு தவறான தகவல்களை வழங்கக்கூடாது."
            ],

            [
                "4. மற்ற உறுப்பினர்களுக்கு மரியாதை",
                "மற்ற உறுப்பினர்களை தொந்தரவு செய்தல் அல்லது தவறாக பயன்படுத்துதல் அனுமதிக்கப்படாது."
            ],

            [
                "5. Contact Number",
                "Contact Number பெறுவது paid feature ஆகும். Contact details-ஐ தவறாக பயன்படுத்தக்கூடாது."
            ],

            [
                "6. Admin Approval",
                "Registration முடிந்த உடனே profile பொதுவாக காட்டப்படாது. Admin approval கிடைத்த பிறகே profile activate செய்யப்படும்."
            ],

            [
                "7. Profile பாதுகாப்பு",
                "மற்ற உறுப்பினர்களின் profile தகவல்களை அவர்களின் அனுமதியின்றி பகிரக்கூடாது."
            ],

            [
                "8. Account நடவடிக்கை",
                "விதிமுறைகளை மீறும் profile-ஐ Admin review செய்து suspend அல்லது remove செய்யலாம்."
            ],

            [
                "9. Acceptance",
                "Registration செய்வதன் மூலம் மேலே உள்ள விதிமுறைகளை படித்து புரிந்துகொண்டு ஏற்றுக்கொள்கிறீர்கள்."
            ]
        ]
    },


    ml: {

        title:
            "📜 SKR NikKah നിയമങ്ങൾ",

        close:
            "✓ അടയ്ക്കുക",

        rules: [

            [
                "1. ശരിയായ വിവരങ്ങൾ",
                "രജിസ്റ്റർ ചെയ്യുമ്പോൾ നിങ്ങളുടെ യഥാർത്ഥവും ശരിയായതുമായ വിവരങ്ങൾ മാത്രം നൽകണം."
            ],

            [
                "2. ഫോട്ടോ",
                "അപ്‌ലോഡ് ചെയ്യുന്ന ഫോട്ടോ നിങ്ങളുടേതും അനുയോജ്യവുമായിരിക്കണം."
            ],

            [
                "3. തെറ്റായ വിവരങ്ങൾ",
                "വ്യാജ പേര്, വയസ്സ്, ജോലി അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ നൽകാൻ പാടില്ല."
            ],

            [
                "4. മറ്റ് അംഗങ്ങളോടുള്ള ബഹുമാനം",
                "മറ്റ് അംഗങ്ങളെ ശല്യപ്പെടുത്തുകയോ അപമാനിക്കുകയോ ദുരുപയോഗം ചെയ്യുകയോ അനുവദനീയമല്ല."
            ],

            [
                "5. Contact Number",
                "Contact Number ലഭിക്കുന്നത് paid feature ആണ്. Contact details ദുരുപയോഗം ചെയ്യരുത്."
            ],

            [
                "6. Admin Approval",
                "Registration കഴിഞ്ഞ ഉടൻ profile പൊതുവായി കാണിക്കില്ല. Admin approval ലഭിച്ചതിന് ശേഷമേ profile activate ചെയ്യൂ."
            ],

            [
                "7. Profile സുരക്ഷ",
                "മറ്റ് അംഗങ്ങളുടെ profile വിവരങ്ങൾ അവരുടെ അനുമതിയില്ലാതെ പങ്കിടരുത്."
            ],

            [
                "8. Account നടപടി",
                "നിയമങ്ങൾ ലംഘിക്കുന്ന profile Admin review ചെയ്ത് suspend അല്ലെങ്കിൽ remove ചെയ്യാം."
            ],

            [
                "9. Acceptance",
                "Registration ചെയ്യുന്നതിലൂടെ മുകളിലുള്ള നിയമങ്ങൾ വായിച്ച് മനസ്സിലാക്കി അംഗീകരിക്കുന്നു."
            ]
        ]
    },


    te: {

        title:
            "📜 SKR NikKah నియమాలు",

        close:
            "✓ మూసివేయి",

        rules: [

            [
                "1. సరైన సమాచారం",
                "నమోదు చేసేటప్పుడు మీ నిజమైన మరియు సరైన సమాచారాన్ని మాత్రమే ఇవ్వాలి."
            ],

            [
                "2. ఫోటో",
                "అప్‌లోడ్ చేసే ఫోటో మీది మరియు తగినదిగా ఉండాలి."
            ],

            [
                "3. తప్పుడు సమాచారం",
                "నకిలీ పేరు, వయస్సు, ఉద్యోగం లేదా ఇతర తప్పుడు సమాచారాన్ని ఇవ్వకూడదు."
            ],

            [
                "4. ఇతర సభ్యులకు గౌరవం",
                "ఇతర సభ్యులను వేధించడం లేదా దుర్వినియోగం చేయడం అనుమతించబడదు."
            ],

            [
                "5. Contact Number",
                "Contact Number పొందడం paid feature. Contact details ను దుర్వినియోగం చేయకూడదు."
            ],

            [
                "6. Admin Approval",
                "Registration పూర్తైన వెంటనే profile పబ్లిక్‌గా చూపించబడదు. Admin approval తర్వాత మాత్రమే profile activate అవుతుంది."
            ],

            [
                "7. Profile భద్రత",
                "ఇతర సభ్యుల profile సమాచారాన్ని వారి అనుమతి లేకుండా పంచకూడదు."
            ],

            [
                "8. Account చర్య",
                "నియమాలను ఉల్లంఘించే profile ను Admin review చేసి suspend లేదా remove చేయవచ్చు."
            ],

            [
                "9. Acceptance",
                "Registration చేయడం ద్వారా పై నియమాలను చదివి అర్థం చేసుకుని అంగీకరిస్తున్నారు."
            ]
        ]
    },


    kn: {

        title:
            "📜 SKR NikKah ನಿಯಮಗಳು",

        close:
            "✓ ಮುಚ್ಚಿ",

        rules: [

            [
                "1. ಸರಿಯಾದ ಮಾಹಿತಿ",
                "ನೋಂದಣಿ ಮಾಡುವಾಗ ನಿಮ್ಮ ನಿಜವಾದ ಮತ್ತು ಸರಿಯಾದ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನೀಡಬೇಕು."
            ],

            [
                "2. ಫೋಟೋ",
                "ಅಪ್‌ಲೋಡ್ ಮಾಡುವ ಫೋಟೋ ನಿಮ್ಮದೇ ಆಗಿದ್ದು ಸೂಕ್ತವಾಗಿರಬೇಕು."
            ],

            [
                "3. ತಪ್ಪು ಮಾಹಿತಿ",
                "ನಕಲಿ ಹೆಸರು, ವಯಸ್ಸು, ಉದ್ಯೋಗ ಅಥವಾ ಇತರ ತಪ್ಪು ಮಾಹಿತಿಯನ್ನು ನೀಡಬಾರದು."
            ],

            [
                "4. ಇತರ ಸದಸ್ಯರಿಗೆ ಗೌರವ",
                "ಇತರ ಸದಸ್ಯರಿಗೆ ತೊಂದರೆ ನೀಡುವುದು ಅಥವಾ ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳುವುದು ಅನುಮತಿಸಲಾಗುವುದಿಲ್ಲ."
            ],

            [
                "5. Contact Number",
                "Contact Number ಪಡೆಯುವುದು paid feature ಆಗಿದೆ. Contact details ಅನ್ನು ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳಬಾರದು."
            ],

            [
                "6. Admin Approval",
                "Registration ಪೂರ್ಣಗೊಂಡ ತಕ್ಷಣ profile ಸಾರ್ವಜನಿಕವಾಗಿ ತೋರಿಸಲಾಗುವುದಿಲ್ಲ. Admin approval ನಂತರ ಮಾತ್ರ profile activate ಆಗುತ್ತದೆ."
            ],

            [
                "7. Profile ಸುರಕ್ಷತೆ",
                "ಇತರ ಸದಸ್ಯರ profile ಮಾಹಿತಿಯನ್ನು ಅವರ ಅನುಮತಿಯಿಲ್ಲದೆ ಹಂಚಿಕೊಳ್ಳಬಾರದು."
            ],

            [
                "8. Account ಕ್ರಮ",
                "ನಿಯಮಗಳನ್ನು ಉಲ್ಲಂಘಿಸುವ profile ಅನ್ನು Admin review ಮಾಡಿ suspend ಅಥವಾ remove ಮಾಡಬಹುದು."
            ],

            [
                "9. Acceptance",
                "Registration ಮಾಡುವ ಮೂಲಕ ಮೇಲಿನ ನಿಯಮಗಳನ್ನು ಓದಿ, ಅರ್ಥಮಾಡಿಕೊಂಡು ಒಪ್ಪಿಕೊಳ್ಳುತ್ತೀರಿ."
            ]
        ]
    }
};


/* =========================================================
   SHORTCUT
   ========================================================= */

function $(id) {

    return document.getElementById(id);
}


/* =========================================================
   ADD OPTION
   ========================================================= */

function addOption(
    select,
    value,
    text
) {

    if (!select) return;

    const option =
        document.createElement(
            "option"
        );

    option.value =
        value;

    option.textContent =
        text;

    select.appendChild(
        option
    );
}


/* =========================================================
   SELECT LANGUAGE
   ========================================================= */

function selectLanguage(language) {
    
    console.log(
        "Language button pressed:",
        language
    );
    
    
    if (!languageText[language]) {
        
        console.error(
            "❌ Invalid language:",
            language
        );
        
        return;
    }
    
    
    if (
        !window.locationData ||
        !window.locationData[language]
    ) {
        
        console.error(
            "❌ Location data missing for:",
            language
        );
        
        return;
    }
    
    
    /* -----------------------------------------
       SET CURRENT LANGUAGE
       ----------------------------------------- */
    
    currentLanguage =
        language;
    
    
    console.log(
        "CURRENT LANGUAGE =",
        currentLanguage
    );
    
    
    /* -----------------------------------------
       SAVE LANGUAGE
       ----------------------------------------- */
    
    localStorage.setItem(
        LANGUAGE_KEY,
        currentLanguage
    );
    
    
    /* -----------------------------------------
       HIDE LANGUAGE SCREEN
       ----------------------------------------- */
    
    const languageScreen =
        $("languageScreen");
    
    
    if (languageScreen) {
        
        languageScreen.style.display =
            "none";
    }
    
    
    /* -----------------------------------------
       SHOW MAIN APP
       ----------------------------------------- */
    
    const mainApp =
        $("mainApp");
    
    
    if (!mainApp) {
        
        console.error(
            "❌ mainApp not found"
        );
        
        return;
    }
    
    
    mainApp.classList.remove(
        "hidden"
    );
    
    
    mainApp.style.display =
        "block";
    
    
    /* -----------------------------------------
       UPDATE ALL LANGUAGE TEXT
       ----------------------------------------- */
    
    updateLanguageUI();
    
    

    /* -----------------------------------------
       LOAD LOCATION
       ----------------------------------------- */
    
    loadStates();
    
    
    /* -----------------------------------------
       LOAD MOTHER TONGUE
       ----------------------------------------- */
    
    loadMotherTongue();
    
    
    /* -----------------------------------------
       LOAD EDUCATION
       ----------------------------------------- */
    
    if (
        typeof loadEducation ===
        "function"
    ) {
        
        loadEducation();
    }
    
    
    /* -----------------------------------------
       OPEN HOME
       ----------------------------------------- */
    
    showHome();
    
    
    console.log(
        "Family language:",
        currentLanguage
    );
    
    
    console.log(
        "✅ Language selected:",
        currentLanguage
    );
    
    
    console.log(
        "✅ Main app opened"
    );
}



/* =========================================================
   CHANGE LANGUAGE
   ========================================================= */

function changeLanguage(language) {

    selectLanguage(
        language
    );
}


/* =========================================================
   UPDATE LANGUAGE UI
   ========================================================= */

function updateLanguageUI() {

    const text =
        languageText[
            currentLanguage
        ];


    if (!text) return;


    document.documentElement.lang =
        currentLanguage;


    const textMap = {

        tagline:
            text.tagline,

        registerTitle:
            text.registerTitle,

        registerSubtitle:
            text.registerSubtitle,

        nameLabel:
            text.nameLabel,

        genderLabel:
            text.genderLabel,

        ageLabel:
            text.ageLabel,

        ageHelp:
            text.ageHelp,

        stateLabel:
            text.stateLabel,

        districtLabel:
            text.districtLabel,

        talukLabel:
            text.talukLabel,

        motherTongueLabel:
            text.motherTongueLabel,

        educationLabel:
            text.educationLabel,

        occupationLabel:
            text.occupationLabel,
        
        monthlyIncomeLabel:
    text.monthlyIncomeLabel,
    
    ownHouseLabel:
    text.ownHouseLabel,
    
    ownHouseSelect:
    text.ownHouseSelect,
    
    ownHouseYes:
    text.ownHouseYes,
    
    ownHouseNo:
    text.ownHouseNo,
    
    ownHouseCountLabel:
    text.ownHouseCountLabel,

        motherNameLabel:
            text.motherNameLabel,

        fatherNameLabel:
            text.fatherNameLabel,

        phoneTitle:
            text.phoneTitle,

        phoneLabel:
            text.phoneLabel,

        audioTitle:
            text.audioTitle,

        audioDescription:
            text.audioDescription,

        recordingText:
            text.recordingText,

        startRecordText:
            text.startRecordText,

        stopRecordText:
            text.stopRecordText,
            
           playAudioText:
            text.playAudioText,

        rulesLink:
            text.rulesLink,

        rulesAgreement:
            text.rulesAgreement,

        registrationFeeTitle:
            text.feeTitle,

        registrationFeeText:
            text.feeText,

        payRegisterText:
            text.payRegisterText,

        homeTitle:
            text.homeTitle,

        homeDescription:
            text.homeDescription,

        homeRegisterButton:
            text.homeRegisterButton,

        menuHome:
            text.menuHome,

        menuRegister:
            text.menuRegister,

        menuSearch:
            text.menuSearch,

        menuProfile:
            text.menuProfile,

        searchTitle:
            text.searchTitle,

        searchGenderLabel:
            text.searchGenderLabel,

        searchStateLabel:
            text.searchStateLabel,

        searchDistrictLabel:
            text.searchDistrictLabel,

        searchTalukLabel:
            text.searchTalukLabel,

        searchButtonText:
            text.searchButtonText,

        myProfileTitle:
            text.profileTitle,

                noProfileText:
            text.noProfile,
            
            stepFamily:
            text.stepFamily,
            
            familyInfoTitle: text.stepFamily,
            
            feedbackTitle:
    text.feedbackTitle,

feedbackDescription:
    text.feedbackDescription,

feedbackLabel:
    text.feedbackLabel,

submitFeedbackText:
    text.submitFeedbackText,

feedbackMenuText:
    text.feedbackMenuText,
        };
        
        
        Object.keys(
            textMap
        ).forEach(
            function(id) {
                
                const element =
                    $(id);
                
                if (element) {
                    
                    element.textContent =
                        textMap[id];
                }
            }
        );
        
        
        /* =====================================================
           PLACEHOLDERS
           ===================================================== */
        
        if ($("name")) {
            
            $("name").placeholder =
                text.namePlaceholder;
        }
        
        
        if ($("age")) {
            
            $("age").placeholder =
                text.agePlaceholder;
        }
        
        
     /* =====================================================
   EDUCATION OPTIONS
   ===================================================== */

if (text.educationOptions) {

    const educationOptions =
        text.educationOptions;

    if ($("educationSchool")) {
        $("educationSchool").textContent =
            educationOptions.school;
    }

    if ($("educationHigherSecondary")) {
        $("educationHigherSecondary").textContent =
            educationOptions.higherSecondary;
    }

    if ($("educationDiploma")) {
        $("educationDiploma").textContent =
            educationOptions.diploma;
    }

    if ($("educationUG")) {
        $("educationUG").textContent =
            educationOptions.ug;
    }

    if ($("educationPG")) {
        $("educationPG").textContent =
            educationOptions.pg;
    }

    if ($("educationProfessional")) {
        $("educationProfessional").textContent =
            educationOptions.professional;
    }

    if ($("educationOther")) {
        $("educationOther").textContent =
            educationOptions.other;
    }
}
        
        if ($("occupation")) {
            
            $("occupation").placeholder =
                text.occupationLabel;
        }
        
        const monthlyIncome =
    $("monthlyIncome");

if (monthlyIncome) {
    monthlyIncome.placeholder =
        text.monthlyIncomeLabel;
}

const occupation =
    $("occupation");

if (occupation) {
    occupation.placeholder =
        text.occupationLabel;
}

const feedbackText = $("feedbackText");

if (feedbackText) {
    feedbackText.placeholder =
        text.feedbackPlaceholder;
}

const ownHouseCount =
    $("ownHouseCount");

if (ownHouseCount) {
    ownHouseCount.placeholder =
        currentLanguage === "ta" ?
        "1" :
        currentLanguage === "ml" ?
        "1" :
        currentLanguage === "te" ?
        "1" :
        "1";
}
        
        
        if ($("motherName")) {
            
            $("motherName").placeholder =
                text.motherNameLabel;
        }
        
        
        if ($("fatherName")) {
            
            $("fatherName").placeholder =
                text.fatherNameLabel;
        }
        
        
        if ($("phone")) {
            
            $("phone").placeholder =
                text.phoneLabel;
        }
        
        
        /* =====================================================
           GENDER
           ===================================================== */
        
        if ($("maleText")) {
            
            $("maleText").textContent =
                text.male;
        }
        
        
        if ($("femaleText")) {
            
            $("femaleText").textContent =
                text.female;
        }
        
        
        /* =====================================================
           ACTIVE LANGUAGE
           ===================================================== */
        
        updateActiveLanguageButton();
        
        
        /* =====================================================
           MOTHER TONGUE
           ===================================================== */
        
        loadMotherTongue();
        
        
        /* =====================================================
           RULES
           ===================================================== */
        
        updateRulesLanguage();

        
        

        
        }



/* =========================================================
   ACTIVE LANGUAGE
   ========================================================= */

function updateActiveLanguageButton() {

    document
        .querySelectorAll(
            ".language-btn"
        )
        .forEach(
            function(button) {

                button.classList.toggle(
                    "active",
                    button.dataset.language ===
                    currentLanguage
                );
            }
        );
}


/* =========================================================
   HOME
   ========================================================= */

function showHome() {

    closeMenu();

    hideAllSections();


    const section =
        $("homeSection");


    if (section) {

        section.classList.add(
            "active-section"
        );

        section.style.display =
            "block";
    }
}


/* =========================================================
   REGISTRATION
   ========================================================= */

function showRegistration() {

    closeMenu();

    hideAllSections();


    const section =
        $("registerSection");


    if (section) {

        section.classList.add(
            "active-section"
        );

        section.style.display =
            "block";
    }


    loadStates();

    loadMotherTongue();
}


/* =========================================================
   SEARCH
   ========================================================= */

function showSearch() {

    closeMenu();

    hideAllSections();


    const section =
        $("searchSection");


    if (section) {

        section.classList.add(
            "active-section"
        );

        section.style.display =
            "block";
    }


    loadSearchStates();
}

function showFeedback() {

    // எல்லா sections-ஐ hide செய்யவும்
    document.querySelectorAll(".app-section").forEach(function(section) {
        section.style.display = "none";
    });

    // Feedback section மட்டும் show செய்யவும்
    const feedbackSection = document.getElementById("feedbackSection");

    if (feedbackSection) {
        feedbackSection.style.display = "block";
    }

    // Menu இருந்தால் close செய்யவும்
    if (typeof closeMenu === "function") {
        closeMenu();
    }

    console.log("✅ Feedback section opened");
}


// =====================================================
// ADMIN LOGIN - SUPABASE
// =====================================================

async function adminLogin() {
    
    const email =
        $("adminEmail")?.value.trim() || "";
    
    const password =
        $("adminPassword")?.value || "";
    
    const message =
        $("adminLoginMessage");
    
    if (!email || !password) {
        
        if (message) {
            message.textContent =
                "Email மற்றும் Password உள்ளிடவும்.";
        }
        
        return;
    }
    
    if (message) {
        message.textContent = "Login செய்கிறது...";
    }
    
    const { data, error } =
    await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });
    
  if (error) {
    
    console.error("Admin login error:", error);
    
    if (message) {
        message.textContent =
            "❌ " + error.message;
    }
    
    return;
}
    
    console.log("✅ Admin Supabase login success");
    
    if (message) {
        message.textContent =
            "✅ Admin Login வெற்றி!";
    }
    
    const loginSection =
        $("adminLoginSection");
    
    if (loginSection) {
        loginSection.style.display = "none";
    }
    
    const mainApp =
        $("mainApp");
    
    if (mainApp) {
        mainApp.style.display = "block";
    }
}   
/* =========================================================
   MY PROFILE
   ========================================================= */

function showMyProfile() {

    closeMenu();

    hideAllSections();


    const section =
        $("profileSection");


    if (section) {

        section.classList.add(
            "active-section"
        );

        section.style.display =
            "block";
    }


    loadSavedProfile();
}


/* =========================================================
   HIDE ALL SECTIONS
   ========================================================= */

function hideAllSections() {

    document
        .querySelectorAll(
            ".main-container .app-section"
        )
        .forEach(
            function(section) {

                section.classList.remove(
                    "active-section"
                );

                section.style.display =
                    "none";
            }
        );
}


/* =========================================================
   SIDE MENU
   ========================================================= */

function toggleMenu() {

    const menu =
        $("sideMenu");


    if (!menu) return;


    menu.classList.toggle(
        "open"
    );
}


function closeMenu() {

    const menu =
        $("sideMenu");


    if (!menu) return;


    menu.classList.remove(
        "open"
    );
}


/* =========================================================
   LOCATION - LOAD STATES
   ========================================================= */

function loadStates() {

    const stateSelect =
        $("state");

    const districtSelect =
        $("district");

    const talukSelect =
        $("taluk");


    if (
        !stateSelect ||
        !districtSelect ||
        !talukSelect
    ) {

        return;
    }


    const languageData =
        window.locationData &&
        window.locationData[
            currentLanguage
        ];


    if (
        !languageData ||
        !languageData.states
    ) {

        console.error(
            "❌ Location data missing for:",
            currentLanguage
        );

        return;
    }


    stateSelect.innerHTML =
        "";

    districtSelect.innerHTML =
        "";

    talukSelect.innerHTML =
        "";


    const stateKeys =
        Object.keys(
            languageData.states
        );


    stateKeys.forEach(
        function(stateKey) {

            const stateData =
                languageData.states[
                    stateKey
                ];


            addOption(
                stateSelect,
                stateKey,
                stateData.name
            );
        }
    );


    /*
       Tamil:
       Tamil Nadu

       Malayalam:
       Kerala

       Telugu:
       Andhra Pradesh
       Telangana

       Kannada:
       Karnataka
    */

    if (
        stateKeys.length > 0
    ) {

        stateSelect.value =
            stateKeys[0];

        loadDistricts();
    }
}


/* =========================================================
   LOCATION - LOAD DISTRICTS
   ========================================================= */

function loadDistricts() {

    const stateSelect =
        $("state");

    const districtSelect =
        $("district");

    const talukSelect =
        $("taluk");


    if (
        !stateSelect ||
        !districtSelect ||
        !talukSelect
    ) return;


    const languageData =
        window.locationData &&
        window.locationData[
            currentLanguage
        ];


    if (
        !languageData ||
        !languageData.states
    ) return;


    const stateData =
        languageData.states[
            stateSelect.value
        ];


    if (!stateData) return;


    const text =
        languageText[
            currentLanguage
        ];


    districtSelect.innerHTML =
        "";

    talukSelect.innerHTML =
        "";


    addOption(
        districtSelect,
        "",
        text.selectDistrict
    );


    addOption(
        talukSelect,
        "",
        text.selectTaluk
    );


    const districts =
        stateData.districts ||
        {};


    Object.keys(
        districts
    ).forEach(
        function(districtKey) {

            addOption(
                districtSelect,
                districtKey,
                districts[
                    districtKey
                ]
            );
        }
    );
}


/* =========================================================
   LOCATION - LOAD TALUKS
   ========================================================= */

function loadTaluks() {

    const stateSelect =
        $("state");

    const districtSelect =
        $("district");

    const talukSelect =
        $("taluk");


    if (
        !stateSelect ||
        !districtSelect ||
        !talukSelect
    ) return;


    const languageData =
        window.locationData &&
        window.locationData[
            currentLanguage
        ];


    if (
        !languageData ||
        !languageData.states
    ) return;


    const stateData =
        languageData.states[
            stateSelect.value
        ];


    if (!stateData) return;


    const text =
        languageText[
            currentLanguage
        ];


    talukSelect.innerHTML =
        "";


    addOption(
        talukSelect,
        "",
        text.selectTaluk
    );


    const taluks =
        stateData.taluks &&
        stateData.taluks[
            districtSelect.value
        ];


    if (!taluks) return;


    taluks.forEach(
        function(taluk) {

            addOption(
                talukSelect,
                taluk,
                taluk
            );
        }
    );
}


/* =========================================================
   MOTHER TONGUE
   ========================================================= */

function loadMotherTongue() {

    const select =
        $("motherTongue");


    if (!select) return;


    select.innerHTML =
        "";


    /* Tamil Nadu */

    if (
        currentLanguage ===
        "ta"
    ) {

        addOption(
            select,
            "ta",
            "தமிழ்"
        );

        addOption(
            select,
            "ur",
            "உருது"
        );

        return;
    }


    /* Kerala */

    if (
        currentLanguage ===
        "ml"
    ) {

        addOption(
            select,
            "ml",
            "മലയാളം"
        );

        select.value =
            "ml";

        return;
    }


    /* Andhra Pradesh / Telangana */

    if (
        currentLanguage ===
        "te"
    ) {

        addOption(
            select,
            "te",
            "తెలుగు"
        );

        select.value =
            "te";

        return;
    }


    /* Karnataka */

    if (
        currentLanguage ===
        "kn"
    ) {

        addOption(
            select,
            "kn",
            "ಕನ್ನಡ"
        );

        select.value =
            "kn";

        return;
    }
}


/* =========================================================
   AGE LIMIT
   ========================================================= */

function limitAge(input) {

    if (!input) return;


    let value =
        Number(
            input.value
        );


    if (
        value > 80
    ) {

        input.value =
            80;
    }


    if (
        input.value !== "" &&
        value < 18
    ) {

        input.value =
            18;
    }
}


/* =========================================================
   RULES - UPDATE
   ========================================================= */

function updateRulesLanguage() {

    const data =
        rulesTextData[
            currentLanguage
        ];


    if (!data) return;


    const modalTitle =
        document.querySelector(
            "#rulesModal h2"
        );


    const rulesContent =
        $("rulesContent");


    const closeText =
        $("rulesCloseText");


    if (modalTitle) {

        modalTitle.textContent =
            data.title;
    }


    if (rulesContent) {

        rulesContent.innerHTML =
            "";


        data.rules.forEach(
            function(rule) {

                const heading =
                    document.createElement(
                        "h3"
                    );


                heading.textContent =
                    rule[0];


                const paragraph =
                    document.createElement(
                        "p"
                    );


                paragraph.textContent =
                    rule[1];


                rulesContent.appendChild(
                    heading
                );


                rulesContent.appendChild(
                    paragraph
                );
            }
        );
    }


    if (closeText) {

        closeText.textContent =
            data.close;
    }
}


/* =========================================================
   SHOW RULES
   ========================================================= */

function showRules() {

    const modal =
        $("rulesModal");


    if (!modal) return;


    updateRulesLanguage();


    modal.classList.remove(
        "hidden"
    );


    modal.style.display =
        "block";
}


/* =========================================================
   CLOSE RULES
   ========================================================= */

function closeRules() {

    const modal =
        $("rulesModal");


    if (!modal) return;


    modal.classList.add(
        "hidden"
    );


    modal.style.display =
        "none";
}


/* =========================================================
   END OF PART 1
   ========================================================= */
   /* =========================================================
   SKR NikKah - MAIN.JS
   PART 2 / 2
   ========================================================= */
/* =========================================================
   AUDIO RECORDING
   Maximum: 50 seconds
   ========================================================= */

let mediaRecorder = null;
let audioChunks = [];
let audioBlob = null;
let audioURL = null;

let recordingTimer = null;
let recordingInterval = null;
let recordingStartTime = 0;

let audioPlayer = null;


/* =========================================================
   FORMAT TIME
   ========================================================= */

function formatTime(seconds) {

    seconds = Math.max(
        0,
        Math.floor(
            Number(seconds) || 0
        )
    );

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0")
    );
}


/* =========================================================
   AUDIO UI
   ========================================================= */

function updateAudioUI(seconds) {

    const timer =
        $("audioTimer");

    const progressBar =
        $("audioProgressBar");

    const recordIndicator =
        $("recordIndicator");


    if (timer) {

        timer.textContent =
            formatTime(seconds) +
            " / 00:50";
    }


    if (progressBar) {

        const percent =
            Math.min(
                100,
                (seconds / 50) * 100
            );

        progressBar.style.width =
            percent + "%";
    }


    if (recordIndicator) {

        if (
            mediaRecorder &&
            mediaRecorder.state ===
            "recording"
        ) {

            recordIndicator.classList.remove(
                "hidden"
            );

        }
        else {

            recordIndicator.classList.add(
                "hidden"
            );
        }
    }
}


/* =========================================================
   RESET AUDIO UI
   ========================================================= */

function resetAudioUI() {

    updateAudioUI(0);


    const pauseButton =
        $("pauseAudioButton");

    if (pauseButton) {

        pauseButton.classList.add(
            "hidden"
        );
    }
}


/* =========================================================
   START RECORDING
   ========================================================= */

async function startRecording() {

    try {

        if (
            !navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia
        ) {

            alert(
                "Audio recording is not supported on this device/browser."
            );

            return;
        }


        const stream =
            await navigator.mediaDevices.getUserMedia({
                audio: true
            });


        audioChunks = [];

        audioBlob = null;


        if (audioURL) {

            URL.revokeObjectURL(
                audioURL
            );

            audioURL = null;
        }


        mediaRecorder =
            new MediaRecorder(
                stream
            );


        mediaRecorder.ondataavailable =
            function(event) {

                if (
                    event.data &&
                    event.data.size > 0
                ) {

                    audioChunks.push(
                        event.data
                    );
                }
            };


        mediaRecorder.onstop =
            function() {

                audioBlob =
                    new Blob(
                        audioChunks,
                        {
                            type:
                                mediaRecorder.mimeType ||
                                "audio/webm"
                        }
                    );


                audioURL =
                    URL.createObjectURL(
                        audioBlob
                    );


                const preview =
                    $("audioPreview");


                if (preview) {

                    preview.src =
                        audioURL;

                    preview.style.display =
                        "block";

                    preview.load();
                }


                const playButton =
                    $("playAudioButton");


                if (playButton) {

                    playButton.classList.remove(
                        "hidden"
                    );
                }


                stream
                    .getTracks()
                    .forEach(
                        function(track) {

                            track.stop();
                        }
                    );


                updateAudioUI(0);
            };


        mediaRecorder.start();


        recordingStartTime =
            Date.now();


        const startButton =
            $("startRecordButton");

        const stopButton =
            $("stopRecordButton");


        if (startButton) {

            startButton.classList.add(
                "hidden"
            );
        }


        if (stopButton) {

            stopButton.classList.remove(
                "hidden"
            );
        }


        const playButton =
            $("playAudioButton");

        if (playButton) {

            playButton.classList.add(
                "hidden"
            );
        }


        const pauseButton =
            $("pauseAudioButton");

        if (pauseButton) {

            pauseButton.classList.add(
                "hidden"
            );
        }


        updateAudioUI(0);


        /* -----------------------------------------
           LIVE TIMER + VISUAL PROGRESS
           ----------------------------------------- */

        recordingInterval =
            setInterval(
                function() {

                    const elapsed =
                        Math.floor(
                            (
                                Date.now() -
                                recordingStartTime
                            ) / 1000
                        );


                    updateAudioUI(
                        elapsed
                    );


                    if (
                        elapsed >= 50
                    ) {

                        stopRecording();
                    }

                },
                100
            );


        /* -----------------------------------------
           HARD 50 SECOND LIMIT
           ----------------------------------------- */

        recordingTimer =
            setTimeout(
                function() {

                    if (
                        mediaRecorder &&
                        mediaRecorder.state ===
                        "recording"
                    ) {

                        stopRecording();

                        alert(
                            currentLanguage === "ta"
                                ? "50 வினாடிகள் முடிந்தது."
                                : currentLanguage === "ml"
                                ? "50 സെക്കൻഡ് പൂർത്തിയായി."
                                : currentLanguage === "te"
                                ? "50 సెకన్లు పూర్తయ్యాయి."
                                : "50 ಸೆಕೆಂಡುಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ."
                        );
                    }

                },
                50000
            );

    }
    catch (error) {

        console.error(
            "Audio recording error:",
            error
        );


        alert(
            currentLanguage === "ta"
                ? "மைக்ரோஃபோன் அனுமதி தேவை."
                : currentLanguage === "ml"
                ? "മൈക്രോഫോൺ അനുമതി ആവശ്യമാണ്."
                : currentLanguage === "te"
                ? "మైక్రోఫోన్ అనుమతి అవసరం."
                : "ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ."
        );
    }
}


/* =========================================================
   STOP RECORDING
   ========================================================= */

function stopRecording() {

    if (recordingTimer) {

        clearTimeout(
            recordingTimer
        );

        recordingTimer =
            null;
    }


    if (recordingInterval) {

        clearInterval(
            recordingInterval
        );

        recordingInterval =
            null;
    }


    if (
        mediaRecorder &&
        mediaRecorder.state ===
        "recording"
    ) {
        
        recordedAudioDuration =
    Math.min(
        50,
        Math.max(
            0,
            Math.floor(
                (Date.now() - recordingStartTime) / 1000
            )
        )
    );

        mediaRecorder.stop();
    }


    const startButton =
        $("startRecordButton");

    const stopButton =
        $("stopRecordButton");


    if (startButton) {

        startButton.classList.remove(
            "hidden"
        );
    }


    if (stopButton) {

        stopButton.classList.add(
            "hidden"
        );
    }


    updateAudioUI(
        Math.min(
            50,
            Math.floor(
                (
                    Date.now() -
                    recordingStartTime
                ) / 1000
            )
        )
    );
}

/* =========================================================
   PLAY / PAUSE AUDIO
   ========================================================= */

function toggleAudioPlayback() {
    
    const preview = $("audioPreview");
    
    if (!preview || !preview.src) {
        return;
    }
    
    if (preview.paused) {
        
        preview.play()
            .then(function() {
                
                const pauseButton =
                    $("pauseAudioButton");
                
                if (pauseButton) {
                    pauseButton.classList.remove("hidden");
                }
                
            })
            .catch(function(error) {
                
                console.error(
                    "Audio play error:",
                    error
                );
                
            });
        
    } else {
        
        preview.pause();
        
        const pauseButton =
            $("pauseAudioButton");
        
        if (pauseButton) {
            pauseButton.classList.add("hidden");
        }
    }
}


/* =========================================================
   PAUSE AUDIO
   ========================================================= */

function pauseAudioPlayback() {
    
    const preview = $("audioPreview");
    
    if (!preview) {
        return;
    }
    
    preview.pause();
    
    const pauseButton =
        $("pauseAudioButton");
    
    if (pauseButton) {
        pauseButton.classList.add("hidden");
    }
}
/* =========================================================
   AUDIO PLAYBACK PROGRESS
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {
        
        const preview = $("audioPreview");
        
        if (!preview) return;
        
        
        /* -----------------------------------------
           AUDIO TIME UPDATE
           ----------------------------------------- */
        
        preview.addEventListener(
            "timeupdate",
            function() {
                
                let current =
                    Number(preview.currentTime);
                
                let total =
                    Number(preview.duration);
                
                
                /* ---------------------------------
                   INVALID VALUES PROTECTION
                   --------------------------------- */
                
                if (
                    !Number.isFinite(current) ||
                    current < 0
                ) {
                    current = 0;
                }
                
                
                if (
                    !Number.isFinite(total) ||
                    total <= 0
                ) {
                    
                    /*
                     * MediaRecorder WebM audio
                     * சில browser-ல் duration
                     * Infinity / NaN ஆக இருக்கலாம்.
                     *
                     * Recording time-ஐ fallback ஆக
                     * பயன்படுத்துகிறோம்.
                     */
                    
                    if (
                        typeof recordedAudioDuration ===
                        "number" &&
                        Number.isFinite(
                            recordedAudioDuration
                        ) &&
                        recordedAudioDuration > 0
                    ) {
                        
                        total =
                            recordedAudioDuration;
                        
                    } else {
                        
                        total = 50;
                    }
                }
                
                
                /* ---------------------------------
                   MAX 50 SECONDS
                   --------------------------------- */
                
                current =
                    Math.min(
                        current,
                        50
                    );
                
                total =
                    Math.min(
                        total,
                        50
                    );
                
                
                /* ---------------------------------
                   TIMER
                   --------------------------------- */
                
                const timer =
                    $("audioTimer");
                
                if (timer) {
                    
                    timer.textContent =
                        formatTime(current) +
                        " / " +
                        formatTime(total);
                }
                
                
                /* ---------------------------------
                   PROGRESS BAR
                   --------------------------------- */
                
                const progressBar =
                    $("audioProgressBar");
                
                if (progressBar) {
                    
                    let percent = 0;
                    
                    if (
                        Number.isFinite(total) &&
                        total > 0
                    ) {
                        
                        percent =
                            (
                                current /
                                total
                            ) * 100;
                    }
                    
                    
                    if (
                        !Number.isFinite(percent)
                    ) {
                        percent = 0;
                    }
                    
                    
                    percent =
                        Math.max(
                            0,
                            Math.min(
                                100,
                                percent
                            )
                        );
                    
                    
                    progressBar.style.width =
                        percent + "%";
                }
            }
        );
        
        
        /* -----------------------------------------
           AUDIO ENDED
           ----------------------------------------- */
        
        preview.addEventListener(
            "ended",
            function() {
                
                const pauseButton =
                    $("pauseAudioButton");
                
                if (pauseButton) {
                    
                    pauseButton.classList.add(
                        "hidden"
                    );
                }
                
                
                const playButton =
                    $("playAudioButton");
                
                if (playButton) {
                    
                    playButton.classList.remove(
                        "hidden"
                    );
                }
                
                
                /*
                 * Playback முடிந்ததும்
                 * progress 100% ஆக வைத்திருக்கலாம்.
                 */
                
                const progressBar =
                    $("audioProgressBar");
                
                if (progressBar) {
                    
                    progressBar.style.width =
                        "100%";
                }
            }
        );
    }
);
/* =========================================================
   OTP - DEMO
   ========================================================= */

let generatedOTP = null;


/* =========================================================
   SEND OTP
   ========================================================= */

function sendOTP() {

    const phone =
        $("phone");


    if (!phone) return;


    const number =
        phone.value.trim();


    if (
        !/^[0-9]{10}$/.test(
            number
        )
    ) {

        alert(
            currentLanguage === "ta"
                ? "சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடுங்கள்."
                : currentLanguage === "ml"
                ? "ശരിയായ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക."
                : currentLanguage === "te"
                ? "సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి."
                : "ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ."
        );

        return;
    }


    /*
       DEMO OTP ONLY.

       Real SMS OTP requires a backend/SMS provider.
    */

    generatedOTP =
        String(
            Math.floor(
                100000 +
                Math.random() *
                900000
            )
        );


    console.log(
        "DEMO OTP:",
        generatedOTP
    );


    const otpSection =
        $("otpSection");


    if (otpSection) {

        otpSection.style.display =
            "block";
    }


    alert(
        currentLanguage === "ta"
            ? "Demo OTP உருவாக்கப்பட்டது. Console-ல் பார்க்கலாம்."
            : currentLanguage === "ml"
            ? "Demo OTP സൃഷ്ടിച്ചു. Console-ൽ കാണാം."
            : currentLanguage === "te"
            ? "Demo OTP రూపొందించబడింది. Console లో చూడవచ్చు."
            : "Demo OTP ರಚಿಸಲಾಗಿದೆ. Console ನಲ್ಲಿ ನೋಡಬಹುದು."
    );
}


/* =========================================================
   VERIFY OTP
   ========================================================= */

function verifyOTP() {

    const otpInput =
        $("otp");


    if (!otpInput) return;


    const entered =
        otpInput.value.trim();


    if (
        !generatedOTP
    ) {

        alert(
            currentLanguage === "ta"
                ? "முதலில் OTP அனுப்புங்கள்."
                : currentLanguage === "ml"
                ? "ആദ്യം OTP അയയ്ക്കുക."
                : currentLanguage === "te"
                ? "ముందుగా OTP పంపండి."
                : "ಮೊದಲು OTP ಕಳುಹಿಸಿ."
        );

        return;
    }


    if (
        entered !==
        generatedOTP
    ) {

        alert(
            currentLanguage === "ta"
                ? "OTP தவறாக உள்ளது."
                : currentLanguage === "ml"
                ? "OTP തെറ്റാണ്."
                : currentLanguage === "te"
                ? "OTP తప్పుగా ఉంది."
                : "OTP ತಪ್ಪಾಗಿದೆ."
        );

        return;
    }


    alert(
        currentLanguage === "ta"
            ? "கைபேசி எண் சரிபார்க்கப்பட்டது."
            : currentLanguage === "ml"
            ? "മൊബൈൽ നമ്പർ സ്ഥിരീകരിച്ചു."
            : currentLanguage === "te"
            ? "మొబైల్ నంబర్ ధృవీకరించబడింది."
            : "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ."
    );


    phoneVerified =
        true;
}


let phoneVerified = false;


/* =========================================================
   REGISTRATION PAYMENT
   ========================================================= */

function startRegistrationPayment() {

    const form =
        $("registrationForm");


    /*
       Payment gateway is not connected here.

       This function currently performs validation
       and then saves the profile as a demo flow.

       Real payment should be connected to a backend
       and verified server-side before activation.
    */


    if (form) {

        if (
            typeof form.checkValidity ===
            "function" &&
            !form.checkValidity()
        ) {

            form.reportValidity();

            return;
        }
    }


    const agreeRules =
        $("agreeRules");


    if (
        agreeRules &&
        !agreeRules.checked
    ) {

        alert(
            currentLanguage === "ta"
                ? "விதிமுறைகளை ஏற்க வேண்டும்."
                : currentLanguage === "ml"
                ? "നിയമങ്ങൾ അംഗീകരിക്കണം."
                : currentLanguage === "te"
                ? "నియమాలను అంగీకరించాలి."
                : "ನಿಯಮಗಳನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಬೇಕು."
        );

        return;
    }


    /*
       If OTP UI is being used,
       require verification.
    */

    const phone =
        $("phone");


    if (
        phone &&
        phone.value.trim() !== "" &&
        !phoneVerified
    ) {

        /*
           Do not block if the HTML does not contain
           OTP controls.
        */

        if (
            $("otpSection") ||
            $("otp")
        ) {

            alert(
                currentLanguage === "ta"
                    ? "முதலில் கைபேசி எண்ணை OTP மூலம் சரிபார்க்கவும்."
                    : currentLanguage === "ml"
                    ? "ആദ്യം മൊബൈൽ നമ്പർ OTP വഴി സ്ഥിരീകരിക്കുക."
                    : currentLanguage === "te"
                    ? "ముందుగా మొబైల్ నంబర్‌ను OTP ద్వారా ధృవీకరించండి."
                    : "ಮೊದಲು ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು OTP ಮೂಲಕ ಪರಿಶೀಲಿಸಿ."
            );

            return;
        }
    }


    createProfile();
}


/* =========================================================
   COLLECT FORM VALUE
   ========================================================= */

function getGenderValue() {

    const checked =
        document.querySelector(
            'input[name="gender"]:checked'
        );


    if (checked) {

        return checked.value;
    }


    const gender =
        $("gender");


    if (gender) {

        return gender.value;
    }


    return "";
}


/* =========================================================
   CREATE PROFILE
   ========================================================= */

function createProfile(
    event
) {

    if (event) {

        event.preventDefault();
    }


  const name =
    $("name")?.value.trim().substring(0, 30) || "";


    const age =
        $("age")?.value || "";


    const gender =
        getGenderValue();


    const state =
        $("state")?.value || "";


    const district =
        $("district")?.value || "";


    const taluk =
        $("taluk")?.value || "";


    const motherTongue =
        $("motherTongue")?.value || "";


    const education =
        $("education")?.value.trim() || "";


    const occupation =
    $("occupation")?.value.trim() || "";


const monthlyIncome =
    $("monthlyIncome")?.value.slice(0, 6) || "";


const ownHouse =
    $("ownHouse")?.value || "";


const ownHouseCount =
    $("ownHouseCount")?.value || "";

const motherName =
    $("motherName")?.value.trim().slice(0, 30) || "";

const fatherName =
    $("fatherName")?.value.trim().slice(0, 30) || "";
    
const phone =
    $("phone")?.value.trim() || "";
    /* -----------------------------------------
       VALIDATION
       ----------------------------------------- */

    if (!name) {

        alert(
            getValidationText(
                "name"
            )
        );

        $("name")?.focus();

        return;
    }


    if (
        !gender
    ) {

        alert(
            getValidationText(
                "gender"
            )
        );

        return;
    }


    const ageNumber =
        Number(age);


    if (
        !ageNumber ||
        ageNumber < 18 ||
        ageNumber > 80
    ) {

        alert(
            getValidationText(
                "age"
            )
        );

        $("age")?.focus();

        return;
    }


    if (!state) {

        alert(
            getValidationText(
                "state"
            )
        );

        return;
    }


    if (!district) {

        alert(
            getValidationText(
                "district"
            )
        );

        return;
    }


    if (!taluk) {

        alert(
            getValidationText(
                "taluk"
            )
        );

        return;
    }


    if (!motherTongue) {

        alert(
            getValidationText(
                "motherTongue"
            )
        );

        return;
    }


    if (!phone) {

        alert(
            getValidationText(
                "phone"
            )
        );

        return;
    }


    const agreeRules =
        $("agreeRules");


    if (
        agreeRules &&
        !agreeRules.checked
    ) {

        alert(
            currentLanguage === "ta"
                ? "விதிமுறைகளை ஏற்க வேண்டும்."
                : currentLanguage === "ml"
                ? "നിയമങ്ങൾ അംഗീകരിക്കണം."
                : currentLanguage === "te"
                ? "నియమాలను అంగీకరించాలి."
                : "ನಿಯಮಗಳನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಬೇಕು."
        );

        return;
    }


    /* -----------------------------------------
       PHOTO
       ----------------------------------------- */

    let photo =
        "";


    const photoInput =
        $("photo");


    if (
        photoInput &&
        photoInput.files &&
        photoInput.files[0]
    ) {

        /*
           Actual file upload needs backend/storage.
           For now use local preview if available.
        */

        photo =
            photoInput.files[0].name;
    }


    /* -----------------------------------------
       PROFILE OBJECT
       ----------------------------------------- */

    const profile = {

        id:
            "SKR-" +
            Date.now(),

        name:
            name,

        age:
            ageNumber,
            
            complexion: document.getElementById("complexion").value,
    height: document.getElementById("height").value,
    weight: document.getElementById("weight").value,

        gender:
            gender,

        state:
            state,

        district:
            district,

        taluk:
            taluk,

        motherTongue:
            motherTongue,

        education:
            education,

                occupation:
            occupation,
            
            monthlyIncome:
            monthlyIncome,
            
            ownHouse:
            ownHouse,
            
            ownHouseCount:
            ownHouseCount,
            
            motherName:
            motherName,
            
        fatherName:
            fatherName,

        phone:
            phone,

        photo:
            photo,

        audio:
            audioURL || "",

        createdAt:
            new Date().toISOString(),

        status:
            "pending",

        adminApproved:
            false
    };


    try {

        localStorage.setItem(
            PROFILE_KEY,
            JSON.stringify(
                profile
            )
        );

    }
    catch (error) {

        console.error(
            "Profile save error:",
            error
        );


        alert(
            "Profile save செய்ய முடியவில்லை."
        );

        return;
    }


    /* -----------------------------------------
       SUCCESS
       ----------------------------------------- */

    alert(
        currentLanguage === "ta"
            ? "உங்கள் பதிவு வெற்றிகரமாக சேமிக்கப்பட்டது. Admin approval பிறகு profile activate செய்யப்படும்."
            : currentLanguage === "ml"
            ? "നിങ്ങളുടെ രജിസ്ട്രേഷൻ വിജയകരമായി സംരക്ഷിച്ചു. Admin approval കഴിഞ്ഞാൽ profile activate ചെയ്യും."
            : currentLanguage === "te"
            ? "మీ నమోదు విజయవంతంగా సేవ్ చేయబడింది. Admin approval తర్వాత profile activate అవుతుంది."
            : "ನಿಮ್ಮ ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ. Admin approval ನಂತರ profile activate ಆಗುತ್ತದೆ."
    );


    loadSavedProfile();

    showMyProfile();
}


/* =========================================================
   VALIDATION TEXT
   ========================================================= */

function getValidationText(
    field
) {

    const messages = {

        ta: {

            name:
                "பெயரை உள்ளிடுங்கள்.",

            gender:
                "பாலினத்தை தேர்வு செய்யுங்கள்.",

            age:
                "18 முதல் 80 வயதிற்குள் உள்ளிடுங்கள்.",

            state:
                "மாநிலத்தை தேர்வு செய்யுங்கள்.",

            district:
                "மாவட்டத்தை தேர்வு செய்யுங்கள்.",

            taluk:
                "வட்டத்தை தேர்வு செய்யுங்கள்.",

            motherTongue:
                "தாய்மொழியை தேர்வு செய்யுங்கள்.",

            phone:
                "கைபேசி எண்ணை உள்ளிடுங்கள்."
        },


        ml: {

            name:
                "പേര് നൽകുക.",

            gender:
                "ലിംഗം തിരഞ്ഞെടുക്കുക.",

            age:
                "18 മുതൽ 80 വരെ പ്രായം നൽകുക.",

            state:
                "സംസ്ഥാനം തിരഞ്ഞെടുക്കുക.",

            district:
                "ജില്ല തിരഞ്ഞെടുക്കുക.",

            taluk:
                "താലൂക്ക് തിരഞ്ഞെടുക്കുക.",

            motherTongue:
                "മാതൃഭാഷ തിരഞ്ഞെടുക്കുക.",

            phone:
                "മൊബൈൽ നമ്പർ നൽകുക."
        },


        te: {

            name:
                "పేరు నమోదు చేయండి.",

            gender:
                "లింగాన్ని ఎంచుకోండి.",

            age:
                "18 నుండి 80 మధ్య వయస్సు నమోదు చేయండి.",

            state:
                "రాష్ట్రాన్ని ఎంచుకోండి.",

            district:
                "జిల్లాను ఎంచుకోండి.",

            taluk:
                "మండలాన్ని ఎంచుకోండి.",

            motherTongue:
                "మాతృభాషను ఎంచుకోండి.",

            phone:
                "మొబైల్ నంబర్ నమోదు చేయండి."
        },


        kn: {

            name:
                "ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",

            gender:
                "ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            age:
                "18 ರಿಂದ 80 ರವರೆಗೆ ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ.",

            state:
                "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            district:
                "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            taluk:
                "ತಾಲೂಕನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            motherTongue:
                "ಮಾತೃಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            phone:
                "ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ."
        }
    };


    return (
        messages[
            currentLanguage
        ]?.[field] ||
        "Please enter the required information."
    );
}


/* =========================================================
   DISPLAY PROFILE
   ========================================================= */

function displayProfile(
    profile
) {

    if (!profile) return;


    const container =
        $("profileContent");


    if (!container) return;


    const genderText =
        profile.gender === "male"
            ? languageText[currentLanguage].male
            : profile.gender === "female"
            ? languageText[currentLanguage].female
            : profile.gender;


    container.innerHTML =
        "";


    const card =
        document.createElement(
            "div"
        );


    card.className =
        "profile-card";


    const title =
        document.createElement(
            "h3"
        );


    title.textContent =
        profile.name;


    card.appendChild(
        title
    );


    const details = [

        [
            languageText[
                currentLanguage
            ].ageLabel,
            profile.age
            
        ],
        
        [
    languageText[
        currentLanguage
    ].complexion,
    profile.complexion
],

[
    languageText[
        currentLanguage
    ].height,
    profile.height
],

[
    languageText[
        currentLanguage
    ].weight,
    profile.weight
],

        [
            languageText[
                currentLanguage
            ].genderLabel,
            genderText
        ],

        [
            languageText[
                currentLanguage
            ].stateLabel,
            getLocationDisplayName(
                "state",
                profile.state
            )
        ],

        [
            languageText[
                currentLanguage
            ].districtLabel,
            getLocationDisplayName(
                "district",
                profile.district,
                profile.state
            )
        ],

        [
            languageText[
                currentLanguage
            ].talukLabel,
            profile.taluk
        ],

        [
            languageText[
                currentLanguage
            ].motherTongueLabel,
            getMotherTongueDisplay(
                profile.motherTongue
            )
        ],

        [
            languageText[
                currentLanguage
            ].educationLabel,
            profile.education
        ],

        [
            languageText[
                currentLanguage
            ].occupationLabel,
            profile.occupation
        ],

        [
            languageText[
                currentLanguage
            ].motherNameLabel,
            profile.motherName
        ],

        [
            languageText[
                currentLanguage
            ].fatherNameLabel,
            profile.fatherName
        ]
    ];


    details.forEach(
        function(item) {

            if (
                item[1] ===
                undefined ||
                item[1] ===
                ""
            ) {

                return;
            }


            const row =
                document.createElement(
                    "p"
                );


            const strong =
                document.createElement(
                    "strong"
                );


            strong.textContent =
                item[0] +
                ": ";


            row.appendChild(
                strong
            );


            row.appendChild(
                document.createTextNode(
                    String(
                        item[1]
                    )
                )
            );


            card.appendChild(
                row
            );
        }
    );


    const status =
        document.createElement(
            "p"
        );


    status.textContent =
        currentLanguage === "ta"
            ? "நிலை: Admin Approval நிலுவையில்"
            : currentLanguage === "ml"
            ? "നില: Admin Approval കാത്തിരിക്കുന്നു"
            : currentLanguage === "te"
            ? "స్థితి: Admin Approval పెండింగ్‌లో ఉంది"
            : "ಸ್ಥಿತಿ: Admin Approval ಬಾಕಿಯಿದೆ";


    card.appendChild(
        status
    );


    container.appendChild(
        card
    );
}


/* =========================================================
   LOAD SAVED PROFILE
   ========================================================= */

function loadSavedProfile() {

    const saved =
        localStorage.getItem(
            PROFILE_KEY
        );


    if (!saved) {

        const container =
            $("profileContent");


        if (container) {

            container.innerHTML =
                "";


            const message =
                document.createElement(
                    "p"
                );


            message.textContent =
                languageText[
                    currentLanguage
                ].noProfile;


            container.appendChild(
                message
            );
        }


        return;
    }


    try {

        const profile =
            JSON.parse(
                saved
            );


        displayProfile(
            profile
        );

    }
    catch (error) {

        console.error(
            "Profile parse error:",
            error
        );
    }
}


/* =========================================================
   LOCATION DISPLAY NAME
   ========================================================= */

function getLocationDisplayName(
    type,
    key,
    stateKey
) {

    if (!key) return "";


    const languageData =
        window.locationData &&
        window.locationData[
            currentLanguage
        ];


    if (!languageData) {

        return key;
    }


    if (
        type === "state"
    ) {

        const stateData =
            languageData.states &&
            languageData.states[
                key
            ];


        return (
            stateData?.name ||
            key
        );
    }


    if (
        type === "district"
    ) {

        const stateData =
            languageData.states &&
            languageData.states[
                stateKey
            ];


        return (
            stateData?.districts?.[
                key
            ] ||
            key
        );
    }


    return key;
}


/* =========================================================
   MOTHER TONGUE DISPLAY
   ========================================================= */

function getMotherTongueDisplay(
    value
) {

    if (
        currentLanguage === "ta"
    ) {

        if (
            value === "ta"
        ) return "தமிழ்";

        if (
            value === "ur"
        ) return "உருது";
    }


    if (
        currentLanguage === "ml"
    ) {

        return "മലയാളം";
    }


    if (
        currentLanguage === "te"
    ) {

        return "తెలుగు";
    }


    if (
        currentLanguage === "kn"
    ) {

        return "ಕನ್ನಡ";
    }


    return value || "";
}


/* =========================================================
   SEARCH - LOAD STATES
   ========================================================= */

function loadSearchStates() {

    const stateSelect =
        $("searchState");

    const districtSelect =
        $("searchDistrict");

    const talukSelect =
        $("searchTaluk");


    if (
        !stateSelect
    ) return;


    const languageData =
        window.locationData &&
        window.locationData[
            currentLanguage
        ];


    if (
        !languageData ||
        !languageData.states
    ) return;


    const text =
        languageText[
            currentLanguage
        ];


    stateSelect.innerHTML =
        "";


    if (districtSelect) {

        districtSelect.innerHTML =
            "";
    }


    if (talukSelect) {

        talukSelect.innerHTML =
            "";
    }


    addOption(
        stateSelect,
        "",
        text.select
    );


    Object.keys(
        languageData.states
    ).forEach(
        function(stateKey) {

            addOption(
                stateSelect,
                stateKey,
                languageData.states[
                    stateKey
                ].name
            );
        }
    );
}


/* =========================================================
   SEARCH - LOAD DISTRICTS
   ========================================================= */

function loadSearchDistricts() {

    const stateSelect =
        $("searchState");

    const districtSelect =
        $("searchDistrict");

    const talukSelect =
        $("searchTaluk");


    if (
        !stateSelect ||
        !districtSelect
    ) return;


    const languageData =
        window.locationData &&
        window.locationData[
            currentLanguage
        ];


    const text =
        languageText[
            currentLanguage
        ];


    districtSelect.innerHTML =
        "";


    if (talukSelect) {

        talukSelect.innerHTML =
            "";
    }


    addOption(
        districtSelect,
        "",
        text.selectDistrict
    );


    if (
        !stateSelect.value ||
        !languageData
    ) return;


    const stateData =
        languageData.states[
            stateSelect.value
        ];


    if (!stateData) return;


    Object.keys(
        stateData.districts ||
        {}
    ).forEach(
        function(districtKey) {

            addOption(
                districtSelect,
                districtKey,
                stateData.districts[
                    districtKey
                ]
            );
        }
    );
}


/* =========================================================
   SEARCH - LOAD TALUKS
   ========================================================= */

function loadSearchTaluks() {

    const stateSelect =
        $("searchState");

    const districtSelect =
        $("searchDistrict");

    const talukSelect =
        $("searchTaluk");


    if (
        !stateSelect ||
        !districtSelect ||
        !talukSelect
    ) return;


    const text =
        languageText[
            currentLanguage
        ];


    talukSelect.innerHTML =
        "";


    addOption(
        talukSelect,
        "",
        text.selectTaluk
    );


    if (
        !stateSelect.value ||
        !districtSelect.value
    ) return;


    const languageData =
        window.locationData &&
        window.locationData[
            currentLanguage
        ];


    const stateData =
        languageData?.states?.[
            stateSelect.value
        ];


    if (!stateData) return;


    const taluks =
        stateData.taluks?.[
            districtSelect.value
        ] || [];


    taluks.forEach(
        function(taluk) {

            addOption(
                talukSelect,
                taluk,
                taluk
            );
        }
    );
}


/* =========================================================
   SEARCH PROFILES
   ========================================================= */

function searchProfiles() {

    const gender =
        $("searchGender")?.value || "";


    const state =
        $("searchState")?.value || "";


    const district =
        $("searchDistrict")?.value || "";


    const taluk =
        $("searchTaluk")?.value || "";


    const results =
        $("searchResults");


    if (!results) return;


    /*
       Currently localStorage contains only
       the current user's profile.

       Real multi-user search will require
       Supabase/backend database.
    */

    results.innerHTML =
        "";


    const message =
        document.createElement(
            "p"
        );


    message.textContent =
        currentLanguage === "ta"
            ? "Search database இணைப்பு இன்னும் செய்யப்படவில்லை. Supabase இணைத்த பிறகு உண்மையான profiles இங்கே காட்டப்படும்."
            : currentLanguage === "ml"
            ? "Search database കണക്ഷൻ ഇതുവരെ ചേർത്തിട്ടില്ല. Supabase കണക്റ്റ് ചെയ്ത ശേഷം യഥാർത്ഥ profiles ഇവിടെ കാണിക്കും."
            : currentLanguage === "te"
            ? "Search database ఇంకా కనెక్ట్ చేయలేదు. Supabase కనెక్ట్ చేసిన తర్వాత నిజమైన profiles ఇక్కడ చూపിക്കും."
            : "Search database ಇನ್ನೂ ಸಂಪರ್ಕಿಸಲಾಗಿಲ್ಲ. Supabase ಸಂಪರ್ಕಿಸಿದ ನಂತರ ನಿಜವಾದ profiles ಇಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ.";


    results.appendChild(
        message
    );


    console.log(
        "Search filters:",
        {
            gender,
            state,
            district,
            taluk
        }
    );
}


/* =========================================================
   REMOVE OLD MUSLIM DECLARATION UI
   ========================================================= */

function removeOldMuslimDeclaration() {

    const possibleIds = [

        "muslimDeclaration",

        "muslimDeclarationText",

        "muslimText",

        "muslimDeclarationLabel"
    ];


    possibleIds.forEach(
        function(id) {

            const element =
                $(id);


            if (!element) return;


            /*
               If the element is inside a label,
               remove the whole label where possible.
            */

            const label =
                element.closest(
                    "label"
                );


            if (
                label &&
                label !== element
            ) {

                label.remove();

            }
            else {

                element.remove();
            }
        }
    );
}


/* =========================================================
   REGISTRATION BUTTON CHECK
   ========================================================= */

function toggleRegisterButton() {

    const agree =
        $("agreeRules");


    const button =
        $("registrationPaymentButton");


    if (
        !agree ||
        !button
    ) return;


    button.disabled =
        !agree.checked;
}


/* =========================================================
   PHOTO PREVIEW
   ========================================================= */

function previewPhoto(
    event
) {

    const file =
        event?.target?.files?.[0];


    if (!file) return;


    const preview =
        $("photoPreview");


    if (!preview) return;


    const url =
        URL.createObjectURL(
            file
        );


    preview.src =
        url;


    preview.style.display =
        "block";
}


/* =========================================================
   CHECK AUDIO / VIDEO
   ========================================================= */

function checkVideoDuration(
    event
) {

    /*
       Video upload is intentionally disabled
       for SKR NikKah.

       Audio only.
    */

    if (
        event?.target
    ) {

        event.target.value =
            "";
    }


    alert(
        currentLanguage === "ta"
            ? "வீடியோ வசதி இல்லை. ஆடியோ மட்டும் பயன்படுத்தலாம்."
            : currentLanguage === "ml"
            ? "വീഡിയോ സൗകര്യമില്ല. ഓഡിയോ മാത്രം ഉപയോഗിക്കാം."
            : currentLanguage === "te"
            ? "వీడియో సౌకర్యం లేదు. ఆడియో మాత్రమే ఉపయోగించవచ్చు."
            : "ವೀಡಿಯೊ ಸೌಲಭ್ಯವಿಲ್ಲ. ಆಡಿಯೋ ಮಾತ್ರ ಬಳಸಬಹುದು."
    );
}


/* =========================================================
   LOGOUT
   ========================================================= */

function logout() {

    const confirmed =
        confirm(
            currentLanguage === "ta"
                ? "Logout செய்ய வேண்டுமா?"
                : currentLanguage === "ml"
                ? "Logout ചെയ്യണോ?"
                : currentLanguage === "te"
                ? "Logout చేయాలా?"
                : "Logout ಮಾಡಬೇಕೇ?"
        );


    if (!confirmed) return;


    localStorage.removeItem(
        PROFILE_KEY
    );


    /*
       Language remains saved.
       User can continue using selected language.
    */

    showHome();
}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(
    value
) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";
    }


    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );
}


/* =========================================================
   DOM CONTENT LOADED
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        console.log(
            "SKR NikKah MAIN.JS loaded"
        );
        
        document.addEventListener("DOMContentLoaded", function() {
    
    const nameInput = $("name");
    
    if (nameInput) {
        
        nameInput.addEventListener("input", function() {
            
            if (this.value.length > 30) {
                this.value =
                    this.value.substring(0, 30);
            }
            
        });
        
    }
    
});


        /* -----------------------------------------
           CHECK LOCATION.JS
           ----------------------------------------- */

        if (
            window.locationData
        ) {

            console.log(
                "✅ location.js loaded"
            );

            console.log(
                "Available languages:",
                Object.keys(
                    window.locationData
                )
            );

        }
        else {

            console.error(
                "❌ location.js NOT loaded"
            );
        }


        /* -----------------------------------------
           IMPORTANT:
           ALWAYS START ON LANGUAGE SCREEN
           ----------------------------------------- */

        const languageScreen =
            $("languageScreen");


        const mainApp =
            $("mainApp");


        if (languageScreen) {

            languageScreen.style.display =
                "block";
        }


        if (mainApp) {

            mainApp.classList.add(
                "hidden"
            );

            mainApp.style.display =
                "none";
        }


        /*
           Do NOT call selectLanguage()
           automatically here.

           User must press one of the
           four language buttons.
        */


        /* -----------------------------------------
           REMOVE OLD MUSLIM DECLARATION
           ----------------------------------------- */

        removeOldMuslimDeclaration();


        /* -----------------------------------------
           RULE CHECKBOX
           ----------------------------------------- */

        const agreeRules =
            $("agreeRules");


        if (agreeRules) {

            agreeRules.addEventListener(
                "change",
                toggleRegisterButton
            );
        }


        toggleRegisterButton();


        /* -----------------------------------------
           AGE
           ----------------------------------------- */

        const ageInput =
            $("age");


        if (ageInput) {

            ageInput.setAttribute(
                "min",
                "18"
            );

            ageInput.setAttribute(
                "max",
                "80"
            );


            ageInput.addEventListener(
                "input",
                function() {

                    limitAge(
                        ageInput
                    );
                }
            );
        }


        /* -----------------------------------------
           STATE
           ----------------------------------------- */

        const stateSelect =
            $("state");


        if (stateSelect) {

            stateSelect.addEventListener(
                "change",
                loadDistricts
            );
        }


        /* -----------------------------------------
           DISTRICT
           ----------------------------------------- */

        const districtSelect =
            $("district");


        if (districtSelect) {

            districtSelect.addEventListener(
                "change",
                loadTaluks
            );
        }


        /* -----------------------------------------
           SEARCH STATE
           ----------------------------------------- */

        const searchState =
            $("searchState");


        if (searchState) {

            searchState.addEventListener(
                "change",
                loadSearchDistricts
            );
        }


        /* -----------------------------------------
           SEARCH DISTRICT
           ----------------------------------------- */

        const searchDistrict =
            $("searchDistrict");


        if (searchDistrict) {

            searchDistrict.addEventListener(
                "change",
                loadSearchTaluks
            );
        }


        /* -----------------------------------------
           PHONE INPUT
           ----------------------------------------- */

        const phone =
            $("phone");


        if (phone) {

            phone.setAttribute(
                "maxlength",
                "10"
            );


            phone.addEventListener(
                "input",
                function() {

                    phone.value =
                        phone.value
                            .replace(
                                /\D/g,
                                ""
                            )
                            .slice(
                                0,
                                10
                            );

                    phoneVerified =
                        false;
                }
            );
        }


        /* -----------------------------------------
           CLOSE RULE MODAL ON BACKDROP
           ----------------------------------------- */

        const rulesModal =
            $("rulesModal");


        if (rulesModal) {

            rulesModal.addEventListener(
                "click",
                function(event) {

                    if (
                        event.target ===
                        rulesModal
                    ) {

                        closeRules();
                    }
                }
            );
        }


        /* -----------------------------------------
           ESC KEY
           ----------------------------------------- */

        document.addEventListener(
            "keydown",
            function(event) {

                if (
                    event.key ===
                    "Escape"
                ) {

                    closeRules();

                    closeMenu();
                }
            }
        );


        console.log(
            "✅ SKR NikKah ready"
        );

    }
);


/* =========================================================
   GLOBAL FUNCTIONS
   ========================================================= */

window.selectLanguage =
    selectLanguage;

window.changeLanguage =
    changeLanguage;

window.showHome =
    showHome;

window.showRegistration =
    showRegistration;

window.showSearch =
    showSearch;

window.showMyProfile =
    showMyProfile;

window.toggleMenu =
    toggleMenu;

window.closeMenu =
    closeMenu;

window.loadStates =
    loadStates;

window.loadDistricts =
    loadDistricts;

window.loadTaluks =
    loadTaluks;

window.loadMotherTongue =
    loadMotherTongue;

window.limitAge =
    limitAge;

window.showRules =
    showRules;

window.closeRules =
    closeRules;

window.startRecording =
    startRecording;

window.stopRecording =
    stopRecording;

window.toggleAudioPlayback =
    toggleAudioPlayback;

window.sendOTP =
    sendOTP;

window.verifyOTP =
    verifyOTP;

window.startRegistrationPayment =
    startRegistrationPayment;

window.createProfile =
    createProfile;

window.loadSavedProfile =
    loadSavedProfile;

window.loadSearchStates =
    loadSearchStates;

window.loadSearchDistricts =
    loadSearchDistricts;

window.loadSearchTaluks =
    loadSearchTaluks;

window.searchProfiles =
    searchProfiles;

window.toggleRegisterButton =
    toggleRegisterButton;

window.previewPhoto =
    previewPhoto;

window.checkVideoDuration =
    checkVideoDuration;

window.logout =
    logout;

window.escapeHTML =
    escapeHTML;
    
    // =========================================================
// OWN HOUSE
// =========================================================

function handleOwnHouse() {
    
    const ownHouse =
        $("ownHouse");
    
    const countGroup =
        $("ownHouseCountGroup");
    
    const countInput =
        $("ownHouseCount");
    
    if (!ownHouse || !countGroup) {
        return;
    }
    
    if (ownHouse.value === "yes") {
        
        countGroup.style.display = "block";
        
    } else {
        
        countGroup.style.display = "none";
        
        if (countInput) {
            countInput.value = "";
        }
    }
}
const ownHouseCountInput = $("ownHouseCount");

if (ownHouseCountInput) {
    
    ownHouseCountInput.addEventListener(
        "input",
        function() {
            
            let value = this.value
                .replace(/\D/g, "")
                .slice(0, 2);
            
            this.value = value;
        }
    );
}


function showAdminLogin() {
    
    const loginSection =
        $("adminLoginSection");
    
    if (loginSection) {
        loginSection.style.display = "block";
    }
    
    const mainApp =
        $("mainApp");
    
    if (mainApp) {
        mainApp.style.display = "none";
    }
}
