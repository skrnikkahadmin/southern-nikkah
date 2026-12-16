console.log("SKR main.js loaded successfully");
const SUPABASE_URL = "https://aikuuqfsyoektgiowrne.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_QnBhfoSE7fK9vBovThfaKQ_KeB29vBu";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

const PROFILE_KEY = "skrNikkahProfile";
const LANGUAGE_KEY = "skrNikkahLanguage";

let currentEditingProfileId = null;

let currentLanguage =
    localStorage.getItem(LANGUAGE_KEY) || "ta";

let recordedAudioDuration = 0;

/* =========================================================
   Southern NikKah - MAIN.JS
   PART 1: INITIAL SETUP + LANGUAGE + LOCATION
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   1. BASIC SETTINGS
--------------------------------------------------------- */

const $ = (id) => document.getElementById(id);

/* ---------------------------------------------------------
   2. COMMON HELPERS
--------------------------------------------------------- */


function setVisible(element, visible) {
    if (!element) return;

    if (!visible) {
        element.classList.add("hidden");
        element.style.display = "none";
        return;
    }

    element.classList.remove("hidden");

    if (element.classList.contains("app-section")) {
        element.style.display = "block";
    }
    else if (
        element.id === "languageScreen" ||
        element.id === "userTypeScreen"
    ) {
        element.style.display = "flex";
    }
    else {
        element.style.display = "";
    }
}


function    setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value;
}

function setMessage(id, message, color = "") {
    const element = $(id);
    if (!element) return;

    element.textContent = message;
    element.style.color = color;
}

function resetSelect(selectId, placeholder) {
    const select = $(selectId);
    if (!select) return;

    select.innerHTML = "";

    const option = document.createElement("option");
    option.value = "";
    option.textContent = placeholder;

    select.appendChild(option);
}


/* ---------------------------------------------------------
   3. LANGUAGE SELECTION
--------------------------------------------------------- */

const languageText = {

  ta: {
        languageHeading: "உங்கள் மொழியைத் தேர்வு செய்யுங்கள்",
        userTypeHeading: "ஏற்கனவே உறுப்பினரா? Login செய்யுங்கள்",
        existingMember: "ஏற்கனவே உறுப்பினரா?",
        newMember: "புதிய உறுப்பினரா?",

        tagline: "இனிய வாழ்க்கை • நல்ல இணை",
        stepPersonal: "தனிப்பட்ட தகவல்",
        stepEducation: "கல்வி & தொழில்",
        stepFamily: "குடும்ப தகவல்",
        stepMedia: "ஆடியோ & ஒப்புதல்",

        menuHome: "முகப்பு",
        menuRegister: "பதிவு",
        menuSearch: "தேடல்",
        menuProfile: "என் பதிவு",
        feedbackMenuText: "கருத்துக்கள் & புகார்கள்",

        homeTitle: "உங்கள் வாழ்க்கை துணையை இன்று கண்டுபிடியுங்கள்",
        homeDescription: "நம்பகமான முஸ்லிம் திருமண தளம்",
        homeRegisterButton: "பதிவு செய்யுங்கள்",

        memberLoginTitle: "ஏற்கனவே உறுப்பினரா? Login செய்யுங்கள்",
        memberLoginPhoneLabel: "கைபேசி எண்",
        memberLoginPhonePlaceholder: "10 இலக்க மொபைல் எண்",
        memberLoginPasswordLabel: "கடவுச்சொல்",
        memberLoginPasswordPlaceholder: "கடவுச்சொல்",
        memberLoginButton: "உறுப்பினர் Login",

        registerTitle: "பதிவு செய்யுங்கள்",
        registerSubtitle: "உங்கள் வாழ்க்கையின் புதிய அத்தியாயம் இங்கே தொடங்குகிறது...",

        nameLabel: "பெயர்",
        namePlaceholder: "பெயர்",
        genderLabel: "பாலினம்",
        maleText: "ஆண்",
        femaleText: "பெண்",
        ageLabel: "வயது (18 - 80)",
        agePlaceholder: "வயது (18 - 80)",
        ageHelp: "18 முதல் 80 வயதிற்குள் மட்டும்",

     complexion: "நிறம்",
    selectComplexion: "தேர்வு செய்யவும்",
    fair: "சிவப்பு",
    medium: "மாநிறம்",
    dark: "கருப்பு",
        height: "உயரம்",
        selectHeight: "உயரத்தை தேர்வு செய்யவும்",
        weight: "எடை",
        selectWeight: "எடையை தேர்வு செய்யவும்",

        stateLabel: "மாநிலம்",
        districtLabel: "மாவட்டம்",
        talukLabel: "வட்டம்",
        motherTongueLabel: "தாய்மொழி",
        statePlaceholder: "மாநிலத்தை தேர்வு செய்யவும்",
        districtPlaceholder: "மாவட்டத்தை தேர்வு செய்யவும்",
        talukPlaceholder: "வட்டத்தை தேர்வு செய்யவும்",
        motherTonguePlaceholder: "தாய்மொழியை தேர்வு செய்யவும்",

        educationLabel: "படிப்பு",
        educationSchool: "பள்ளி",
        educationHigherSecondary: "மேல்நிலைப்பள்ளி",
        educationDiploma: "டிப்ளமோ",
        educationUG: "இளங்கலை",
        educationPG: "முதுகலை",
        educationProfessional: "தொழில்முறை படிப்பு",
        educationOther: "மற்றவை",

        occupationLabel: "வேலை / தொழில்",
        occupationPlaceholder: "வேலை / தொழில்",
        monthlyIncomeLabel: "மாத வருமானம்",
        monthlyIncomePlaceholder: "மாத வருமானம்",

        ownHouseLabel: "சொந்த வீடு இருக்கிறதா?",
        ownHouseSelect: "தேர்வு செய்யவும்",
        ownHouseYes: "ஆம்",
        ownHouseNo: "இல்லை",
        ownHouseCountLabel: "எத்தனை சொந்த வீடுகள்?",

        familyInfoTitle: "குடும்ப தகவல்",
        motherNameLabel: "தாய் பெயர்",
        motherNamePlaceholder: "தாய் பெயர்",
        fatherNameLabel: "தந்தை பெயர்",
        fatherNamePlaceholder: "தந்தை பெயர்",

        phoneTitle: "கைபேசி சரிபார்ப்பு",
        phoneLabel: "கைபேசி எண்ணை உள்ளிடுங்கள்",
        phonePlaceholder: "10 இலக்க மொபைல் எண்",
        sendOtpButton: "OTP அனுப்பு",
        otpLabel: "OTP எண்ணை உள்ளிடுங்கள்",
        otpPlaceholder: "4 இலக்க OTP",
        verifyOtpButton: "OTP சரிபார்க்கவும்",

        passwordLabel: "கடவுச்சொல் உருவாக்கவும்",
        passwordPlaceholder: "கடவுச்சொல் உருவாக்கவும்",
        confirmPasswordLabel: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
        confirmPasswordPlaceholder: "மீண்டும் கடவுச்சொல் உள்ளிடவும்",

        audioTitle: "ஆடியோ அறிமுகம்",
        audioDescription: "அதிகபட்சம் 50 வினாடிகள்",
        recordingText: "பதிவு செய்யப்படுகிறது...",
        startRecordText: "பதிவு செய்யவும்",
        stopRecordText: "நிறுத்து",
        playAudioText: "Play",
        pauseAudioText: "Pause",

        rulesLink: "விதிமுறைகளைப் படிக்க",
        rulesAgreement: "விதிமுறைகளை ஏற்கிறேன்.",
        muslimDeclarationText: "நான் முஸ்லிம் என்பதை உறுதிப்படுத்துகிறேன்.",
        selfDeclarationText: "இங்கு நான் வழங்கியுள்ள அனைத்து தகவல்களும் உண்மையானவை என்று உறுதியளிக்கிறேன்.",
phoneShareAgreement: "எனது மொபைல் எண்ணை, Southern NikKah செயலியின் விதிமுறைகளுக்கு உட்பட்டு, மற்ற உறுப்பினர்கள் பார்ப்பதற்கும் தொடர்புகொள்வதற்கும் பகிர நான் சம்மதிக்கிறேன்.",
        freeRegisterButton: "இலவசமாக பதிவு செய்யுங்கள்",
        registering: "பதிவு செய்கிறது...",

        searchTitle: "தேடல்",
        searchGenderLabel: "பாலினம்",
        searchFemaleOption: "பெண்",
        searchMaleOption: "ஆண்",
        searchStateLabel: "மாநிலம்",
        searchDistrictLabel: "மாவட்டம்",
        searchTalukLabel: "வட்டம்",
        searchButtonText: "தேடுங்கள்",

        myProfileTitle: "என் பதிவு",
        noProfileText: "இன்னும் பதிவு செய்யப்படவில்லை.",

        feedbackTitle: "கருத்துக்கள் & புகார்கள்",
        feedbackDescription: "உங்கள் கருத்து அல்லது புகாரை எங்களுக்கு தெரிவிக்கலாம்.",
        feedbackLabel: "கருத்து / புகார்",
        feedbackPlaceholder: "உங்கள் கருத்து அல்லது புகாரை இங்கே எழுதுங்கள்...",
        submitFeedbackText: "சமர்ப்பிக்கவும்",

        rulesModalTitle: "Southern NikKah விதிமுறைகள்",
        rulesCloseText: "மூடு"
    },


    /* ================= MALAYALAM ================= */

    ml: {
        languageHeading: "നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക",
        userTypeHeading: "നിങ്ങൾ ഇതിനകം അംഗമാണോ? ലോഗിൻ ചെയ്യുക",
        existingMember: "നിലവിലുള്ള അംഗം",
        newMember: "പുതിയ അംഗം",

        tagline: "സന്തോഷകരമായ ജീവിതം • നല്ല പങ്കാളി",
        stepPersonal: "വ്യക്തിഗത വിവരങ്ങൾ",
        stepEducation: "വിദ്യാഭ്യാസം & തൊഴിൽ",
        stepFamily: "കുടുംബ വിവരങ്ങൾ",
        stepMedia: "ഓഡിയോ & സമ്മതം",

        menuHome: "ഹോം",
        menuRegister: "രജിസ്ട്രേഷൻ",
        menuSearch: "തിരയുക",
        menuProfile: "എന്റെ പ്രൊഫൈൽ",
        feedbackMenuText: "അഭിപ്രായങ്ങൾ & പരാതികൾ",

        homeTitle: "നിങ്ങളുടെ ജീവിത പങ്കാളിയെ ഇന്ന് കണ്ടെത്തൂ",
        homeDescription: "വിശ്വസനീയമായ മുസ്ലിം വിവാഹ പ്ലാറ്റ്ഫോം",
        homeRegisterButton: "രജിസ്റ്റർ ചെയ്യുക",

        memberLoginTitle: "നിലവിലുള്ള അംഗമാണോ? ലോഗിൻ ചെയ്യുക",
        memberLoginPhoneLabel: "മൊബൈൽ നമ്പർ",
        memberLoginPhonePlaceholder: "10 അക്ക മൊബൈൽ നമ്പർ",
        memberLoginPasswordLabel: "പാസ്‌വേഡ്",
        memberLoginPasswordPlaceholder: "പാസ്‌വേഡ്",
        memberLoginButton: "അംഗ ലോഗിൻ",

        registerTitle: "രജിസ്റ്റർ ചെയ്യുക",
        registerSubtitle: "നിങ്ങളുടെ ജീവിതത്തിലെ പുതിയ അധ്യായം ഇവിടെ ആരംഭിക്കുന്നു...",

        nameLabel: "പേര്",
        namePlaceholder: "പേര്",
        genderLabel: "ലിംഗം",
        maleText: "പുരുഷൻ",
        femaleText: "സ്ത്രീ",
        ageLabel: "പ്രായം (18 - 80)",
        agePlaceholder: "പ്രായം (18 - 80)",
        ageHelp: "18 മുതൽ 80 വയസ്സ് വരെ",

        complexion: "ചർമ്മനിറം",
        selectComplexion: "തിരഞ്ഞെടുക്കുക",
        fair: "വെളുത്ത നിറം",
        medium: "ഇടത്തരം നിറം",
        dark: "ഇരുണ്ട നിറം",
        height: "ഉയരം",
        selectHeight: "ഉയരം തിരഞ്ഞെടുക്കുക",
        weight: "ഭാരം",
        selectWeight: "ഭാരം തിരഞ്ഞെടുക്കുക",

        stateLabel: "സംസ്ഥാനം",
        districtLabel: "ജില്ല",
        talukLabel: "താലൂക്ക്",
        motherTongueLabel: "മാതൃഭാഷ",
        statePlaceholder: "സംസ്ഥാനം തിരഞ്ഞെടുക്കുക",
        districtPlaceholder: "ജില്ല തിരഞ്ഞെടുക്കുക",
        talukPlaceholder: "താലൂക്ക് തിരഞ്ഞെടുക്കുക",
        motherTonguePlaceholder: "മാതൃഭാഷ തിരഞ്ഞെടുക്കുക",

        educationLabel: "വിദ്യാഭ്യാസം",
        educationSchool: "സ്കൂൾ",
        educationHigherSecondary: "ഹയർ സെക്കൻഡറി",
        educationDiploma: "ഡിപ്ലോമ",
        educationUG: "ബിരുദം",
        educationPG: "ബിരുദാനന്തര ബിരുദം",
        educationProfessional: "പ്രൊഫഷണൽ പഠനം",
        educationOther: "മറ്റുള്ളവ",

        occupationLabel: "ജോലി / തൊഴിൽ",
        occupationPlaceholder: "ജോലി / തൊഴിൽ",
        monthlyIncomeLabel: "പ്രതിമാസ വരുമാനം",
        monthlyIncomePlaceholder: "പ്രതിമാസ വരുമാനം",

        ownHouseLabel: "സ്വന്തമായി വീടുണ്ടോ?",
        ownHouseSelect: "തിരഞ്ഞെടുക്കുക",
        ownHouseYes: "ഉണ്ട്",
        ownHouseNo: "ഇല്ല",
        ownHouseCountLabel: "എത്ര വീടുകളുണ്ട്?",

        familyInfoTitle: "കുടുംബ വിവരങ്ങൾ",
        motherNameLabel: "അമ്മയുടെ പേര്",
        motherNamePlaceholder: "അമ്മയുടെ പേര്",
       fatherNameLabel: "വാപ്പയുടെ പേര്",
fatherNamePlaceholder: "വാപ്പയുടെ പേര് ",

        phoneTitle: "മൊബൈൽ പരിശോധന",
        phoneLabel: "മൊബൈൽ നമ്പർ നൽകുക",
        phonePlaceholder: "10 അക്ക മൊബൈൽ നമ്പർ",
        sendOtpButton: "OTP അയയ്ക്കുക",
        otpLabel: "OTP നമ്പർ നൽകുക",
        otpPlaceholder: "6 അക്ക OTP",
        verifyOtpButton: "OTP പരിശോധിക്കുക",

        passwordLabel: "പാസ്‌വേഡ് സൃഷ്ടിക്കുക",
        passwordPlaceholder: "പാസ്‌വേഡ് സൃഷ്ടിക്കുക",
        confirmPasswordLabel: "പാസ്‌വേഡ് സ്ഥിരീകരിക്കുക",
        confirmPasswordPlaceholder: "പാസ്‌വേഡ് വീണ്ടും നൽകുക",

        audioTitle: "ഓഡിയോ പരിചയം",
        audioDescription: "പരമാവധി 50 സെക്കൻഡ്",
        recordingText: "റെക്കോർഡ് ചെയ്യുന്നു...",
        startRecordText: "റെക്കോർഡ് ചെയ്യുക",
        stopRecordText: "നിർത്തുക",
        playAudioText: "പ്ലേ",
        pauseAudioText: "താൽക്കാലികമായി നിർത്തുക",

        rulesLink: "നിയമങ്ങൾ വായിക്കുക",
        rulesAgreement: "നിയമങ്ങൾ അംഗീകരിക്കുന്നു.",
        muslimDeclarationText: "ഞാൻ മുസ്ലിമാണെന്ന് സ്ഥിരീകരിക്കുന്നു.",
        selfDeclarationText: "ഇവിടെ ഞാൻ നൽകിയ എല്ലാ വിവരങ്ങളും സത്യമാണെന്ന് ഉറപ്പുനൽകുന്നു.",
phoneShareAgreement: "Southern NikKah ആപ്പിന്റെ നിയമങ്ങൾക്കനുസരിച്ച്, മറ്റ് അംഗങ്ങൾക്ക് എന്റെ മൊബൈൽ നമ്പർ കാണാനും എന്നെ ബന്ധപ്പെടാനും പങ്കിടാൻ ഞാൻ സമ്മതിക്കുന്നു.",
        freeRegisterButton: "സൗജന്യമായി രജിസ്റ്റർ ചെയ്യുക",
        registering: "രജിസ്റ്റർ ചെയ്യുന്നു...",

        searchTitle: "തിരയുക",
        searchGenderLabel: "ലിംഗം",
        searchFemaleOption: "സ്ത്രീ",
        searchMaleOption: "പുരുഷൻ",
        searchStateLabel: "സംസ്ഥാനം",
        searchDistrictLabel: "ജില്ല",
        searchTalukLabel: "താലൂക്ക്",
        searchButtonText: "തിരയുക",

        myProfileTitle: "എന്റെ പ്രൊഫൈൽ",
        noProfileText: "ഇതുവരെ രജിസ്റ്റർ ചെയ്തിട്ടില്ല.",

        feedbackTitle: "അഭിപ്രായങ്ങൾ & പരാതികൾ",
        feedbackDescription: "നിങ്ങളുടെ അഭിപ്രായമോ പരാതിയോ ഞങ്ങളെ അറിയിക്കുക.",
        feedbackLabel: "അഭിപ്രായം / പരാതി",
        feedbackPlaceholder: "നിങ്ങളുടെ അഭിപ്രായമോ പരാതിയോ ഇവിടെ എഴുതുക...",
        submitFeedbackText: "സമർപ്പിക്കുക",

        rulesModalTitle: "Southern NikKah നിയമങ്ങൾ",
        rulesCloseText: "അടയ്ക്കുക"
    },


    /* ================= TELUGU ================= */

    te: {
        languageHeading: "మీ భాషను ఎంచుకోండి",
        userTypeHeading: "మీరు ఇప్పటికే సభ్యులా? లాగిన్ చేయండి",
        existingMember: "ఇప్పటికే సభ్యులా?",
        newMember: "కొత్త సభ్యులా?",

        tagline: "సంతోషకరమైన జీవితం • మంచి భాగస్వామి",
        stepPersonal: "వ్యక్తిగత సమాచారం",
        stepEducation: "విద్య & వృత్తి",
        stepFamily: "కుటుంబ సమాచారం",
        stepMedia: "ఆడియో & అంగీకారం",

        menuHome: "హోమ్",
        menuRegister: "నమోదు",
        menuSearch: "వెతకండి",
        menuProfile: "నా ప్రొఫైల్",
        feedbackMenuText: "అభిప్రాయాలు & ఫిర్యాదులు",

        homeTitle: "మీ జీవిత భాగస్వామిని ఈరోజే కనుగొనండి",
        homeDescription: "నమ్మకమైన ముస్లిం వివాహ వేదిక",
        homeRegisterButton: "నమోదు చేసుకోండి",

        memberLoginTitle: "ఇప్పటికే సభ్యులా? లాగిన్ చేయండి",
        memberLoginPhoneLabel: "మొబైల్ నంబర్",
        memberLoginPhonePlaceholder: "10 అంకెల మొబైల్ నంబర్",
        memberLoginPasswordLabel: "పాస్‌వర్డ్",
        memberLoginPasswordPlaceholder: "పాస్‌వర్డ్",
        memberLoginButton: "సభ్యుల లాగిన్",

        registerTitle: "నమోదు చేసుకోండి",
        registerSubtitle: "మీ జీవితంలోని కొత్త అధ్యాయం ఇక్కడ ప్రారంభమవుతుంది...",

        nameLabel: "పేరు",
        namePlaceholder: "పేరు",
        genderLabel: "లింగం",
        maleText: "పురుషుడు",
        femaleText: "స్త్రీ",
        ageLabel: "వయస్సు (18 - 80)",
        agePlaceholder: "వయస్సు (18 - 80)",
        ageHelp: "18 నుండి 80 సంవత్సరాల మధ్య",

        complexion: "చర్మ రంగు",
        selectComplexion: "ఎంచుకోండి",
        fair: "తెలుపు",
        medium: "మధ్యస్థ రంగు",
        dark: "నలుపు",
        height: "ఎత్తు",
        selectHeight: "ఎత్తును ఎంచుకోండి",
        weight: "బరువు",
        selectWeight: "బరువును ఎంచుకోండి",

        stateLabel: "రాష్ట్రం",
        districtLabel: "జిల్లా",
        talukLabel: "తాలూకా",
        motherTongueLabel: "మాతృభాష",
        statePlaceholder: "రాష్ట్రాన్ని ఎంచుకోండి",
        districtPlaceholder: "జిల్లాను ఎంచుకోండి",
        talukPlaceholder: "తాలూకాను ఎంచుకోండి",
        motherTonguePlaceholder: "మాతృభాషను ఎంచుకోండి",

        educationLabel: "విద్య",
        educationSchool: "పాఠశాల",
        educationHigherSecondary: "హయ్యర్ సెకండరీ",
        educationDiploma: "డిప్లొమా",
        educationUG: "డిగ్రీ",
        educationPG: "పోస్ట్ గ్రాడ్యుయేషన్",
        educationProfessional: "వృత్తిపరమైన విద్య",
        educationOther: "ఇతరాలు",

        occupationLabel: "ఉద్యోగం / వృత్తి",
        occupationPlaceholder: "ఉద్యోగం / వృత్తి",
        monthlyIncomeLabel: "నెలవారీ ఆదాయం",
        monthlyIncomePlaceholder: "నెలవారీ ఆదాయం",

        ownHouseLabel: "సొంత ఇల్లు ఉందా?",
        ownHouseSelect: "ఎంచుకోండి",
        ownHouseYes: "అవును",
        ownHouseNo: "కాదు",
        ownHouseCountLabel: "ఎన్ని సొంత ఇళ్లు?",

        familyInfoTitle: "కుటుంబ సమాచారం",
        motherNameLabel: "తల్లి పేరు",
        motherNamePlaceholder: "తల్లి పేరు",
        fatherNameLabel: "తండ్రి పేరు",
        fatherNamePlaceholder: "తండ్రి పేరు",

        phoneTitle: "మొబైల్ ధృవీకరణ",
        phoneLabel: "మొబైల్ నంబర్ నమోదు చేయండి",
        phonePlaceholder: "10 అంకెల మొబైల్ నంబర్",
        sendOtpButton: "OTP పంపండి",
        otpLabel: "OTP నమోదు చేయండి",
        otpPlaceholder: "6 అంకెల OTP",
        verifyOtpButton: "OTP ధృవీకరించండి",

        passwordLabel: "పాస్‌వర్డ్ సృష్టించండి",
        passwordPlaceholder: "పాస్‌వర్డ్ సృష్టించండి",
        confirmPasswordLabel: "పాస్‌వర్డ్ నిర్ధారించండి",
        confirmPasswordPlaceholder: "మళ్లీ పాస్‌వర్డ్ నమోదు చేయండి",

        audioTitle: "ఆడియో పరిచయం",
        audioDescription: "గరిష్టంగా 50 సెకన్లు",
        recordingText: "రికార్డింగ్ జరుగుతోంది...",
        startRecordText: "రికార్డ్ చేయండి",
        stopRecordText: "ఆపండి",
        playAudioText: "ప్లే",
        pauseAudioText: "పాజ్",

        rulesLink: "నియమాలను చదవండి",
        rulesAgreement: "నియమాలను అంగీకరిస్తున్నాను.",
        muslimDeclarationText: "నేను ముస్లింనని ధృవీకరిస్తున్నాను.",
        selfDeclarationText: "నేను ఇక్కడ అందించిన అన్ని వివరాలు నిజమైనవని హామీ ఇస్తున్నాను.",
phoneShareAgreement: "Southern NikKah నిబంధనలకు లోబడి, ఇతర సభ్యులు నా మొబైల్ నంబర్‌ను చూడటానికి మరియు నన్ను సంప్రదించడానికి పంచుకోవడానికి నేను అంగీకరిస్తున్నాను.",
        freeRegisterButton: "ఉచితంగా నమోదు చేసుకోండి",
        registering: "నమోదు జరుగుతోంది...",

        searchTitle: "వెతకండి",
        searchGenderLabel: "లింగం",
        searchFemaleOption: "స్త్రీ",
        searchMaleOption: "పురుషుడు",
        searchStateLabel: "రాష్ట్రం",
        searchDistrictLabel: "జిల్లా",
        searchTalukLabel: "తాలూకా",
        searchButtonText: "వెతకండి",

        myProfileTitle: "నా ప్రొఫైల్",
        noProfileText: "ఇంకా నమోదు చేయబడలేదు.",

        feedbackTitle: "అభిప్రాయాలు & ఫిర్యాదులు",
        feedbackDescription: "మీ అభిప్రాయం లేదా ఫిర్యాదును మాకు తెలియజేయండి.",
        feedbackLabel: "అభిప్రాయం / ఫిర్యాదు",
        feedbackPlaceholder: "మీ అభిప్రాయం లేదా ఫిర్యాదును ఇక్కడ రాయండి...",
        submitFeedbackText: "సమర్పించండి",

        rulesModalTitle: "Southern NikKah నియమాలు",
        rulesCloseText: "మూసివేయండి"
    },


    /* ================= KANNADA ================= */

    kn: {
        languageHeading: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        userTypeHeading: "ನೀವು ಈಗಾಗಲೇ ಸದಸ್ಯರೇ? ಲಾಗಿನ್ ಮಾಡಿ",
        existingMember: "ಈಗಾಗಲೇ ಸದಸ್ಯರೇ?",
        newMember: "ಹೊಸ ಸದಸ್ಯರೇ?",

        tagline: "ಸಂತೋಷದ ಜೀವನ • ಉತ್ತಮ ಸಂಗಾತಿ",
        stepPersonal: "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ",
        stepEducation: "ಶಿಕ್ಷಣ & ಉದ್ಯೋಗ",
        stepFamily: "ಕುಟುಂಬದ ಮಾಹಿತಿ",
        stepMedia: "ಆಡಿಯೋ & ಒಪ್ಪಿಗೆ",

        menuHome: "ಮುಖಪುಟ",
        menuRegister: "ನೋಂದಣಿ",
        menuSearch: "ಹುಡುಕಿ",
        menuProfile: "ನನ್ನ ಪ್ರೊಫೈಲ್",
        feedbackMenuText: "ಅಭಿಪ್ರಾಯಗಳು & ದೂರುಗಳು",

        homeTitle: "ನಿಮ್ಮ ಜೀವನ ಸಂಗಾತಿಯನ್ನು ಇಂದೇ ಕಂಡುಕೊಳ್ಳಿ",
        homeDescription: "ವಿಶ್ವಾಸಾರ್ಹ ಮುಸ್ಲಿಂ ವಿವಾಹ ವೇದಿಕೆ",
        homeRegisterButton: "ನೋಂದಣಿ ಮಾಡಿ",

        memberLoginTitle: "ಈಗಾಗಲೇ ಸದಸ್ಯರೇ? ಲಾಗಿನ್ ಮಾಡಿ",
        memberLoginPhoneLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        memberLoginPhonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        memberLoginPasswordLabel: "ಪಾಸ್‌ವರ್ಡ್",
        memberLoginPasswordPlaceholder: "ಪಾಸ್‌ವರ್ಡ್",
        memberLoginButton: "ಸದಸ್ಯರ ಲಾಗಿನ್",

        registerTitle: "ನೋಂದಣಿ ಮಾಡಿ",
        registerSubtitle: "ನಿಮ್ಮ ಜೀವನದ ಹೊಸ ಅಧ್ಯಾಯ ಇಲ್ಲಿ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ...",

        nameLabel: "ಹೆಸರು",
        namePlaceholder: "ಹೆಸರು",
        genderLabel: "ಲಿಂಗ",
        maleText: "ಪುರುಷ",
        femaleText: "ಮಹಿಳೆ",
        ageLabel: "ವಯಸ್ಸು (18 - 80)",
        agePlaceholder: "ವಯಸ್ಸು (18 - 80)",
        ageHelp: "18 ರಿಂದ 80 ವರ್ಷಗಳವರೆಗೆ",

        complexion: "ಚರ್ಮದ ಬಣ್ಣ",
        selectComplexion: "ಆಯ್ಕೆಮಾಡಿ",
        fair: "ತಿಳಿ ಬಣ್ಣ",
        medium: "ಮಧ್ಯಮ ಬಣ್ಣ",
        dark: "ಕಪ್ಪು",
        height: "ಎತ್ತರ",
        selectHeight: "ಎತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        weight: "ತೂಕ",
        selectWeight: "ತೂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        stateLabel: "ರಾಜ್ಯ",
        districtLabel: "ಜಿಲ್ಲೆ",
        talukLabel: "ತಾಲೂಕು",
        motherTongueLabel: "ಮಾತೃಭಾಷೆ",
        statePlaceholder: "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        districtPlaceholder: "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        talukPlaceholder: "ತಾಲೂಕನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        motherTonguePlaceholder: "ಮಾತೃಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        educationLabel: "ಶಿಕ್ಷಣ",
        educationSchool: "ಶಾಲೆ",
        educationHigherSecondary: "ಹೈಯರ್ ಸೆಕೆಂಡರಿ",
        educationDiploma: "ಡಿಪ್ಲೊಮಾ",
        educationUG: "ಪದವಿ",
        educationPG: "ಸ್ನಾತಕೋತ್ತರ ಪದವಿ",
        educationProfessional: "ವೃತ್ತಿಪರ ಶಿಕ್ಷಣ",
        educationOther: "ಇತರೆ",

        occupationLabel: "ಉದ್ಯೋಗ / ವೃತ್ತಿ",
        occupationPlaceholder: "ಉದ್ಯೋಗ / ವೃತ್ತಿ",
        monthlyIncomeLabel: "ಮಾಸಿಕ ಆದಾಯ",
        monthlyIncomePlaceholder: "ಮಾಸಿಕ ಆದಾಯ",

        ownHouseLabel: "ಸ್ವಂತ ಮನೆ ಇದೆಯೇ?",
        ownHouseSelect: "ಆಯ್ಕೆಮಾಡಿ",
        ownHouseYes: "ಹೌದು",
        ownHouseNo: "ಇಲ್ಲ",
        ownHouseCountLabel: "ಎಷ್ಟು ಸ್ವಂತ ಮನೆಗಳಿವೆ?",

        familyInfoTitle: "ಕುಟುಂಬದ ಮಾಹಿತಿ",
        motherNameLabel: "ತಾಯಿಯ ಹೆಸರು",
        motherNamePlaceholder: "ತಾಯಿಯ ಹೆಸರು",
        fatherNameLabel: "ತಂದೆಯ ಹೆಸರು",
        fatherNamePlaceholder: "ತಂದೆಯ ಹೆಸರು",

        phoneTitle: "ಮೊಬೈಲ್ ಪರಿಶೀಲನೆ",
        phoneLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
        phonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        sendOtpButton: "OTP ಕಳುಹಿಸಿ",
        otpLabel: "OTP ನಮೂದಿಸಿ",
        otpPlaceholder: "6 ಅಂಕಿಯ OTP",
        verifyOtpButton: "OTP ಪರಿಶೀಲಿಸಿ",

        passwordLabel: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
        passwordPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
        confirmPasswordLabel: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
        confirmPasswordPlaceholder: "ಮತ್ತೆ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",

        audioTitle: "ಆಡಿಯೋ ಪರಿಚಯ",
        audioDescription: "ಗರಿಷ್ಠ 50 ಸೆಕೆಂಡುಗಳು",
        recordingText: "ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ...",
        startRecordText: "ರೆಕಾರ್ಡ್ ಮಾಡಿ",
        stopRecordText: "ನಿಲ್ಲಿಸಿ",
        playAudioText: "ಪ್ಲೇ",
        pauseAudioText: "ವಿರಾಮ",

        rulesLink: "ನಿಯಮಗಳನ್ನು ಓದಿ",
        rulesAgreement: "ನಿಯಮಗಳನ್ನು ಒಪ್ಪುತ್ತೇನೆ.",
        muslimDeclarationText: "ನಾನು ಮುಸ್ಲಿಂ ಎಂದು ದೃಢೀಕರಿಸುತ್ತೇನೆ.",
        selfDeclarationText: "ನಾನು ಇಲ್ಲಿ ನೀಡಿರುವ ಎಲ್ಲಾ ಮಾಹಿತಿಗಳು ನಿಜವಾದವು ಎಂದು ಖಚಿತಪಡಿಸುತ್ತೇನೆ.",
    phoneShareAgreement: "Southern NikKah ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು, ಇತರ ಸದಸ್ಯರು ನನ್ನ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನೋಡಲು ಮತ್ತು ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ಹಂಚಿಕೊಳ್ಳಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.",
        freeRegisterButton: "ಉಚಿತವಾಗಿ ನೋಂದಣಿ ಮಾಡಿ",
        registering: "ನೋಂದಣಿ ಆಗುತ್ತಿದೆ...",

        searchTitle: "ಹುಡುಕಿ",
        searchGenderLabel: "ಲಿಂಗ",
        searchFemaleOption: "ಮಹಿಳೆ",
        searchMaleOption: "ಪುರುಷ",
        searchStateLabel: "ರಾಜ್ಯ",
        searchDistrictLabel: "ಜಿಲ್ಲೆ",
        searchTalukLabel: "ತಾಲೂಕು",
        searchButtonText: "ಹುಡುಕಿ",

        myProfileTitle: "ನನ್ನ ಪ್ರೊಫೈಲ್",
        noProfileText: "ಇನ್ನೂ ನೋಂದಣಿ ಮಾಡಿಲ್ಲ.",

        feedbackTitle: "ಅಭಿಪ್ರಾಯಗಳು & ದೂರುಗಳು",
        feedbackDescription: "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಅಥವಾ ದೂರನ್ನು ನಮಗೆ ತಿಳಿಸಿ.",
        feedbackLabel: "ಅಭಿಪ್ರಾಯ / ದೂರು",
        feedbackPlaceholder: "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಅಥವಾ ದೂರನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...",
        submitFeedbackText: "ಸಲ್ಲಿಸಿ",

        rulesModalTitle: "Southern NikKah ನಿಯಮಗಳು",
        rulesCloseText: "ಮುಚ್ಚಿ"
    }

};


/* =====================================================
   UPDATE COMPLETE APP LANGUAGE
===================================================== */

function updateLanguageUI() {

    const text =
        languageText[currentLanguage] || languageText.ta;
        
        $("state")?.options[0] && ($("state").options[0].textContent = text.statePlaceholder);
$("district")?.options[0] && ($("district").options[0].textContent = text.districtPlaceholder);
$("taluk")?.options[0] && ($("taluk").options[0].textContent = text.talukPlaceholder);

$("searchState")?.options[0] && ($("searchState").options[0].textContent = text.statePlaceholder);

$("searchDistrict")?.options[0] && ($("searchDistrict").options[0].textContent = text.districtPlaceholder);

$("searchTaluk")?.options[0] && ($("searchTaluk").options[0].textContent = text.talukPlaceholder);

    // Update text by matching HTML IDs
    const idMap = {
        languageHeading: "languageHeading",
        userTypeHeading: "userTypeHeading",
        tagline: "tagline",

        stepPersonal: "stepPersonal",
        stepEducation: "stepEducation",
        stepFamily: "stepFamily",
        stepMedia: "stepMedia",

        menuHome: "menuHome",
        menuRegister: "menuRegister",
        menuSearch: "menuSearch",
        menuProfile: "menuProfile",
        feedbackMenuText: "feedbackMenuText",

        homeTitle: "homeTitle",
        homeDescription: "homeDescription",
        homeRegisterButton: "homeRegisterButton",

        memberLoginTitle: "memberLoginTitle",
        memberLoginPhoneLabel: "memberLoginPhoneLabel",
        memberLoginPasswordLabel: "memberLoginPasswordLabel",
        memberLoginButton: "memberLoginButton",

        registerTitle: "registerTitle",
        registerSubtitle: "registerSubtitle",

        nameLabel: "nameLabel",
        genderLabel: "genderLabel",
        maleText: "maleText",
        femaleText: "femaleText",
        ageLabel: "ageLabel",
        ageHelp: "ageHelp",

       
        selectComplexion: "selectComplexion",
        fair: "fair",
        medium: "medium",
        dark: "dark",
       
        selectHeight: "selectHeight",
        
        selectWeight: "selectWeight",

        stateLabel: "stateLabel",
        districtLabel: "districtLabel",
        talukLabel: "talukLabel",
        motherTongueLabel: "motherTongueLabel",

        educationLabel: "educationLabel",
        educationSchool: "educationSchool",
        educationHigherSecondary: "educationHigherSecondary",
        educationDiploma: "educationDiploma",
        educationUG: "educationUG",
        educationPG: "educationPG",
        educationProfessional: "educationProfessional",
        educationOther: "educationOther",

        occupationLabel: "occupationLabel",
        monthlyIncomeLabel: "monthlyIncomeLabel",

        ownHouseLabel: "ownHouseLabel",
        ownHouseSelect: "ownHouseSelect",
        ownHouseYes: "ownHouseYes",
        ownHouseNo: "ownHouseNo",
        ownHouseCountLabel: "ownHouseCountLabel",

        familyInfoTitle: "familyInfoTitle",
        motherNameLabel: "motherNameLabel",
        fatherNameLabel: "fatherNameLabel",

        phoneTitle: "phoneTitle",
        phoneLabel: "phoneLabel",
        sendOtpButton: "sendOtpButton",
        otpLabel: "otpLabel",
        verifyOtpButton: "verifyOtpButton",

        passwordLabel: "memberPasswordLabel",
        confirmPasswordLabel: "confirmPasswordLabel",

        audioTitle: "audioTitle",
        audioDescription: "audioDescription",
        recordingText: "recordingText",
        startRecordText: "startRecordText",
        stopRecordText: "stopRecordText",
        playAudioText: "playAudioText",

        rulesLink: "rulesLink",
        rulesAgreement: "rulesAgreement",
        selfDeclarationText: "selfDeclarationText" ,
    phoneShareAgreement: "phoneShareAgreement",
        muslimDeclarationText: "muslimDeclarationText",
        freeRegisterButton: "registerButton",

        searchTitle: "searchTitle",
        searchGenderLabel: "searchGenderLabel",
        searchFemaleOption: "searchFemaleOption",
        searchMaleOption: "searchMaleOption",
        searchStateLabel: "searchStateLabel",
        searchDistrictLabel: "searchDistrictLabel",
        searchTalukLabel: "searchTalukLabel",
        searchButtonText: "searchButtonText",

        myProfileTitle: "myProfileTitle",
        noProfileText: "noProfileText",

        feedbackTitle: "feedbackTitle",
        feedbackDescription: "feedbackDescription",
        feedbackLabel: "feedbackLabel",
        submitFeedbackText: "submitFeedbackText",

        rulesModalTitle: "rulesModalTitle",
        rulesCloseText: "rulesCloseText",
        
        existingMember: "existingMemberText",
    
    newMember: "newMemberText",
    };

    Object.entries(idMap).forEach(([key, id]) => {

        const element = $(id);

        if (element && text[key] !== undefined) {
    
    if (key === "languageHeading") {
        element.textContent = "Please Select the Language";
    } else {
        element.textContent = text[key];
    }
    
}
        
    });
    
    setText("languageHeading", "Select Your Language");
    
    
    document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    
    if (text[key] !== undefined) {
        element.textContent = text[key];
    }
});


    // Update input placeholders
    const placeholderMap = {
        memberLoginPhone: "memberLoginPhonePlaceholder",
        memberLoginPassword: "memberLoginPasswordPlaceholder",
        name: "namePlaceholder",
        age: "agePlaceholder",
        occupation: "occupationPlaceholder",
        monthlyIncome: "monthlyIncomePlaceholder",
        motherName: "motherNamePlaceholder",
        fatherName: "fatherNamePlaceholder",
        phone: "phonePlaceholder",
        otp: "otpPlaceholder",
        memberPassword: "passwordPlaceholder",
        confirmPassword: "confirmPasswordPlaceholder",
        feedbackText: "feedbackPlaceholder"
    };

    Object.entries(placeholderMap).forEach(([id, key]) => {

        const element = $(id);

        if (element && text[key] !== undefined) {
            element.placeholder = text[key];
        }
    });


    // Update select placeholders
    const selectPlaceholders = {
        state: "statePlaceholder",
        district: "districtPlaceholder",
        taluk: "talukPlaceholder",
        motherTongue: "motherTonguePlaceholder",
        searchState: "statePlaceholder",
        searchDistrict: "districtPlaceholder",
        searchTaluk: "talukPlaceholder"
    };

    Object.entries(selectPlaceholders).forEach(([id, key]) => {

        const element = $(id);

        if (
            element &&
            element.options.length > 0 &&
            text[key] !== undefined
        ) {
            element.options[0].textContent = text[key];
        }
    });


    // Update registration button safely
    const registerButton = $("registerButton");

    if (registerButton && text.freeRegisterButton) {
        registerButton.textContent = text.freeRegisterButton;
    }


    // Refresh rules if modal is open
    if (
        $("rulesModal") &&
        !$("rulesModal").classList.contains("hidden")
    ) {
        showRules();
    }

    console.log(
        "App language updated:",
        currentLanguage
    );
}




const languageNames = {
    ta: "தமிழ்",
    ml: "മലയാളം",
    te: "తెలుగు",
    kn: "ಕನ್ನಡ"
};

function selectLanguage(language) {
    
    console.log("SELECT LANGUAGE CLICKED:", language);
    
    if (!["ta", "ml", "te", "kn"].includes(language)) {
        console.error("Invalid language:", language);
        return;
    }
    
    currentLanguage = language;
    
    localStorage.setItem(LANGUAGE_KEY, language);
    
    setVisible($("languageScreen"), false);
    setVisible($("userTypeScreen"), true);
    setVisible($("mainApp"), false);
    
    populateStateSelect("state");
    populateStateSelect("searchState");
    
    const text = languageText[currentLanguage] || languageText.ta;
    
    resetSelect("district", text.districtPlaceholder);
    resetSelect("taluk", text.talukPlaceholder);
    resetSelect("searchDistrict", text.districtPlaceholder);
    resetSelect("searchTaluk", text.talukPlaceholder);
    
    updateMotherTongue();
    updateLanguageUI();
    
    console.log("Language selected:", language);
}

window.selectLanguage = selectLanguage;
/* ---------------------------------------------------------
   4. USER TYPE SCREEN
--------------------------------------------------------- */

window.showMemberLogin = function () {

    setVisible($("userTypeScreen"), false);
    setVisible($("mainApp"), true);

    showOnlySection("registerSection");
    
    setVisible($("stepsBar"), false);

    setVisible($("memberLoginCard"), true);
    setVisible($("newRegistrationForm"), false);

    setMessage("memberLoginMessage", "");
};


window.showNewRegistration = function () {

    setVisible($("userTypeScreen"), false);
    setVisible($("mainApp"), true);

    showOnlySection("registerSection");
    
    setVisible($("stepsBar"), false);

    setVisible($("memberLoginCard"), false);
    setVisible($("newRegistrationForm"), true);
};


/* ---------------------------------------------------------
   5. APP SECTION NAVIGATION
--------------------------------------------------------- */

function showOnlySection(sectionId) {

    const sectionIds = [
        "homeSection",
        "registerSection",
        "searchSection",
        "profileSection",
        "feedbackSection"
    ];

    sectionIds.forEach(id => {
        setVisible($(id), id === sectionId);
    });

    // Toggle Menu Auto Close
    const menu = $("sideMenu");

    if (menu) {
        menu.classList.remove("open");
        setVisible(menu, false);
    }
}


function showHome() {

    setVisible($("mainApp"), true);
    showOnlySection("homeSection");
}
function goBack() {
    
    const loginCard = $("memberLoginCard");
    const registrationForm = $("newRegistrationForm");
    
    // Login page → User Type
    if (loginCard && !loginCard.classList.contains("hidden")) {
        setVisible($("mainApp"), false);
        setVisible($("userTypeScreen"), true);
        return;
    }
    
    // New Registration → User Type
    if (registrationForm && !registrationForm.classList.contains("hidden")) {
        setVisible($("mainApp"), false);
        setVisible($("userTypeScreen"), true);
        return;
    }
    
    // Other sections → Home
    showHome();
}

window.goBack = goBack;


function showRegistration() {

    setVisible($("mainApp"), true);

    showOnlySection("registerSection");

    setVisible($("memberLoginCard"), false);
    setVisible($("newRegistrationForm"), true);
}


function showSearch() {

    setVisible($("mainApp"), true);
    showOnlySection("searchSection");

    populateStateSelect("searchState");
}


function showMyProfile() {

    setVisible($("mainApp"), true);
    showOnlySection("profileSection");

    if (typeof loadMyProfile === "function") {
        loadMyProfile();
    }
}


function showFeedback() {

    setVisible($("mainApp"), true);
    showOnlySection("feedbackSection");
}



function toggleMenu() {
    
    const menu = $("sideMenu");
    
    if (!menu) {
        console.error("sideMenu element not found");
        return;
    }
    
    if (menu.classList.contains("open")) {
        
        menu.classList.remove("open");
        setVisible(menu, false);
        
    } else {
        
        setVisible(menu, true);
        menu.classList.add("open");
        
    }
}

window.toggleMenu = toggleMenu;
/* ---------------------------------------------------------
   6. GET LOCATION DATA
--------------------------------------------------------- */

function getAvailableStates() {

    const languageData =
        window.locationData?.[currentLanguage];

    return languageData?.states || {};
}


/* ---------------------------------------------------------
   7. POPULATE STATE DROPDOWN
--------------------------------------------------------- */


function populateStateSelect(selectId) {

    const select = $(selectId);
    if (!select) return;

    const text =
        languageText[currentLanguage] || languageText.ta;

    const states = getAvailableStates();

    resetSelect(selectId, text.statePlaceholder);

    Object.entries(states).forEach(([key, state]) => {

        const option = document.createElement("option");

        option.value = key;
        option.textContent = state.name;

        select.appendChild(option);
    });
}

console.log("Location Data:", window.locationData);

console.log(
    "Current Language:",
    currentLanguage
);

console.log(
    "Available States:",
    getAvailableStates()
);



/* ---------------------------------------------------------
   8. GET SELECTED STATE DATA
--------------------------------------------------------- */

function getSelectedStateData(selectId) {

    const select = $(selectId);
    if (!select || !select.value) return null;

    const states = getAvailableStates();

    return states[select.value] || null;
}


/* ---------------------------------------------------------
   9. REGISTRATION DISTRICTS
--------------------------------------------------------- */

function loadDistricts() {

    const text =
        languageText[currentLanguage] || languageText.ta;

    const stateData =
        getSelectedStateData("state");

    resetSelect(
        "district",
        text.districtPlaceholder
    );

    resetSelect(
        "taluk",
        text.talukPlaceholder
    );

    if (!stateData) {
        updateMotherTongue();
        updateCommunityCategory();
        return;
    }

    Object.entries(stateData.districts || {})
        .forEach(([key, districtName]) => {

            const option =
                document.createElement("option");

            option.value = key;
            option.textContent = districtName;

            $("district").appendChild(option);
        });

    updateMotherTongue();

    console.log("Current Language:", currentLanguage);
console.log("Selected State:", $("state")?.value);
console.log("Available States:", Object.keys(getAvailableStates()));

updateCommunityCategory();

console.log(
    "Category Element:",
    $("community")
);

console.log(
    "Category Options Count:",
    $("community")?.options.length
);

}
/* ---------------------------------------------------------
   10. REGISTRATION TALUKS
--------------------------------------------------------- */

function loadTaluks() {
    
    const text =
        languageText[currentLanguage] || languageText.ta;
    
    const stateData =
        getSelectedStateData("state");
    
    resetSelect(
        "taluk",
        text.talukPlaceholder
    );
    
    if (!stateData) return;
    
    const districtKey = $("district")?.value;
    
    if (!districtKey) return;
    
    const taluks =
        stateData.taluks?.[districtKey] || [];
    
    taluks.forEach(talukName => {
        
        const option =
            document.createElement("option");
        
        option.value = talukName;
        option.textContent = talukName;
        
        $("taluk").appendChild(option);
    });
}

/* ---------------------------------------------------------
   11. SEARCH DISTRICTS
--------------------------------------------------------- */

function loadSearchDistricts() {
    
    const text =
        languageText[currentLanguage] || languageText.ta;
    
    const stateData =
        getSelectedStateData("searchState");
    
    resetSelect(
        "searchDistrict",
        text.districtPlaceholder
    );
    
    resetSelect(
        "searchTaluk",
        text.talukPlaceholder
    );
    
    if (!stateData) return;
    
    Object.entries(stateData.districts || {})
        .forEach(([key, districtName]) => {
            
            const option =
                document.createElement("option");
            
            option.value = key;
            option.textContent = districtName;
            
            $("searchDistrict").appendChild(option);
        });
}
/* ---------------------------------------------------------
   12. SEARCH TALUKS
--------------------------------------------------------- */

function loadSearchTaluks() {
    
    const text =
        languageText[currentLanguage] || languageText.ta;
    
    const stateData =
        getSelectedStateData("searchState");
    
    resetSelect(
        "searchTaluk",
        text.talukPlaceholder
    );
    
    if (!stateData) return;
    
    const districtKey =
        $("searchDistrict")?.value;
    
    if (!districtKey) return;
    
    const taluks =
        stateData.taluks?.[districtKey] || [];
    
    taluks.forEach(talukName => {
        
        const option =
            document.createElement("option");
        
        option.value = talukName;
        option.textContent = talukName;
        
        $("searchTaluk").appendChild(option);
    });
}
/* ---------------------------------------------------------
   13. MOTHER TONGUE
--------------------------------------------------------- */


function updateMotherTongue() {

    const select = $("motherTongue");
    if (!select) return;

    const text =
        languageText[currentLanguage] || languageText.ta;

    resetSelect(
        "motherTongue",
        text.motherTonguePlaceholder
    );

    const stateKey = $("state")?.value;

    if (!stateKey) return;

    let languages = [];

    if (stateKey === "tamilNadu") {

        languages = [
            { value: "ta", label: "தமிழ்" },
            { value: "ur", label: "உருது" }
        ];

    } else if (stateKey === "kerala") {

        languages = [
            { value: "ml", label: "മലയാളം" }
        ];

    } else if (
        stateKey === "andhraPradesh" ||
        stateKey === "telangana"
    ) {

        languages = [
            { value: "te", label: "తెలుగు" }
        ];

    } else if (stateKey === "karnataka") {

        languages = [
            { value: "kn", label: "ಕನ್ನಡ" }
        ];
    }

    languages.forEach(language => {

        const option = document.createElement("option");

        option.value = language.value;
        option.textContent = language.label;

        select.appendChild(option);
    });
}


function updateCommunityCategory() {

    const select = $("community");
    const label = $("categoryLabel");
    const otherBox = $("otherCommunityBox");
    const otherLabel = $("otherCommunityLabel");
    const otherInput = $("otherCommunity");

    if (!select) return;

    const stateKey = $("state")?.value;

    const categoryData = {

        tamilNadu: {
            title: "சமூகப் பிரிவு",
            placeholder: "பிரிவைத் தேர்வு செய்யவும்",
            other: "மற்றவை",
            otherLabel: "உங்கள் சமூகப் பிரிவை உள்ளிடவும்",
            prefer: "தெரிவிக்க விரும்பவில்லை",
            items: [
                ["labbai", "லெப்பை"],
                ["rawther", "ராவுத்தர்"],
                ["marakkayar", "மரைக்காயர்"],
                ["kayalar", "காயலர்"],
                ["sonakar", "சோனகர்"],
                ["shaikh", "ஷேக்"],
                ["syed", "சையத்"],
                ["pathan", "பதான்"],
                ["mughal", "முகலாயர்"],
                ["dakhni", "தக்கினி"],
                ["bohra", "போஹ்ரா"],
                ["navayat", "நவாயத்"]
            ]
        },

        kerala: {
            title: "സാമൂഹിക വിഭാഗം",
            placeholder: "വിഭാഗം തിരഞ്ഞെടുക്കുക",
            other: "മറ്റുള്ളവ",
            otherLabel: "നിങ്ങളുടെ വിഭാഗം നൽകുക",
            prefer: "പറയാൻ താൽപ്പര്യമില്ല",
            items: [
                ["mappila", "മാപ്പിള"],
                ["thangal", "തങ്ങൾ"],
                ["rawther", "റാവുത്തർ"],
                ["labbai", "ലബ്ബൈ"],
                ["methan", "മെതൻ"],
                ["koya", "കോയ"],
                ["pusalan", "പുസലാൻ"],
                ["ossan", "ഒസ്സാൻ"],
                ["memon", "മേമൻ"],
                ["navayath", "നവായത്ത്"]
            ]
        },

        andhraPradesh: {
            title: "సామాజిక వర్గం",
            placeholder: "వర్గాన్ని ఎంచుకోండి",
            other: "ఇతరులు",
            otherLabel: "మీ వర్గం పేరు నమోదు చేయండి",
            prefer: "చెప్పడానికి ఇష్టంలేదు",
            items: [
                ["shaikh", "షేక్"],
                ["syed", "సయ్యద్"],
                ["pathan", "పఠాన్"],
                ["dudekula", "దూదేకుల"],
                ["noor_basha", "నూర్ బాషా"],
                ["qureshi", "ఖురేషి"],
                ["attar_saibulu", "అత్తర్ సాయిబులు"],
                ["faqir", "ఫకీర్"],
                ["siddi", "సిద్ది"],
                ["labbai", "లబ్బై"]
            ]
        },

        telangana: {
            title: "సామాజిక వర్గం",
            placeholder: "వర్గాన్ని ఎంచుకోండి",
            other: "ఇతరులు",
            otherLabel: "మీ వర్గం పేరు నమోదు చేయండి",
            prefer: "చెప్పడానికి ఇష్టంలేదు",
            items: [
                ["shaikh", "షేక్"],
                ["syed", "సయ్యద్"],
                ["pathan", "పఠాన్"],
                ["dudekula", "దూదేకుల"],
                ["attar_saibulu", "అత్తర్ సాయిబులు"],
                ["hajam", "హజామ్"],
                ["qureshi", "ఖురేషి"],
                ["garadi_muslim", "గరడి ముస్లిం"],
                ["gosangi_muslim", "గోసంగి ముస్లిం"],
                ["siddi", "సిద్ది"]
            ]
        },

        karnataka: {
            title: "ಸಾಮಾಜಿಕ ವರ್ಗ",
            placeholder: "ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            other: "ಇತರೆ",
            otherLabel: "ನಿಮ್ಮ ವರ್ಗದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
            prefer: "ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ",
            items: [
                ["beary", "ಬ್ಯಾರಿ"],
                ["navayath", "ನವಾಯತ್"],
                ["konkani_muslim", "ಕೊಂಕಣಿ ಮುಸ್ಲಿಂ"],
                ["cutchi_memon", "ಕಚ್ಚಿ ಮೆಮನ್"],
                ["bohra", "ಬೋಹ್ರಾ"],
                ["dakhni", "ದಖನಿ ಮುಸ್ಲಿಂ"],
                ["labbai", "ಲಬ್ಬೈ"],
                ["qureshi", "ಖುರೇಷಿ"],
                ["siddi", "ಸಿದ್ದಿ"]
            ]
        }
    };

    const data = categoryData[stateKey];

    select.innerHTML = "";

    if (otherBox) {
        otherBox.classList.add("hidden");
    }

    if (otherInput) {
        otherInput.value = "";
    }

    if (!data) {
        if (label) label.textContent = "சமூகப் பிரிவு";
        select.add(new Option("முதலில் மாநிலத்தைத் தேர்வு செய்யவும்", ""));
        return;
    }

    if (label) {
        label.textContent = data.title;
    }

    select.add(new Option(data.placeholder, ""));

    data.items.forEach(([value, name]) => {
        select.add(new Option(name, value));
    });

    select.add(new Option(data.other, "other"));

    select.add(
        new Option(data.prefer, "prefer_not_to_say")
    );

    if (otherLabel) {
    otherLabel.textContent = data.otherLabel;
}

if (otherInput) {
    otherInput.placeholder = data.otherLabel;
}

    select.onchange = function () {

        if (otherBox) {
            if (this.value === "other") {
                otherBox.classList.remove("hidden");
            } else {
                otherBox.classList.add("hidden");
                if (otherInput) otherInput.value = "";
            }
        }
    };
}

/* ---------------------------------------------------------
   14. AGE VALIDATION
--------------------------------------------------------- */

function limitAge(input) {

    if (!input) return;

    let value = Number(input.value);

    if (input.value === "") return;

    if (value > 80) {
        input.value = 80;
    }

    if (value < 18 && input.value.length >= 2) {
        input.setCustomValidity(
            "வயது 18 முதல் 80 வரை இருக்க வேண்டும்"
        );
    } else {
        input.setCustomValidity("");
    }
}


/* ---------------------------------------------------------
   15. OWN HOUSE
--------------------------------------------------------- */

function handleOwnHouse() {

    const ownHouse = $("ownHouse")?.value;

    const group = $("ownHouseCountGroup");

    if (!group) return;

    if (ownHouse === "yes") {

        setVisible(group, true);

    } else {

        setVisible(group, false);

        if ($("ownHouseCount")) {
            $("ownHouseCount").value = "";
        }
    }
}


/* ---------------------------------------------------------
   16. INITIAL STARTUP
--------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", async () => {

    setVisible($("mainApp"), false);
    setVisible($("userTypeScreen"), false);
    
    setVisible($("adminLoginSection"), false);
setVisible($("adminDashboardSection"), false);

    // Always show language selection first
    setVisible($("languageScreen"), true);

    setVisible($("otpSection"), false);
    setVisible($("ownHouseCountGroup"), false);

    updateLanguageUI();

await verifyAdminSession();

    console.log("Southern NikKah Part 1 loaded");

});


/* =========================================================
   Southern NikKah - MAIN.JS
   PART 2: REGISTRATION + VALIDATION
   ========================================================= */

/* =========================================================
   Southern NikKah - MSG91 OTP + MEMBER REGISTRATION
========================================================= */

let otpVerified = false;
let verifiedPhone = "";
let otpAccessToken = "";
let otpRequestId = "";

let pendingProfileDraft = null;


/* ---------------------------------------------------------
   COMMON HELPERS
--------------------------------------------------------- */

function getValue(id) {
    return $(id)?.value?.trim() || "";
}

function getSelectedGender() {
    const selected = document.querySelector(
        'input[name="gender"]:checked'
    );

    return selected?.value || "";
}

function isValidPhone(phone) {
    return /^[6-9]\d{9}$/.test(phone);
}


/* ---------------------------------------------------------
   SEND OTP
--------------------------------------------------------- */

async function sendOTP() {

    const phone = getValue("phone");

    if (!isValidPhone(phone)) {
        alert("சரியான 10 இலக்க Mobile Number உள்ளிடுங்கள்.");
        $("phone")?.focus();
        return;
    }

    if (typeof window.sendOtp !== "function") {
        alert("MSG91 Widget இன்னும் தயாராகவில்லை. பக்கத்தை Refresh செய்து முயற்சி செய்யுங்கள்.");
        return;
    }

    const button = $("sendOtpButton");

    if (button) {
        button.disabled = true;
        button.textContent = "OTP அனுப்பப்படுகிறது...";
    }

    otpVerified = false;
    verifiedPhone = "";
    otpAccessToken = "";
    otpRequestId = "";

    try {

        window.sendOtp(
            "91" + phone,

            (data) => {

                console.log("MSG91 OTP sent:", data);

                otpRequestId =
                    data?.reqId ||
                    data?.requestId ||
                    data?.message ||
                    "";

                if (!otpRequestId) {
                    console.error("MSG91 request ID missing:", data);

                    setMessage(
                        "otpStatus",
                        "OTP Request ID கிடைக்கவில்லை. மீண்டும் முயற்சி செய்யுங்கள்.",
                        "red"
                    );

                    if (button) {
                        button.disabled = false;
                        button.textContent = "OTP அனுப்பு";
                    }

                    return;
                }

                setVisible($("otpSection"), true);

                setMessage(
                    "otpStatus",
                    "OTP அனுப்பப்பட்டுள்ளது. SMS-ல் வந்த OTP-ஐ உள்ளிடுங்கள்.",
                    "green"
                );

                if ($("otp")) {
                    $("otp").value = "";
                    $("otp").focus();
                }

                if (button) {
                    button.disabled = false;
                    button.textContent = "OTP மீண்டும் அனுப்பு";
                }
            },

            (error) => {

                console.error("MSG91 Send OTP Error:", error);

                setMessage(
                    "otpStatus",
                    "OTP அனுப்ப முடியவில்லை. MSG91 Logs-ல் பிழையைப் பாருங்கள்.",
                    "red"
                );

                if (button) {
                    button.disabled = false;
                    button.textContent = "OTP அனுப்பு";
                }
            }
        );

    } catch (error) {

        console.error("Send OTP Error:", error);

        setMessage(
            "otpStatus",
            "OTP அனுப்பும்போது பிழை ஏற்பட்டது.",
            "red"
        );

        if (button) {
            button.disabled = false;
            button.textContent = "OTP அனுப்பு";
        }
    }
}


/* ---------------------------------------------------------
   VERIFY OTP
--------------------------------------------------------- */

async function verifyOTP() {

    const otp = getValue("otp");
    const phone = getValue("phone");

    if (!isValidPhone(phone)) {
        alert("சரியான கைபேசி எண்ணை உள்ளிடுங்கள்.");
        return;
    }

    if (!otpRequestId) {
        alert("முதலில் OTP அனுப்புங்கள்.");
        return;
    }

    if (!/^\d{4,9}$/.test(otp)) {
        alert("சரியான OTP எண்ணை உள்ளிடுங்கள்.");
        $("otp")?.focus();
        return;
    }

    if (typeof window.verifyOtp !== "function") {
        alert("MSG91 Verify வசதி தயாராகவில்லை.");
        return;
    }

    const button = $("verifyOtpButton");

    if (button) {
        button.disabled = true;
        button.textContent = "சரிபார்க்கப்படுகிறது...";
    }

    try {

        window.verifyOtp(
            otp,

            (data) => {

                console.log("MSG91 OTP verified:", data);

                otpAccessToken =
                    data?.message ||
                    data?.accessToken ||
                    data?.token ||
                    "";

                if (!otpAccessToken) {

                    otpVerified = false;

                    setMessage(
                        "otpStatus",
                        "OTP வெற்றியடைந்தது. ஆனால் Access Token கிடைக்கவில்லை.",
                        "red"
                    );

                    if (button) {
                        button.disabled = false;
                        button.textContent = "Verify OTP";
                    }

                    return;
                }

                otpVerified = true;
                verifiedPhone = phone;

                setMessage(
                    "otpStatus",
                    "Mobile Number வெற்றிகரமாக சரிபார்க்கப்பட்டது.",
                    "green"
                );

                if ($("phone")) {
                    $("phone").readOnly = true;
                }

                if (button) {
                    button.disabled = true;
                    button.textContent = "Verified ✓";
                }
            },

            (error) => {

                console.error("MSG91 Verify Error:", error);

                otpVerified = false;
                otpAccessToken = "";

                setMessage(
                    "otpStatus",
                    "தவறான அல்லது காலாவதியான OTP. மீண்டும் முயற்சி செய்யுங்கள்.",
                    "red"
                );

                if (button) {
                    button.disabled = false;
                    button.textContent = "Verify OTP";
                }
            },

            otpRequestId
        );

    } catch (error) {

        console.error("Verify OTP Exception:", error);

        setMessage(
            "otpStatus",
            "OTP சரிபார்ப்பில் பிழை ஏற்பட்டது.",
            "red"
        );

        if (button) {
            button.disabled = false;
            button.textContent = "Verify OTP";
        }
    }
}


/* ---------------------------------------------------------
   REGISTRATION VALIDATION
--------------------------------------------------------- */

function validateRegistration() {

    const name = getValue("name");
    const age = Number(getValue("age"));
    const gender = getSelectedGender();

    const state = getValue("state");
    const district = getValue("district");
    const taluk = getValue("taluk");

    const motherTongue = getValue("motherTongue");
    if (!getValue("community")) {
    alert("Category தேர்வு செய்யுங்கள்.");
    $("community")?.focus();
    return false;
}

if (
    getValue("community") === "other" &&
    !getValue("otherCommunity").trim()
) {
    alert("உங்கள் Category பெயரை உள்ளிடுங்கள்.");
    $("otherCommunity")?.focus();
    return false;
}
    const community =
    getValue("community") === "other" ?
    getValue("otherCommunity").trim() :
    getValue("community") === "prefer_not_to_say" ?
    null :
    getValue("community");
    const phone = getValue("phone");
if (
    getValue("community") === "other" &&
    !getValue("otherCommunity").trim()
) {
    alert("உங்கள் Category பெயரை உள்ளிடவும்");
    $("otherCommunity").focus();
    return;
}
    const password = getValue("memberPassword");
    const confirmPassword = getValue("confirmPassword");

    if (name.length < 2) {
        alert("சரியான பெயரை உள்ளிடுங்கள்.");
        $("name")?.focus();
        return false;
    }

    if (!Number.isInteger(age) || age < 18 || age > 80) {
        alert("வயது 18 முதல் 80 வரை இருக்க வேண்டும்.");
        $("age")?.focus();
        return false;
    }

    if (!gender) {
        alert("பாலினத்தை தேர்வு செய்யுங்கள்.");
        return false;
    }

    if (!state || !district || !taluk) {
        alert("மாநிலம், மாவட்டம், வட்டம் தேர்வு செய்யுங்கள்.");
        return false;
    }

    if (!motherTongue) {
        alert("தாய்மொழியை தேர்வு செய்யுங்கள்.");
        return false;
    }

    if (!isValidPhone(phone)) {
        alert("சரியான Mobile Number உள்ளிடுங்கள்.");
        return false;
    }

    if (!otpVerified ||
        !otpAccessToken ||
        verifiedPhone !== phone) {

        alert("முதலில் OTP சரிபார்ப்பை முடிக்க வேண்டும்.");
        return false;
    }

    if (password.length < 8 || password.length > 72) {
        alert("Password 8 முதல் 72 எழுத்துகளுக்குள் இருக்க வேண்டும்.");
        $("memberPassword")?.focus();
        return false;
    }

    if (password !== confirmPassword) {
        alert("இரண்டு Password-களும் ஒன்றாக இல்லை.");
        $("confirmPassword")?.focus();
        return false;
    }
    if (!$("agreeRules")?.checked) {
        alert("விதிமுறைகளை ஏற்க வேண்டும்.");
        return false;
    }
    
    if (!$("muslimDeclaration")?.checked) {
        alert("முஸ்லிம் உறுதிமொழியை ஏற்க வேண்டும்.");
        return false;
    }
    
    if (!$("agreePhoneShare")?.checked) {
        alert("மொபைல் எண்ணைப் பகிர்வதற்கான ஒப்புதலை வழங்க வேண்டும்.");
        return false;
    }
    
    if (!$("selfDeclaration")?.checked) {
        alert("சுய உறுதிமொழியை ஏற்க வேண்டும்.");
        return false;
    }
    
    return true;
    
}
/* ---------------------------------------------------------
   COLLECT PROFILE
--------------------------------------------------------- */

function collectProfileData() {

    const communityValue = getValue("community");

    const community =
        communityValue === "other"
            ? getValue("otherCommunity").trim()
            : communityValue === "prefer_not_to_say"
                ? null
                : communityValue || null;

    return {
        name: getValue("name"),
        age: Number(getValue("age")),
        gender: getSelectedGender(),

        complexion: getValue("complexion") || null,
        height: getValue("height") || null,
        weight: getValue("weight") || null,

        state: getValue("state"),
        district: getValue("district"),
        taluk: getValue("taluk"),

        motherTongue: getValue("motherTongue"),
        community: community,

  education: getValue("education"),
    occupation: getValue("occupation"),
    monthlyIncome: getValue("monthlyIncome"),
    
    ownHouse: getValue("ownHouse"),
    ownHouseCount: getValue("ownHouseCount"),
    
    motherName: getValue("motherName"),
    fatherName: getValue("fatherName"),
        createdAt: new Date().toISOString()
    };
}


/* ---------------------------------------------------------
   CREATE MEMBER ACCOUNT THROUGH EDGE FUNCTION
--------------------------------------------------------- */

async function createProfile(event) {

    if (event) {
        event.preventDefault();
    }

    if (!validateRegistration()) {
        return;
    }

    const button = $("registerButton");

    if (button) {
        button.disabled = true;
        button.textContent = "பதிவு செய்கிறது...";
    }

    try {

        const profile = collectProfileData();

        const password = getValue("memberPassword");

        const { data, error } =
            await supabaseClient.functions.invoke(
                "verify-msg91-otp",
                {
                    body: {
                        accessToken: otpAccessToken,
                        password: password
                    }
                }
            );

        if (error) {
    console.error("Edge Function Error:", error);
    
    let serverMessage = "";
    
    if (error.context) {
        try {
            const response = await error.context.clone().json();
            console.error("Server Response:", response);
            serverMessage = response.message || "";
        } catch (e) {
            console.error("Response Read Error:", e);
        }
    }
    
    throw new Error(
        serverMessage || "Server இணைப்பில் பிழை. மீண்டும் முயற்சி செய்யுங்கள்."
    );
}
        if (!data?.success || !data?.session) {
            throw new Error(
                data?.message || "Member Account உருவாக்க முடியவில்லை."
            );
        }

        const { error: sessionError } =
            await supabaseClient.auth.setSession({
                access_token: data.session.access_token,
                refresh_token: data.session.refresh_token
            });

        if (sessionError) {
            throw sessionError;
        }

        
// GET CURRENT AUTH USER
const {
    data: authData,
    error: authUserError
} = await supabaseClient.auth.getUser();

if (authUserError || !authData?.user) {
    throw new Error("Supabase User Session கிடைக்கவில்லை.");
}

const user = authData.user;

// PROFILE DATA → DATABASE COLUMNS
const profileRow = {
    user_id: user.id,

    name: profile.name,
    age: profile.age,
    gender: profile.gender,

    marital_status: null,
has_children: null,
children: null,

    complexion: profile.complexion || null,
    height: profile.height || null,
    weight: profile.weight || null,

    state: profile.state || null,
    district: profile.district || null,
    taluk: profile.taluk || null,

    mother_tongue: profile.motherTongue || null,
    muslim_category: null,
    community: profile.community || null,

    education: profile.education || null,
    occupation: profile.occupation || null,
    monthly_income: profile.monthlyIncome || null,

own_house: profile.ownHouse === "yes",
    own_house_count:
    profile.ownHouse === "yes" ?
    Number(profile.ownHouseCount) || null :
    null,
    photo_url: null,
    audio_url: null,

    approval_status: "pending",

    mother_name: profile.motherName || null,
    father_name: profile.fatherName || null,

    created_at: profile.createdAt,
    updated_at: new Date().toISOString(),

    is_blocked: false
};

// INSERT PROFILE INTO SUPABASE
const {
    error: profileInsertError
} = await supabaseClient
    .from("profiles")
    .insert(profileRow);

if (profileInsertError) {
    console.error("Profile INSERT Error:", profileInsertError);

    throw new Error(
        "Auth Account உருவானது. ஆனால் Profile Database-ல் சேமிக்கப்படவில்லை: " +
        profileInsertError.message
    );
}

// SUCCESS ONLY AFTER DATABASE INSERT
pendingProfileDraft = null;

alert(
    "Registration வெற்றிகரமாக முடிந்தது!\n\n" +
    "உங்கள் Profile Admin Approval-க்காக காத்திருக்கிறது."
);

console.log("Profile saved successfully:", user.id);

    } catch (error) {

        console.error("Registration Error:", error);

        alert(
            error.message ||
            "பதிவு செய்யும்போது பிழை ஏற்பட்டது."
        );

    } finally {

        if (button) {
            button.disabled = false;
            button.textContent = "இலவசமாக பதிவு செய்யுங்கள்";
        }
    }
}


/* ---------------------------------------------------------
   PHONE CHANGE INVALIDATES OTP
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

    const phoneInput = $("phone");

    if (!phoneInput) return;

    phoneInput.addEventListener("input", () => {

        phoneInput.readOnly = false;

        if (phoneInput.value.trim() !== verifiedPhone) {

            otpVerified = false;
            verifiedPhone = "";
            otpAccessToken = "";
            otpRequestId = "";

            if ($("verifyOtpButton")) {
                $("verifyOtpButton").disabled = false;
                $("verifyOtpButton").textContent = "Verify OTP";
            }

            setMessage(
                "otpStatus",
                "Mobile Number மாற்றப்பட்டுள்ளது. மீண்டும் OTP அனுப்புங்கள்.",
                "red"
            );
        }
    });
});


/* =========================================================
   Southern NikKah - MAIN.JS
   PART 3: AUDIO RECORDING + RULES
   ========================================================= */

let mediaRecorder = null;
let audioChunks = [];
let audioBlob = null;
let audioUrl = null;
let audioStream = null;
let audioStartTime = 0;
let audioElapsed = 0;
let audioTimerInterval = null;
let isAudioPlaying = false;

const MAX_AUDIO_SECONDS = 50;


/* ---------------------------------------------------------
   1. AUDIO TIMER DISPLAY
--------------------------------------------------------- */

function updateAudioTimer(seconds) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const current =
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0");

    setText("audioTimer", current + " / 00:50");

    const progress = Math.min(
        100,
        (seconds / MAX_AUDIO_SECONDS) * 100
    );

    const progressBar = $("audioProgressBar");

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }
}


/* ---------------------------------------------------------
   2. AUDIO BUTTON DISPLAY
--------------------------------------------------------- */

function updateAudioButtons(recording) {

    setVisible($("startRecordButton"), !recording);
    setVisible($("stopRecordButton"), recording);
    setVisible($("recordIndicator"), recording);
}


/* ---------------------------------------------------------
   3. START AUDIO RECORDING
--------------------------------------------------------- */

async function startRecording() {

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        alert("இந்த browser-ல் Audio Recording வசதி இல்லை.");
        return;
    }

    if (!window.MediaRecorder) {
        alert("இந்த browser MediaRecorder-ஐ ஆதரிக்கவில்லை.");
        return;
    }

    try {

        audioStream =
            await navigator.mediaDevices.getUserMedia({
                audio: true
            });

        audioChunks = [];
        audioBlob = null;

        if (audioUrl) {
            URL.revokeObjectURL(audioUrl);
            audioUrl = null;
        }

        const mimeTypes = [
            "audio/webm;codecs=opus",
            "audio/webm",
            "audio/mp4"
        ];

        const supportedType =
            mimeTypes.find(type =>
                MediaRecorder.isTypeSupported(type)
            );

        mediaRecorder = supportedType
            ? new MediaRecorder(audioStream, {
                mimeType: supportedType
            })
            : new MediaRecorder(audioStream);

        mediaRecorder.ondataavailable = event => {

            if (event.data && event.data.size > 0) {
                audioChunks.push(event.data);
            }
        };

        mediaRecorder.onstop = () => {

            audioBlob = new Blob(audioChunks, {
                type: mediaRecorder.mimeType || "audio/webm"
            });

            audioUrl = URL.createObjectURL(audioBlob);

            const preview = $("audioPreview");

            if (preview) {
                preview.src = audioUrl;
                preview.load();
            }

            setVisible($("playAudioButton"), true);
            setVisible($("pauseAudioButton"), false);

            updateAudioButtons(false);

            stopAudioTimer();
            stopAudioStream();

            setMessage(
                "otpStatus",
                "",
                ""
            );
        };

        mediaRecorder.start();

        audioStartTime = Date.now();
        audioElapsed = 0;

        updateAudioTimer(0);
        updateAudioButtons(true);

        setVisible($("playAudioButton"), false);
        setVisible($("pauseAudioButton"), false);

        audioTimerInterval = setInterval(() => {

            audioElapsed = Math.floor(
                (Date.now() - audioStartTime) / 1000
            );

            updateAudioTimer(audioElapsed);

            if (audioElapsed >= MAX_AUDIO_SECONDS) {
                stopRecording();
            }

        }, 250);

    } catch (error) {

        console.error("Audio recording error:", error);

        alert(
            "Microphone அனுமதி தேவை. Browser Settings-ல் அனுமதி வழங்குங்கள்."
        );

        stopAudioStream();
    }
}


/* ---------------------------------------------------------
   4. STOP AUDIO RECORDING
--------------------------------------------------------- */

function stopRecording() {

    if (
        mediaRecorder &&
        mediaRecorder.state === "recording"
    ) {
        mediaRecorder.stop();
    }

    stopAudioTimer();
}


/* ---------------------------------------------------------
   5. STOP AUDIO TIMER
--------------------------------------------------------- */

function stopAudioTimer() {

    if (audioTimerInterval) {

        clearInterval(audioTimerInterval);
        audioTimerInterval = null;
    }
}


/* ---------------------------------------------------------
   6. STOP MICROPHONE STREAM
--------------------------------------------------------- */

function stopAudioStream() {

    if (audioStream) {

        audioStream.getTracks().forEach(track => {
            track.stop();
        });

        audioStream = null;
    }
}


/* ---------------------------------------------------------
   7. PLAY AUDIO
--------------------------------------------------------- */

function toggleAudioPlayback() {

    const preview = $("audioPreview");

    if (!preview || !preview.src) {
        alert("முதலில் Audio பதிவு செய்யுங்கள்.");
        return;
    }

    preview.play()
        .then(() => {

            isAudioPlaying = true;

            setVisible($("pauseAudioButton"), true);
        })
        .catch(error => {

            console.error("Audio playback error:", error);

            alert("Audio Play செய்ய முடியவில்லை.");
        });
}


/* ---------------------------------------------------------
   8. PAUSE AUDIO
--------------------------------------------------------- */

function pauseAudioPlayback() {

    const preview = $("audioPreview");

    if (!preview) return;

    preview.pause();

    isAudioPlaying = false;

    setVisible($("pauseAudioButton"), false);
}


/* ---------------------------------------------------------
   9. AUDIO EVENTS
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

    const preview = $("audioPreview");

    if (!preview) return;

    preview.addEventListener("ended", () => {

        isAudioPlaying = false;

        setVisible($("pauseAudioButton"), false);
    });
});


/* ---------------------------------------------------------
   10. RULES CONTENT
--------------------------------------------------------- */

const rulesText = {

    ta: `
        <h3>Southern NikKah விதிமுறைகள்</h3>
        <p>1. சரியான தனிப்பட்ட தகவல்களை மட்டும் பதிவு செய்ய வேண்டும்.</p>
        <p>2. வயது 18 முதல் 80 வரை இருக்க வேண்டும்.</p>
        <p>3. மற்றவர்களின் புகைப்படம் அல்லது தகவல்களை அனுமதியின்றி பயன்படுத்தக்கூடாது.</p>
        <p>4. தவறான தகவல்கள் அல்லது போலி பதிவுகள் அனுமதிக்கப்படாது.</p>
        <p>5. ஒவ்வொரு புதிய பதிவும் Admin Approval பெற்ற பிறகே பொதுவில் காணப்படும்.</p>
        <p>6. Profile திருத்தப்பட்டால் மீண்டும் Admin Approval தேவைப்படும்.</p>
        <p>7. Contact Number பார்ப்பது கட்டண வசதி.</p>
        <p>8. மற்ற உறுப்பினர்களைத் தொந்தரவு செய்யக்கூடாது.</p>
        <p>9. தவறான பயன்பாடு கண்டறியப்பட்டால் கணக்கு தடை செய்யப்படலாம்.</p>
        <p>10. பதிவு செய்வது இலவசம்.</p>
    `,

    ml: `
        <h3>Southern NikKah നിയമങ്ങൾ</h3>
        <p>1. ശരിയായ വ്യക്തിഗത വിവരങ്ങൾ മാത്രം നൽകണം.</p>
        <p>2. പ്രായം 18 മുതൽ 80 വരെ ആയിരിക്കണം.</p>
        <p>3. മറ്റുള്ളവരുടെ ഫോട്ടോകളോ വിവരങ്ങളോ അനുമതിയില്ലാതെ ഉപയോഗിക്കരുത്.</p>
        <p>4. തെറ്റായ വിവരങ്ങളോ വ്യാജ പ്രൊഫൈലുകളോ അനുവദനീയമല്ല.</p>
        <p>5. അഡ്മിൻ അംഗീകരിച്ച ശേഷമേ പുതിയ പ്രൊഫൈൽ പൊതുവിൽ കാണൂ.</p>
        <p>6. പ്രൊഫൈൽ തിരുത്തിയാൽ വീണ്ടും അഡ്മിൻ അംഗീകാരം ആവശ്യമാണ്.</p>
        <p>7. ഫോൺ നമ്പർ കാണുന്നത് പണമടച്ചുള്ള സൗകര്യമാണ്.</p>
        <p>8. മറ്റ് അംഗങ്ങളെ ശല്യപ്പെടുത്തരുത്.</p>
        <p>9. ദുരുപയോഗം കണ്ടെത്തിയാൽ അക്കൗണ്ട് തടയപ്പെടാം.</p>
        <p>10. രജിസ്ട്രേഷൻ സൗജന്യമാണ്.</p>
    `,

    te: `
        <h3>Southern NikKah నియమాలు</h3>
        <p>1. సరైన వ్యక్తిగత వివరాలను మాత్రమే నమోదు చేయాలి.</p>
        <p>2. వయస్సు 18 నుండి 80 మధ్య ఉండాలి.</p>
        <p>3. ఇతరుల ఫోటోలు లేదా సమాచారాన్ని అనుమతి లేకుండా ఉపయోగించకూడదు.</p>
        <p>4. తప్పుడు వివరాలు లేదా నకిలీ ప్రొఫైళ్లు అనుమతించబడవు.</p>
        <p>5. అడ్మిన్ ఆమోదించిన తర్వాతే కొత్త ప్రొఫైల్ అందరికీ కనిపిస్తుంది.</p>
        <p>6. ప్రొఫైల్‌ను సవరించిన తర్వాత మళ్లీ అడ్మిన్ ఆమోదం అవసరం.</p>
        <p>7. ఫోన్ నంబర్ చూడటం చెల్లింపు సదుపాయం.</p>
        <p>8. ఇతర సభ్యులను ఇబ్బంది పెట్టకూడదు.</p>
        <p>9. దుర్వినియోగం గుర్తించబడితే ఖాతా నిలిపివేయబడవచ్చు.</p>
        <p>10. నమోదు ఉచితం.</p>
    `,

    kn: `
        <h3>Southern NikKah ನಿಯಮಗಳು</h3>
        <p>1. ಸರಿಯಾದ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನಮೂದಿಸಬೇಕು.</p>
        <p>2. ವಯಸ್ಸು 18 ರಿಂದ 80ರ ನಡುವೆ ಇರಬೇಕು.</p>
        <p>3. ಇತರರ ಫೋಟೋಗಳು ಅಥವಾ ಮಾಹಿತಿಯನ್ನು ಅನುಮತಿಯಿಲ್ಲದೆ ಬಳಸಬಾರದು.</p>
        <p>4. ತಪ್ಪು ಮಾಹಿತಿ ಅಥವಾ ನಕಲಿ ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಅನುಮತಿಸಲಾಗುವುದಿಲ್ಲ.</p>
        <p>5. ನಿರ್ವಾಹಕರ ಅನುಮೋದನೆಯ ನಂತರವೇ ಹೊಸ ಪ್ರೊಫೈಲ್ ಸಾರ್ವಜನಿಕವಾಗಿ ಕಾಣುತ್ತದೆ.</p>
        <p>6. ಪ್ರೊಫೈಲ್ ತಿದ್ದುಪಡಿ ಮಾಡಿದ ನಂತರ ಮತ್ತೆ ನಿರ್ವಾಹಕರ ಅನುಮೋದನೆ ಅಗತ್ಯ.</p>
        <p>7. ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ನೋಡುವುದು ಪಾವತಿ ಸೌಲಭ್ಯವಾಗಿದೆ.</p>
        <p>8. ಇತರ ಸದಸ್ಯರಿಗೆ ತೊಂದರೆ ಕೊಡಬಾರದು.</p>
        <p>9. ದುರುಪಯೋಗ ಕಂಡುಬಂದರೆ ಖಾತೆಯನ್ನು ನಿರ್ಬಂಧಿಸಬಹುದು.</p>
        <p>10. ನೋಂದಣಿ ಉಚಿತವಾಗಿದೆ.</p>
    `

};


/* ---------------------------------------------------------
   11. SHOW RULES
--------------------------------------------------------- */

function showRules() {

    const modal = $("rulesModal");
    const content = $("rulesContent");

    if (!modal || !content) return;

    content.innerHTML =
        rulesText[currentLanguage] || rulesText.ta;

    setVisible(modal, true);
}


/* ---------------------------------------------------------
   12. CLOSE RULES
--------------------------------------------------------- */

function closeRules() {

    setVisible($("rulesModal"), false);
}


/* ---------------------------------------------------------
   13. CLOSE MODAL WHEN BACKGROUND CLICKED
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

    const modal = $("rulesModal");

    if (!modal) return;

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeRules();
        }
    });
});


console.log("Southern NikKah Part 3 loaded");

/* =========================================================
   Southern NikKah - MAIN.JS
   PART 4: SEARCH + MY PROFILE + ADMIN ENTRY
   ========================================================= */

/* ---------------------------------------------------------
   1. SECRET ADMIN ENTRY
--------------------------------------------------------- */

let adminTapCount = 0;
let adminTapTimer = null;

function handleSecretAdminTap() {

    adminTapCount++;

    if (adminTapTimer) {
        clearTimeout(adminTapTimer);
    }

    adminTapTimer = setTimeout(() => {
        adminTapCount = 0;
    }, 3000);

    if (adminTapCount >= 5) {

        adminTapCount = 0;

        clearTimeout(adminTapTimer);

        setVisible($("mainApp"), false);
        setVisible($("languageScreen"), false);
        setVisible($("userTypeScreen"), false);

        setVisible($("adminLoginSection"), true);
        setVisible($("adminDashboardSection"), false);

        setMessage("adminLoginMessage", "");
    }
}


/* ---------------------------------------------------------
   2. SEARCH PROFILES
--------------------------------------------------------- */

// PUBLIC PROFILE SEARCH

async function searchProfiles() {

    const gender = getValue("searchGender");
    const state = getValue("searchState");
    const district = getValue("searchDistrict");
    const taluk = getValue("searchTaluk");
    console.log("SEARCH VALUES:", {
    gender,
    state,
    district,
    taluk
});
    
    
    
    
    

    const results = $("searchResults");
    if (!results) return;

    if (!state) {
        alert("மாநிலத்தை தேர்வு செய்யுங்கள்.");
        return;
    }

    if (!district) {
        alert("மாவட்டத்தை தேர்வு செய்யுங்கள்.");
        return;
    }

    results.replaceChildren();

    const loading = document.createElement("p");
    loading.textContent = "Profiles தேடப்படுகிறது...";
    results.appendChild(loading);

    try {

        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        if (!user) {
            throw new Error("முதலில் Member Login செய்யுங்கள்.");
        }

        let query = supabaseClient
            .from("profiles")
            .select("*")
            .eq("approval_status", "approved")
            .eq("is_blocked", false)
            .neq("user_id", user.id);

        if (gender) query = query.eq("gender", gender);
        if (state) query = query.eq("state", state);
        if (district) query = query.eq("district", district);
        if (taluk) query = query.eq("taluk", taluk);

        const { data, error } = await query;
        
        console.log("SEARCH ERROR:", error);
console.log("SEARCH DATA:", data);

        if (error) throw error;

        results.replaceChildren();

        if (!data || data.length === 0) {
            const message = document.createElement("p");
            message.textContent =
                "பொருத்தமான Profiles எதுவும் இல்லை.";
            results.appendChild(message);
            return;
        }

        // Get likes made by current member
        const { data: myLikes, error: likesError } =
            await supabaseClient
                .from("profile_likes")
                .select("liked_user_id")
                .eq("liker_user_id", user.id);

        if (likesError) throw likesError;

        const likedUsers = new Set(
            (myLikes || []).map(item => item.liked_user_id)
        );

        data.forEach(profile => {

            const card = document.createElement("div");
         card.className = "form-card";

            const name = document.createElement("h3");
            name.textContent = profile.name || "பெயர் இல்லை";

            const age = document.createElement("p");
            age.textContent = "Age: " + (profile.age || "-");

            const location = document.createElement("p");
            location.textContent =
                "District: " + (profile.district || "-");

            const status = document.createElement("p");
            status.textContent =
                "Status: " + profile.approval_status;

            const likeButton = document.createElement("button");
            likeButton.type = "button";

            let isLiked = likedUsers.has(profile.user_id);

            function updateLikeButton() {
                likeButton.textContent = isLiked
                    ? "♥ Liked"
                    : "♡ Like";

                likeButton.style.background =
                    isLiked ? "#e54865" : "#087f5b";

                likeButton.style.color = "#ffffff";
            }

            updateLikeButton();

            likeButton.onclick = async () => {

                likeButton.disabled = true;

                try {

                    if (isLiked) {

                        const { error: deleteError } =
                            await supabaseClient
                                .from("profile_likes")
                                .delete()
                                .eq("liker_user_id", user.id)
                                .eq("liked_user_id", profile.user_id);

                        if (deleteError) throw deleteError;

                        isLiked = false;
                        likedUsers.delete(profile.user_id);

                    } else {

                        const { error: insertError } =
                            await supabaseClient
                                .from("profile_likes")
                                .insert({
                                    liker_user_id: user.id,
                                    liked_user_id: profile.user_id
                                });

                        if (insertError) throw insertError;

                        isLiked = true;
                        likedUsers.add(profile.user_id);
                    }

                    updateLikeButton();

                } catch (error) {

                    console.error("Like Error:", error);
                    alert("Like மாற்ற முடியவில்லை: " + error.message);

                } finally {
                    likeButton.disabled = false;
                }
            };

            card.append(
                name,
                age,
                location,
                status,
                likeButton
            );

            results.appendChild(card);
        });

    } catch (error) {

        console.error("Profile Search Error:", error);

        results.replaceChildren();

        const message = document.createElement("p");
        message.textContent = "Search Error: " + error.message;

        results.appendChild(message);
    }
}

window.searchProfiles = searchProfiles;

/* ---------------------------------------------------------
   3. MY PROFILE
--------------------------------------------------------- */


async function loadMyProfile() {

    const profileCard = $("profileCard");

    if (!profileCard) return;

    profileCard.replaceChildren();

    const message = document.createElement("p");
    message.textContent = "உங்கள் Profile ஏற்றப்படுகிறது...";
    profileCard.appendChild(message);

    try {

        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        if (!user) {
            throw new Error("முதலில் Member Login செய்யுங்கள்.");
        }

        const { data: profile, error } =
            await supabaseClient
                .from("profiles")
                .select("*")
                .eq("user_id", user.id)
                .maybeSingle();

        if (error) throw error;

        profileCard.replaceChildren();

        if (!profile) {
            const p = document.createElement("p");
            p.textContent =
                "உங்கள் Profile Database-ல் இன்னும் இல்லை.";
            profileCard.appendChild(p);
            return;
        }
             const profileDetailsCard = document.createElement("div");
profileDetailsCard.className = "profile-details-card";
profileCard.appendChild(profileDetailsCard);
             
             const fields = [
            ["பெயர்", profile.name],
            ["வயது", profile.age],
            ["பாலினம்", profile.gender],
            ["மாவட்டம்", profile.district],
            ["வட்டம்", profile.taluk],
            ["Profile Status", profile.approval_status]
        ];

        fields.forEach(([label, value]) => {

            const p = document.createElement("p");
            p.textContent = label + ": " + (value ?? "-");
            profileDetailsCard.appendChild(p);
        });

        if (profile.approval_status === "pending") {
            const p = document.createElement("p");
            p.textContent =
                "உங்கள் Profile Admin Approval-க்காக காத்திருக்கிறது.";
            profileDetailsCard.appendChild(p);
        }
           // MEMBER REJECTED PROFILE EDIT NOTICE
const { data: rejectedEdits, error: rejectedError } =
await supabaseClient
    .from("profile_edits")
    .select("id, rejection_reason, updated_at")
    .eq("user_id", user.id)
    .eq("status", "rejected")
    .order("updated_at", { ascending: false })
    .limit(1);

if (rejectedError) throw rejectedError;

console.log("REJECTED EDITS:", rejectedEdits);

if (rejectedEdits && rejectedEdits.length > 0) {
    
    const rejected = rejectedEdits[0];
    
    const rejectionCard = document.createElement("div");
    rejectionCard.className = "rejection-notice";
    
    const heading = document.createElement("h3");
    heading.textContent = "❌ Profile Update Rejected";
    
    const reason = document.createElement("p");
    reason.textContent =
        "Admin காரணம்: " +
        (rejected.rejection_reason || "காரணம் குறிப்பிடப்படவில்லை.");
    
    const status = document.createElement("p");
    status.textContent = "Status: Rejected";
    
    rejectionCard.append(heading, reason, status);
    profileDetailsCard.appendChild(rejectionCard);
} 
            
            
            // PROFILE EDIT BUTTON
const editButton = document.createElement("button");

editButton.type = "button";
editButton.className = "primary-btn";
editButton.textContent = "✏️ Profile Edit";

editButton.onclick = showMemberProfileEdit;

profileDetailsCard.appendChild(editButton);
         
        // MEMBER FEEDBACK & ADMIN REPLIES
        const feedbackSection = document.createElement("div");
feedbackSection.className = "my-feedback-section";
profileCard.appendChild(feedbackSection);
        
        
        
        const feedbackHeading = document.createElement("h3");
        feedbackHeading.textContent =
            "💬 எனது கருத்துகள் & Admin பதில்கள்";

        feedbackSection.appendChild(feedbackHeading);

        const { data: feedbackList, error: feedbackError } =
            await supabaseClient
                .from("feedback")
                .select("id, subject, message, status, admin_reply, created_at")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

        if (feedbackError) throw feedbackError;

        if (!feedbackList || feedbackList.length === 0) {

            const emptyMessage = document.createElement("p");
            emptyMessage.textContent =
                "நீங்கள் இதுவரை கருத்து அல்லது புகார் அனுப்பவில்லை.";

            profileCard.appendChild(emptyMessage);

        } else {

            feedbackList.forEach(item => {

                const card = document.createElement("div");
             
             card.className = "my-feedback-card";

                const subject = document.createElement("h4");
                subject.textContent =
                    item.subject || "கருத்து / புகார்";

                const message = document.createElement("p");
                message.textContent =
                    "உங்கள் கருத்து: " + (item.message || "");

            
const status = document.createElement("span");

const currentStatus =
    (item.status || "pending").toLowerCase();

status.className =
    "feedback-status " +
    (currentStatus === "resolved" ? "resolved" : "pending");

status.textContent =
    currentStatus === "resolved"
        ? "✓ Resolved"
        : "⏳ Pending";

                const reply = document.createElement("p");
                reply.textContent = item.admin_reply
                    ? "Admin பதில்: " + item.admin_reply
                    : "Admin பதில் இன்னும் வரவில்லை.";

                card.append(
                    subject,
                    message,
                    status,
                    reply
                );

                feedbackSection.appendChild(card);

            });
        }

    } catch (error) {

        console.error("Load My Profile Error:", error);

        profileCard.replaceChildren();

        const p = document.createElement("p");
        p.textContent = "Profile Error: " + error.message;
        profileCard.appendChild(p);
    }
}

window.loadMyProfile = loadMyProfile;


/* ---------------------------------------------------------
   4. FEEDBACK SUBMISSION
--------------------------------------------------------- */


async function submitFeedback() {

    const feedback = getValue("feedbackText");

    if (feedback.length < 5) {
        alert("குறைந்தது 5 எழுத்துகள் கொண்ட கருத்தை உள்ளிடுங்கள்.");
        $("feedbackText")?.focus();
        return;
    }

    if (feedback.length > 1000) {
        alert("கருத்து 1000 எழுத்துகளுக்குள் இருக்க வேண்டும்.");
        return;
    }

    try {

        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        if (!user) {
            alert("முதலில் Member Login செய்யுங்கள்.");
            return;
        }

        const { error } = await supabaseClient
            .from("feedback")
       .insert({
    user_id: user.id,
    subject: "கருத்து / புகார்",
    message: feedback,
    status: "pending"
});

        if (error) throw error;

        alert("உங்கள் கருத்து வெற்றிகரமாக அனுப்பப்பட்டது.");

        $("feedbackText").value = "";

    } catch (error) {

        console.error("Feedback Submit Error:", error);
        alert("கருத்தை அனுப்ப முடியவில்லை: " + error.message);
    }
}

window.submitFeedback = submitFeedback;


/* ---------------------------------------------------------
   5. MENU INITIALIZATION
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

    setVisible($("sideMenu"), false);

    const secretTrigger = $("secretAdminTrigger");

    if (secretTrigger) {
        secretTrigger.style.cursor = "pointer";
    }

    console.log("Southern NikKah Part 4 loaded");
});


console.log("Southern NikKah Search and Profile ready");

// SECRET ADMIN ENTRY
let adminLogoTapCount = 0;
let adminLogoTapTimer = null;

document.addEventListener("DOMContentLoaded", () => {
    
    const logo = document.getElementById("secretAdminLogo");
    
    if (!logo) return;
    
    logo.addEventListener("click", () => {
        
        adminLogoTapCount++;
        
        clearTimeout(adminLogoTapTimer);
        
        adminLogoTapTimer = setTimeout(() => {
            adminLogoTapCount = 0;
        }, 2000);
        
        if (adminLogoTapCount >= 5) {
            
            adminLogoTapCount = 0;
            
            const adminLogin =
                document.getElementById("adminLoginSection");
            
            if (adminLogin) {
                adminLogin.classList.remove("hidden");
                adminLogin.scrollIntoView({
                    behavior: "smooth"
                });
            }
            
            console.log("Secret Admin Entry opened");
        }
        
    });
    
});

// ADMIN LOGIN
async function adminLogin() {
    
    const email =
        $("adminEmail")?.value.trim();
    
    const password =
        $("adminPassword")?.value;
    
    if (!email || !password) {
        setMessage(
            "adminLoginMessage",
            "Email மற்றும் Password உள்ளிடுங்கள்"
        );
        return;
    }
    
    setMessage(
        "adminLoginMessage",
        "சரிபார்க்கப்படுகிறது..."
    );
    
    try {
        
        const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email,
            password
        });
        
        if (error) throw error;
        
        const { data: isAdmin, error: adminError } =
        await supabaseClient.rpc("is_admin");
        
        if (adminError) throw adminError;
        
        if (isAdmin !== true) {
            
            await supabaseClient.auth.signOut();
            
            throw new Error(
                "இந்தக் கணக்கிற்கு Admin அனுமதி இல்லை."
            );
        }
        
        setVisible($("adminLoginSection"), false);
        setVisible($("adminDashboardSection"), true);
        
        await loadAdminDashboard();
        
        setMessage(
            "adminLoginMessage",
            "Admin Login வெற்றிகரமாக முடிந்தது."
        );
        
        console.log("Admin authenticated");
        
    } catch (error) {
        
        console.error("Admin Login Error:", error);
        
        setMessage(
            "adminLoginMessage",
            error.message || "Login தோல்வியடைந்தது."
        );
    }
}


// ADMIN LOGOUT
async function adminLogout() {
    
    const { error } =
    await supabaseClient.auth.signOut();
    
    if (error) {
        console.error("Admin Logout Error:", error);
        return;
    }
    
    if ($("adminEmail")) {
        $("adminEmail").value = "";
    }
    
    if ($("adminPassword")) {
        $("adminPassword").value = "";
    }
    
    clearAdminContent();

if ($("adminPendingProfiles")) {
    $("adminPendingProfiles").innerHTML = "";
}
    setVisible($("adminDashboardSection"), false);
    setVisible($("adminLoginSection"), false);
    setVisible($("languageScreen"), true);
    
    console.log("Admin logged out");
}

window.adminLogin = adminLogin;
window.adminLogout = adminLogout;

// ADMIN SESSION VERIFICATION
async function verifyAdminSession() {
    
    try {
        
        const { data: sessionData, error } =
        await supabaseClient.auth.getSession();
        
        if (error) throw error;
        
        const session = sessionData.session;
        
        if (!session) {
            setVisible($("adminDashboardSection"), false);
            return false;
        }
        
        const { data: isAdmin, error: adminError } =
        await supabaseClient.rpc("is_admin");
        
        if (adminError) throw adminError;
        
        if (isAdmin !== true) {
            await supabaseClient.auth.signOut();
            setVisible($("adminDashboardSection"), false);
            return false;
        }
        
        return true;
        
    } catch (error) {
        
        console.error("Admin Session Error:", error);
        
        setVisible($("adminDashboardSection"), false);
        
        return false;
    }
}

window.verifyAdminSession = verifyAdminSession;
// LOAD PENDING PROFILES
async function loadPendingProfiles() {
    
    const container = $("adminPendingProfiles");
    const contentBox = $("adminContent");
if (contentBox) {
    contentBox.innerHTML = "";
}
    if (!container) {
        console.error("adminPendingProfiles element not found");
        return;
    }
    
    container.innerHTML = "Pending Profiles ஏற்றப்படுகிறது...";
    
    try {
        
        const { data, error } = await supabaseClient
            .from("profiles")
            .select("*")
            .eq("approval_status", "pending");
        
        if (error) throw error;
        
        if (!data || data.length === 0) {
            container.innerHTML = "Pending Profiles எதுவும் இல்லை.";
            return;
        }
        container.innerHTML = data.map(profile => `
    <div class="form-card">

        <h3>${profile.name || "பெயர் இல்லை"}</h3>

        <p>Age: ${profile.age || "-"}</p>

        <p>District: ${profile.district || "-"}</p>

        <p>Status: ${profile.approval_status}</p>

        <button type="button"
            onclick="updateProfileApproval('${profile.id}', 'approved')">
            ✅ Approve
        </button>

        <button type="button"
            onclick="updateProfileApproval('${profile.id}', 'rejected')">
            ❌ Reject
        </button>

    </div>
`).join("");
    } catch (error) {
        
        console.error("Pending Profiles Error:", error);
        
        container.innerHTML =
            "Profiles ஏற்றுவதில் பிழை: " + error.message;
    }
    }
    
    window.loadPendingProfiles = loadPendingProfiles;
    // UPDATE PROFILE APPROVAL
async function updateProfileApproval(profileId, status) {
    
    if (!["approved", "rejected"].includes(status)) {
        return;
    }
    
    const { error } = await supabaseClient
        .from("profiles")
        .update({ approval_status: status })
        .eq("id", profileId);
    
    if (error) {
        console.error("Approval Error:", error);
        alert(error.message);
        return;
    }
    
    alert("Profile Status Updated: " + status);
    
    await loadPendingProfiles();
    await loadAdminDashboard();
}

window.updateProfileApproval = updateProfileApproval;
// LOAD ALL PROFILES

// LOAD ALL PROFILES
async function loadAllProfiles() {
    clearAdminContent();
    const container = $("adminContent");
    
    const pendingBox = $("adminPendingProfiles");

if (pendingBox) pendingBox.innerHTML = "";
    
    if (!container) {
        console.error("adminContent not found");
        return;
    }
    
    container.innerHTML = "All Profiles ஏற்றப்படுகிறது...";
    
    try {
        
        const { data, error } = await supabaseClient
            .from("profiles")
            .select("*")
            .order("created_at", { ascending: false });
        
        if (error) throw error;
        
        if (!data || data.length === 0) {
            container.innerHTML = "Profiles எதுவும் இல்லை.";
            return;
        }
        
        await loadAdminDashboard();
        
        container.innerHTML = data.map(profile => `
            <div class="form-card">

                <h3>${profile.name || "பெயர் இல்லை"}</h3>

                <p>Age: ${profile.age || "-"}</p>

                <p>District: ${profile.district || "-"}</p>

                <p>Status: ${profile.approval_status || "-"}</p>

                <p>Blocked: ${profile.is_blocked ? "Yes" : "No"}</p>

                <button type="button"
                    onclick="updateProfileBlock('${profile.id}', ${!profile.is_blocked})">

                    ${profile.is_blocked ? "🔓 Unblock" : "🚫 Block"}

                </button>

            </div>
        `).join("");
        
    } catch (error) {
        
        console.error("All Profiles Error:", error);
        
        container.innerHTML =
            "Profiles ஏற்றுவதில் பிழை: " + error.message;
    }
}

window.loadAllProfiles = loadAllProfiles;

async function loadProfilesByGender(gender) {
clearAdminContent();
    const container = $("adminContent");
    
    const pendingBox = $("adminPendingProfiles");

if (pendingBox) pendingBox.innerHTML = "";

    if (!container) return;

    container.innerHTML = gender + " Profiles ஏற்றப்படுகிறது...";

    try {

        const { data, error } = await supabaseClient
            .from("profiles")
            .select("*")
            .eq("gender", gender.toLowerCase())
            .order("created_at", { ascending: false });

        if (error) throw error;

        if (!data || data.length === 0) {
            container.innerHTML =
                gender + " Profiles எதுவும் இல்லை.";
            return;
        }

        container.innerHTML = data.map(profile => `
            <div class="form-card">

                <h3>${profile.name || "பெயர் இல்லை"}</h3>

                <p>Age: ${profile.age || "-"}</p>

                <p>District: ${profile.district || "-"}</p>

                <p>Gender: ${profile.gender || "-"}</p>

                <p>Status: ${profile.approval_status || "-"}</p>

                <p>Blocked: ${profile.is_blocked ? "Yes" : "No"}</p>

                <button type="button"
                    onclick="updateProfileBlock('${profile.id}', ${!profile.is_blocked})">

                    ${profile.is_blocked ? "🔓 Unblock" : "🚫 Block"}

                </button>

            </div>
        `).join("");

    } catch (error) {

        console.error("Gender Filter Error:", error);

        container.innerHTML =
            "Profiles ஏற்றுவதில் பிழை: " + error.message;
    }
}

window.loadProfilesByGender = loadProfilesByGender;


// BLOCK / UNBLOCK PROFILE
async function updateProfileBlock(profileId, blocked) {
    
    const { error } = await supabaseClient
        .from("profiles")
        .update({ is_blocked: blocked })
        .eq("id", profileId);
    
    if (error) {
        console.error("Block Error:", error);
        alert(error.message);
        return;
    }
    
    alert(blocked ?
        "Profile Blocked Successfully" :
        "Profile Unblocked Successfully"
    );
    
    await loadAllProfiles();
    await loadAdminDashboard();
}

window.updateProfileBlock = updateProfileBlock;
// ADMIN DASHBOARD COUNTS

async function loadAdminDashboard() {

    try {

        const counts = [
            ["totalProfiles", null],
            ["pendingProfiles", "pending"],
            ["approvedProfiles", "approved"],
            ["rejectedProfiles", "rejected"]
        ];

        for (const [elementId, status] of counts) {

            let query = supabaseClient
                .from("profiles")
                .select("*", { count: "exact", head: true });

            if (status) {
                query = query.eq("approval_status", status);
            }

            const { count, error } = await query;

            if (error) throw error;

            const element = $(elementId);

            if (element) {
                element.textContent = count ?? 0;
            }
        }

        // MALE PROFILES COUNT
        const { count: maleCount, error: maleError } =
            await supabaseClient
                .from("profiles")
                .select("*", { count: "exact", head: true })
                .eq("gender", "male");

        if (maleError) throw maleError;

        if ($("maleProfiles")) {
            $("maleProfiles").textContent = maleCount ?? 0;
        }

        // FEMALE PROFILES COUNT
        const { count: femaleCount, error: femaleError } =
            await supabaseClient
                .from("profiles")
                .select("*", { count: "exact", head: true })
                .eq("gender", "female");

        if (femaleError) throw femaleError;

        if ($("femaleProfiles")) {
            $("femaleProfiles").textContent = femaleCount ?? 0;
        }

        // BLOCKED PROFILES COUNT
        const { count: blockedCount, error: blockedError } =
            await supabaseClient
                .from("profiles")
                .select("*", { count: "exact", head: true })
                .eq("is_blocked", true);

        if (blockedError) throw blockedError;

        if ($("blockedProfiles")) {
            $("blockedProfiles").textContent = blockedCount ?? 0;
        }

        console.log("Dashboard Profile Counts Updated");

    } catch (error) {

        console.error("Dashboard Count Error:", error);

    }
}

window.loadAdminDashboard = loadAdminDashboard;

// COMMON ADMIN CONTENT RESET

function clearAdminContent() {
    
    const pendingBox = $("adminPendingProfiles");
    const contentBox = $("adminContent");
    
    if (pendingBox) {
        pendingBox.innerHTML = "";
    }
    
    if (contentBox) {
        contentBox.innerHTML = "";
    }
}

window.clearAdminContent = clearAdminContent;

async function memberLogin() {

    const phone = $("memberLoginPhone")?.value.trim();
    const password = $("memberLoginPassword")?.value;

    const button = $("memberLoginButton");

    if (!/^[0-9]{10}$/.test(phone)) {
        setMessage("memberLoginMessage", "சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடுங்கள்.");
        return;
    }

    if (!password) {
        setMessage("memberLoginMessage", "Password உள்ளிடுங்கள்.");
        return;
    }

    if (button) {
        button.disabled = true;
        button.textContent = "Login செய்கிறது...";
    }

    setMessage("memberLoginMessage", "சரிபார்க்கப்படுகிறது...");

    try {

        const projectRef = SUPABASE_URL
            .replace("https://", "")
            .split(".")[0];

        const internalEmail =
            `${phone}@members.${projectRef}.supabase.co`;

        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: internalEmail,
                password: password
            });

        if (error) throw error;

        setMessage(
            "memberLoginMessage",
            "Login வெற்றிகரமாக முடிந்தது."
        );

        console.log("Member Login Success:", data.user.id);
        
        
        setVisible($("mainApp"), true);
        showOnlySection("profileSection");

        await loadMyProfile();

    } catch (error) {

        console.error("Member Login Error:", error);

        setMessage(
            "memberLoginMessage",
            error.message || "Login தோல்வியடைந்தது."
        );

    } finally {

        if (button) {
            button.disabled = false;
            button.textContent = "Member Login";
        }
    }
}

window.memberLogin = memberLogin;



async function submitProfileEditRequest() {

    try {

        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;
        if (!user) throw new Error("முதலில் Login செய்யுங்கள்.");

        const { data: profile, error: profileError } =
            await supabaseClient
                .from("profiles")
                .select("id")
                .eq("user_id", user.id)
                .maybeSingle();

        if (profileError) throw profileError;
        if (!profile) throw new Error("Profile கிடைக்கவில்லை.");

        const { data: existingEdit, error: checkError } =
            await supabaseClient
                .from("profile_edits")
                .select("id")
                .eq("profile_id", profile.id)
                .eq("status", "pending")
                .limit(1);

        if (checkError) throw checkError;

        if (existingEdit?.length > 0) {
            throw new Error(
                "ஏற்கனவே ஒரு Edit Request Approval-க்காக காத்திருக்கிறது."
            );
        }

        const form = collectProfileData();

        const changes = {
            name: form.name,
            age: form.age,
            gender: form.gender,
            complexion: form.complexion,
            height: form.height,
            weight: form.weight,
            state: form.state,
            district: form.district,
            taluk: form.taluk,
            mother_tongue: form.motherTongue,
            education: form.education,
            occupation: form.occupation,
            monthly_income: String(form.monthlyIncome || ""),
            mother_name: form.motherName,
            father_name: form.fatherName
        };

        const { error: insertError } =
            await supabaseClient
                .from("profile_edits")
                .insert({
                    profile_id: profile.id,
                    user_id: user.id,
                    changes: changes,
                    status: "pending"
                });

        if (insertError) throw insertError;

        alert(
            "உங்கள் Profile மாற்றங்கள் Admin Approval-க்கு அனுப்பப்பட்டுள்ளன."
        );

        setVisible($("newRegistrationForm"), false);
        setVisible($("profileSection"), true);

        await loadMyProfile();

    } catch (error) {

        console.error("Profile Edit Error:", error);

        alert(
            error.message || "Profile மாற்றங்களை அனுப்ப முடியவில்லை."
        );
    }
}

window.submitProfileEditRequest = submitProfileEditRequest;


function setMemberEditLocation(profile) {

    const stateSelect = $("state");
    const districtSelect = $("district");
    const talukSelect = $("taluk");

    if (!stateSelect || !districtSelect || !talukSelect) {
        return;
    }

    if (profile.state) {
        stateSelect.value = profile.state;
    }

    loadDistricts();

    if (profile.district) {
        districtSelect.value = profile.district;
    }

    loadTaluks();

    if (profile.taluk) {
        talukSelect.value = profile.taluk;
    }
}

window.setMemberEditLocation = setMemberEditLocation;


function fillMemberEditForm(profile) {

    const fields = {
        name: profile.name,
        age: profile.age,
        complexion: profile.complexion,
        height: profile.height,
        weight: profile.weight,
        motherTongue: profile.mother_tongue,
        education: profile.education,
        occupation: profile.occupation,
        monthlyIncome: profile.monthly_income,
        motherName: profile.mother_name,
        fatherName: profile.father_name
    };

    Object.entries(fields).forEach(([id, value]) => {
        const element = $(id);

        if (element && value !== undefined && value !== null) {
            element.value = value;
        }
    });

    document.querySelectorAll('input[name="gender"]')
        .forEach(radio => {
            radio.checked = radio.value === profile.gender;
        });

    setMemberEditLocation(profile);
}

window.fillMemberEditForm = fillMemberEditForm;

async function showMemberProfileEdit() {

    try {

        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;
        if (!user) throw new Error("முதலில் Login செய்யுங்கள்.");

        const { data: profile, error } =
            await supabaseClient
                .from("profiles")
                .select("*")
                .eq("user_id", user.id)
                .maybeSingle();

        if (error) throw error;
        if (!profile) throw new Error("Profile கிடைக்கவில்லை.");

        fillMemberEditForm(profile);

        setVisible($("mainApp"), true);
        showOnlySection("registerSection");
        setVisible($("newRegistrationForm"), true);

        // Registration-only fields hide
        [
            "otpSection",
            "memberPassword",
            "confirmPassword",
            "audioPreview",
            "agreeRules",
            "muslimDeclaration"
        ].forEach(id => {
            const element = $(id);
            if (element) {
                const wrapper = element.closest(".form-group, .check-row, .agreement-area, .audio-card");
                if (wrapper) wrapper.style.display = "none";
            }
        });

        // Phone verification hide
        const phoneGroup = $("phone")?.closest(".form-group");
        if (phoneGroup) phoneGroup.style.display = "none";

        // Edit mode button
        const button = $("registerButton");

        if (button) {
            button.textContent = "மாற்றங்களைச் சமர்ப்பிக்கவும்";
            button.onclick = submitProfileEditRequest;
        }

        const title = $("registerTitle");
        if (title) title.textContent = "Profile Edit";

    } catch (error) {

        console.error("Profile Edit Open Error:", error);
        alert(error.message || "Profile Edit திறக்க முடியவில்லை.");

    }
}

window.showMemberProfileEdit = showMemberProfileEdit;


async function loadPendingProfileEdits() {

clearAdminContent();
    const container = $("adminContent");

    if (!container) return;

    container.textContent = "Pending Edit Requests ஏற்றப்படுகிறது...";

    try {

        const { data, error } = await supabaseClient
            .from("profile_edits")
            .select("*")
            .eq("status", "pending")
            .order("created_at", { ascending: true });

        if (error) throw error;

        container.replaceChildren();

        if (!data || data.length === 0) {
            container.textContent = "Pending Edit Requests எதுவும் இல்லை.";
            return;
        }

        data.forEach(edit => {

            const card = document.createElement("div");
            card.className = "form-card";

            const title = document.createElement("h3");
            title.textContent = "Profile Edit Request";

            const status = document.createElement("p");
            status.textContent = "Status: " + edit.status;

            const details = document.createElement("pre");
            details.textContent = JSON.stringify(edit.changes, null, 2);

            const approve = document.createElement("button");
            approve.type = "button";
            approve.textContent = "✅ Approve";
            approve.onclick = () => approveProfileEdit(edit.id);

            const reject = document.createElement("button");
            reject.type = "button";
            reject.textContent = "❌ Reject";
            reject.onclick = () => rejectProfileEdit(edit.id);

            card.append(title, status, details, approve, reject);
            container.appendChild(card);
        });

    } catch (error) {

        console.error("Pending Edit Load Error:", error);
        container.textContent = "Error: " + error.message;
    }
}

window.loadPendingProfileEdits = loadPendingProfileEdits;


// ADMIN REJECTED PROFILE EDIT HISTORY

async function loadRejectedProfileEdits() {

    clearAdminContent();

    const container = $("adminContent");

    if (!container) return;

    container.textContent = "Rejected History ஏற்றப்படுகிறது...";

    try {

        const { data, error } = await supabaseClient
            .from("profile_edits")
            .select("*")
            .eq("status", "rejected")
            .order("updated_at", { ascending: false });
            

        if (error) throw error;
        
const userIds = [
    ...new Set(
        (data || []).map(edit => edit.user_id).filter(Boolean)
    )
];

let profiles = [];

if (userIds.length > 0) {
    const { data: profileData, error: profileError } =
        await supabaseClient
            .from("profiles")
            .select("user_id, profile_id, name")
            .in("user_id", userIds);

    if (profileError) throw profileError;

    profiles = profileData || [];
}

const profileMap = new Map(
    profiles.map(profile => [profile.user_id, profile])
);


        container.replaceChildren();

        const heading = document.createElement("h2");
        heading.textContent = "❌ Rejected Profile Edit History";
        container.appendChild(heading);

        if (!data || data.length === 0) {
            const empty = document.createElement("p");
            empty.textContent = "Rejected Requests எதுவும் இல்லை.";
            container.appendChild(empty);
            return;
        }

        data.forEach(edit => {
   
   const profile = profileMap.get(edit.user_id);
   
            const card = document.createElement("div");
            card.className = "form-card";

            const title = document.createElement("h3");
            title.textContent = "Rejected Profile Edit";

            const status = document.createElement("p");
            status.textContent = "Status: Rejected";

            const memberName = document.createElement("p");
memberName.textContent =
    "Member Name: " + (profile?.name || "Name கிடைக்கவில்லை");

const profileId = document.createElement("p");
profileId.textContent =
    "Profile ID: " + (profile?.profile_id || "கிடைக்கவில்லை");

const member = document.createElement("p");
member.textContent = "Member ID: " + edit.user_id;

            const reason = document.createElement("p");
            reason.textContent =
                "Admin Reject Reason: " +
                (edit.rejection_reason || "காரணம் இல்லை");

            const date = document.createElement("p");
            date.textContent =
                "Rejected Date: " +
                (edit.updated_at
                    ? new Date(edit.updated_at).toLocaleString()
                    : "N/A");

            const details = document.createElement("pre");
            details.textContent =
                JSON.stringify(edit.changes, null, 2);

            card.append(
    title,
    status,
    memberName,
    profileId,
    member,
    reason,
    date,
    details
);

            container.appendChild(card);
        });

    } catch (error) {

        console.error("Rejected History Error:", error);
        container.textContent = "Error: " + error.message;
    }
}

window.loadRejectedProfileEdits = loadRejectedProfileEdits;

async function approveProfileEdit(editId) {

    if (!confirm("இந்த Profile மாற்றங்களை Approve செய்யலாமா?")) return;

    try {

        const { error } = await supabaseClient.rpc(
            "approve_profile_edit",
            { p_edit_id: editId }
        );

        if (error) throw error;

        alert("Profile Edit Approved Successfully.");

        await loadPendingProfileEdits();
        await loadAdminDashboard();

    } catch (error) {

        console.error("Approve Edit Error:", error);
        alert(error.message);
    }
}


window.approveProfileEdit = approveProfileEdit;

async function rejectProfileEdit(editId) {
    
    const reason = prompt(
        "Reject செய்வதற்கான காரணத்தை எழுதுங்கள்:"
    );
    
    if (reason === null) return;
    
    if (!reason.trim()) {
        alert("Reject Reason கட்டாயம்.");
        return;
    }
    
    try {
        
        const { error } = await supabaseClient
            .from("profile_edits")
            .update({
                status: "rejected",
                rejection_reason: reason.trim(),
                updated_at: new Date().toISOString()
            })
            .eq("id", editId)
            .eq("status", "pending");
        
        if (error) throw error;
        
        alert("Reject Reason சேமிக்கப்பட்டது.");
        
        await loadPendingProfileEdits();
        
    } catch (error) {
        
        console.error("Reject Edit Error:", error);
        alert(error.message);
    }
}

window.rejectProfileEdit = rejectProfileEdit;

async function loadAdminFeedback() {
clearAdminContent();
    const container = $("adminContent");
    if (!container) return;
    
    const pendingBox = $("adminPendingProfiles");

if (pendingBox) {
    pendingBox.innerHTML = "";
}

    container.textContent = "Feedback ஏற்றப்படுகிறது...";

    try {

        // 1. Feedback தகவல்களை எடுக்கவும்
        const { data, error } = await supabaseClient
            .from("feedback")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        container.replaceChildren();

        if (!data || data.length === 0) {
            container.textContent = "Feedback எதுவும் இல்லை.";
            return;
        }

        // 2. Feedback அனுப்பிய User IDs
        const userIds = [
            ...new Set(
                data.map(item => item.user_id).filter(Boolean)
            )
        ];

        // 3. Profiles அட்டவணையிலிருந்து பெயர், Profile ID
        let profiles = [];

        if (userIds.length > 0) {

            const { data: profileData, error: profileError } =
                await supabaseClient
                    .from("profiles")
                    .select("user_id, profile_id, name")
                    .in("user_id", userIds);

            if (profileError) throw profileError;

            profiles = profileData || [];
        }

        // 4. User ID அடிப்படையில் Profile தேடுதல்
        const profileMap = new Map(
            profiles.map(profile => [
                profile.user_id,
                profile
            ])
        );

        // 5. Feedback Cards
        data.forEach(item => {

            const profile = profileMap.get(item.user_id);

            const card = document.createElement("div");
            card.className = "form-card rejected-history-card";

            const title = document.createElement("h3");
            title.textContent = "💬 கருத்து / புகார்";

            const name = document.createElement("p");
            name.textContent =
                "பெயர்: " + (profile?.name || "Profile கிடைக்கவில்லை");

            const profileId = document.createElement("p");
            profileId.textContent =
                "Profile ID: " + (profile?.profile_id || "கிடைக்கவில்லை");

            const userId = document.createElement("p");
            userId.textContent =
                "User ID: " + (item.user_id || "கிடைக்கவில்லை");

            const message = document.createElement("p");
            message.textContent =
                "கருத்து: " + (item.message || "");

            const status = document.createElement("p");
            status.textContent =
                "Status: " + (item.status || "pending");

            const reply = document.createElement("textarea");
            reply.placeholder = "Admin பதிலை எழுதுங்கள்...";
            reply.value = item.admin_reply || "";

            const send = document.createElement("button");
            send.type = "button";
            send.textContent = "பதிலை அனுப்பு";

            send.onclick = async () => {

                const replyText = reply.value.trim();

                if (!replyText) {
                    alert("பதிலை எழுதுங்கள்.");
                    return;
                }

                const { error: updateError } =
                    await supabaseClient
                        .from("feedback")
                        .update({
                            admin_reply: replyText,
                            status: "resolved",
                            resolved_at: new Date().toISOString()
                        })
                        .eq("id", item.id);

                if (updateError) {
                    alert(updateError.message);
                    return;
                }

                alert("Admin பதில் சேமிக்கப்பட்டது.");

                await loadAdminFeedback();
            };

            card.append(
                title,
                name,
                profileId,
                userId,
                message,
                status,
                reply,
                send
            );

            container.appendChild(card);
        });

    } catch (error) {

        console.error("Admin Feedback Error:", error);

        container.textContent =
            "Error: " + error.message;
    }
}

window.loadAdminFeedback = loadAdminFeedback;
function goToLanguage() {
    
    setVisible($("userTypeScreen"), false);
    setVisible($("mainApp"), false);
    setVisible($("languageScreen"), true);
    
}

window.goToLanguage = goToLanguage;
