
// ==========================================
// TRIPORA - MY BOOKINGS
// 8 LANGUAGE SUPPORT
// CANCELLATION SLABS + CUSTOM DIALOG
// ==========================================

const bookingList = document.getElementById("bookingList");
const emptyBookings = document.getElementById("emptyBookings");
const noFilterResults = document.getElementById("noFilterResults");
const bookingFilter = document.getElementById("bookingFilter");

// ==========================================
// TRANSLATIONS
// ==========================================

const bookingTranslations = {

    en: {
        passenger: "Passenger",
        travelService: "Travel Service",
        bookingId: "Booking ID",
        from: "FROM",
        to: "TO",
        travelDate: "Travel Date",
        departure: "Departure",
        arrival: "Arrival",
        duration: "Duration",
        passengers: "Passengers",
        seats: "Seats",
        passengerNames: "Passenger Names",
        payment: "Payment",
        totalAmount: "Total Amount",
        cancelBooking: "Cancel Booking",
        cancellation: "Cancellation",
        refund: "Demo refund amount",
        cancelledByUser: "Cancelled by user",
        confirmed: "Confirmed",
        pending: "Pending",
        cancelled: "Cancelled",
        notFound: "Booking not found.",
        alreadyCancelled: "This booking is already cancelled.",
        invalidDate: "Journey date or departure time is invalid. Cancellation is unavailable.",
        journeyPassed: "This journey has already started or passed. Cancellation is unavailable.",
        confirmCancel: "Cancel Your Booking?",
        deduction: "Cancellation Deduction",
        estimatedRefund: "Estimated Demo Refund",
        simulation: "This is only a project simulation. No real refund will be processed.",
        success: "Booking cancelled successfully!",
        noRealRefund: "No real refund has been processed.",
        keepBooking: "Keep Booking",
        confirmCancellation: "Confirm Cancellation",
        applicableSlab: "Applicable Slab",
        more48: "More than 48 hours",
        between48and12: "48 hours – 12 hours",
        between12and4: "12 hours – 4 hours",
        under4: "Under 4 hours",
        noRefund: "No refund",
        slabDetails: "Review the cancellation slabs and estimated refund before confirming your cancellation.",
        demoNotice: "Demo Notice",
        cancelledSlab: "Cancellation Slab",
        deductionSaved: "Deduction",
        refundSaved: "Estimated Refund"
    },

    ta: {
        passenger: "பயணி",
        travelService: "பயண சேவை",
        bookingId: "முன்பதிவு எண்",
        from: "இருந்து",
        to: "செல்லும் இடம்",
        travelDate: "பயண தேதி",
        departure: "புறப்படும் நேரம்",
        arrival: "வருகை நேரம்",
        duration: "பயண நேரம்",
        passengers: "பயணிகள்",
        seats: "இருக்கைகள்",
        passengerNames: "பயணிகள் பெயர்கள்",
        payment: "கட்டணம்",
        totalAmount: "மொத்த தொகை",
        cancelBooking: "முன்பதிவை ரத்து செய்",
        cancellation: "ரத்து விவரம்",
        refund: "திரும்பப் பெறும் தொகை (Demo)",
        cancelledByUser: "பயனரால் ரத்து செய்யப்பட்டது",
        confirmed: "உறுதிப்படுத்தப்பட்டது",
        pending: "நிலுவையில் உள்ளது",
        cancelled: "ரத்து செய்யப்பட்டது",
        notFound: "முன்பதிவு கிடைக்கவில்லை.",
        alreadyCancelled: "இந்த முன்பதிவு ஏற்கனவே ரத்து செய்யப்பட்டுள்ளது.",
        invalidDate: "பயண தேதி அல்லது புறப்படும் நேரம் தவறானது.",
        journeyPassed: "இந்த பயணம் ஏற்கனவே தொடங்கிவிட்டது அல்லது முடிந்துவிட்டது.",
        confirmCancel: "உங்கள் முன்பதிவை ரத்து செய்யவா?",
        deduction: "ரத்து செய்வதற்கான பிடித்தம்",
        estimatedRefund: "திரும்பக் கிடைக்கும் தொகை (Demo)",
        simulation: "இது திட்டத்தின் மாதிரி செயல்பாடு மட்டுமே. உண்மையான பணம் திருப்பி வழங்கப்படாது.",
        success: "முன்பதிவு வெற்றிகரமாக ரத்து செய்யப்பட்டது!",
        noRealRefund: "உண்மையான பணம் திருப்பி வழங்கப்படவில்லை.",
        keepBooking: "முன்பதிவை வைத்திருக்கவும்",
        confirmCancellation: "ரத்து செய்வதை உறுதிப்படுத்து",
        applicableSlab: "பொருந்தும் ரத்து விதி",
        more48: "48 மணி நேரத்திற்கு மேல்",
        between48and12: "48 – 12 மணி நேரம்",
        between12and4: "12 – 4 மணி நேரம்",
        under4: "4 மணி நேரத்திற்குள்",
        noRefund: "பணம் திரும்பக் கிடையாது",
        slabDetails: "ரத்து செய்வதற்கு முன் பிடித்தம் மற்றும் திரும்பக் கிடைக்கும் தொகையைப் பார்க்கவும்.",
        demoNotice: "Demo குறிப்பு",
        cancelledSlab: "ரத்து விதி",
        deductionSaved: "பிடித்தம்",
        refundSaved: "திரும்பக் கிடைக்கும் தொகை"
    },

    hi: {
        passenger: "यात्री",
        travelService: "यात्रा सेवा",
        bookingId: "बुकिंग आईडी",
        from: "से",
        to: "तक",
        travelDate: "यात्रा की तारीख",
        departure: "प्रस्थान",
        arrival: "आगमन",
        duration: "अवधि",
        passengers: "यात्री",
        seats: "सीटें",
        passengerNames: "यात्रियों के नाम",
        payment: "भुगतान",
        totalAmount: "कुल राशि",
        cancelBooking: "बुकिंग रद्द करें",
        cancellation: "रद्द करने का विवरण",
        refund: "डेमो रिफंड राशि",
        cancelledByUser: "उपयोगकर्ता द्वारा रद्द",
        confirmed: "पुष्टि की गई",
        pending: "लंबित",
        cancelled: "रद्द की गई",
        notFound: "बुकिंग नहीं मिली।",
        alreadyCancelled: "यह बुकिंग पहले ही रद्द की जा चुकी है।",
        invalidDate: "यात्रा की तारीख या समय अमान्य है।",
        journeyPassed: "यह यात्रा शुरू हो चुकी है या समाप्त हो चुकी है।",
        confirmCancel: "क्या आप अपनी बुकिंग रद्द करना चाहते हैं?",
        deduction: "रद्द करने की कटौती",
        estimatedRefund: "अनुमानित डेमो रिफंड",
        simulation: "यह केवल एक प्रोजेक्ट सिमुलेशन है। कोई वास्तविक रिफंड नहीं होगा।",
        success: "बुकिंग सफलतापूर्वक रद्द की गई!",
        noRealRefund: "कोई वास्तविक रिफंड नहीं किया गया है।",
        keepBooking: "बुकिंग रखें",
        confirmCancellation: "रद्दीकरण की पुष्टि करें",
        applicableSlab: "लागू नियम",
        more48: "48 घंटे से अधिक",
        between48and12: "48 – 12 घंटे",
        between12and4: "12 – 4 घंटे",
        under4: "4 घंटे से कम",
        noRefund: "कोई रिफंड नहीं",
        slabDetails: "रद्द करने से पहले कटौती और रिफंड देखें।",
        demoNotice: "डेमो सूचना",
        cancelledSlab: "रद्दीकरण नियम",
        deductionSaved: "कटौती",
        refundSaved: "अनुमानित रिफंड"
    },

    te: {
        passenger: "ప్రయాణికుడు",
        travelService: "ప్రయాణ సేవ",
        bookingId: "బుకింగ్ ఐడి",
        from: "నుండి",
        to: "వరకు",
        travelDate: "ప్రయాణ తేదీ",
        departure: "బయలుదేరు సమయం",
        arrival: "చేరుకునే సమయం",
        duration: "వ్యవధి",
        passengers: "ప్రయాణికులు",
        seats: "సీట్లు",
        passengerNames: "ప్రయాణికుల పేర్లు",
        payment: "చెల్లింపు",
        totalAmount: "మొత్తం మొత్తం",
        cancelBooking: "బుకింగ్ రద్దు చేయండి",
        cancellation: "రద్దు వివరాలు",
        refund: "డెమో రీఫండ్ మొత్తం",
        cancelledByUser: "వినియోగదారుడు రద్దు చేశారు",
        confirmed: "నిర్ధారించబడింది",
        pending: "పెండింగ్‌లో ఉంది",
        cancelled: "రద్దు చేయబడింది",
        notFound: "బుకింగ్ కనుగొనబడలేదు.",
        alreadyCancelled: "ఈ బుకింగ్ ఇప్పటికే రద్దు చేయబడింది.",
        invalidDate: "ప్రయాణ తేదీ లేదా సమయం చెల్లదు.",
        journeyPassed: "ఈ ప్రయాణం ఇప్పటికే ప్రారంభమైంది లేదా ముగిసింది.",
        confirmCancel: "మీ బుకింగ్‌ను రద్దు చేయాలనుకుంటున్నారా?",
        deduction: "రద్దు తగ్గింపు",
        estimatedRefund: "అంచనా డెమో రీఫండ్",
        simulation: "ఇది ప్రాజెక్ట్ సిమ్యులేషన్ మాత్రమే. నిజమైన రీఫండ్ ఇవ్వబడదు.",
        success: "బుకింగ్ విజయవంతంగా రద్దు చేయబడింది!",
        noRealRefund: "నిజమైన రీఫండ్ ప్రాసెస్ చేయబడలేదు.",
        keepBooking: "బుకింగ్ కొనసాగించండి",
        confirmCancellation: "రద్దును నిర్ధారించండి",
        applicableSlab: "వర్తించే నియమం",
        more48: "48 గంటల కంటే ఎక్కువ",
        between48and12: "48 – 12 గంటలు",
        between12and4: "12 – 4 గంటలు",
        under4: "4 గంటల లోపు",
        noRefund: "రీఫండ్ లేదు",
        slabDetails: "రద్దు చేయడానికి ముందు తగ్గింపు మరియు రీఫండ్ చూడండి.",
        demoNotice: "డెమో సమాచారం",
        cancelledSlab: "రద్దు నియమం",
        deductionSaved: "తగ్గింపు",
        refundSaved: "అంచనా రీఫండ్"
    },

    ml: {
        passenger: "യാത്രക്കാരൻ",
        travelService: "യാത്രാ സേവനം",
        bookingId: "ബുക്കിംഗ് ഐഡി",
        from: "നിന്ന്",
        to: "വരെ",
        travelDate: "യാത്രാ തീയതി",
        departure: "പുറപ്പെടൽ",
        arrival: "എത്തിച്ചേരൽ",
        duration: "ദൈർഘ്യം",
        passengers: "യാത്രക്കാർ",
        seats: "സീറ്റുകൾ",
        passengerNames: "യാത്രക്കാരുടെ പേരുകൾ",
        payment: "പേയ്മെന്റ്",
        totalAmount: "ആകെ തുക",
        cancelBooking: "ബുക്കിംഗ് റദ്ദാക്കുക",
        cancellation: "റദ്ദാക്കൽ വിവരങ്ങൾ",
        refund: "ഡെമോ റീഫണ്ട് തുക",
        cancelledByUser: "ഉപയോക്താവ് റദ്ദാക്കി",
        confirmed: "സ്ഥിരീകരിച്ചു",
        pending: "തീർപ്പാക്കാത്തത്",
        cancelled: "റദ്ദാക്കി",
        notFound: "ബുക്കിംഗ് കണ്ടെത്തിയില്ല.",
        alreadyCancelled: "ഈ ബുക്കിംഗ് ഇതിനകം റദ്ദാക്കിയിട്ടുണ്ട്.",
        invalidDate: "യാത്രാ തീയതിയോ സമയമോ അസാധുവാണ്.",
        journeyPassed: "ഈ യാത്ര ആരംഭിച്ചു അല്ലെങ്കിൽ കഴിഞ്ഞു.",
        confirmCancel: "ബുക്കിംഗ് റദ്ദാക്കണോ?",
        deduction: "റദ്ദാക്കൽ തുക",
        estimatedRefund: "കണക്കാക്കിയ ഡെമോ റീഫണ്ട്",
        simulation: "ഇത് ഒരു പ്രോജക്റ്റ് സിമുലേഷൻ മാത്രമാണ്. യഥാർത്ഥ റീഫണ്ട് ലഭിക്കില്ല.",
        success: "ബുക്കിംഗ് വിജയകരമായി റദ്ദാക്കി!",
        noRealRefund: "യഥാർത്ഥ റീഫണ്ട് നൽകിയിട്ടില്ല.",
        keepBooking: "ബുക്കിംഗ് നിലനിർത്തുക",
        confirmCancellation: "റദ്ദാക്കൽ സ്ഥിരീകരിക്കുക",
        applicableSlab: "ബാധകമായ നിയമം",
        more48: "48 മണിക്കൂറിൽ കൂടുതൽ",
        between48and12: "48 – 12 മണിക്കൂർ",
        between12and4: "12 – 4 മണിക്കൂർ",
        under4: "4 മണിക്കൂറിൽ താഴെ",
        noRefund: "റീഫണ്ട് ഇല്ല",
        slabDetails: "റദ്ദാക്കുന്നതിന് മുമ്പ് തുകയും റീഫണ്ടും പരിശോധിക്കുക.",
        demoNotice: "ഡെമോ അറിയിപ്പ്",
        cancelledSlab: "റദ്ദാക്കൽ നിയമം",
        deductionSaved: "കുറവ്",
        refundSaved: "കണക്കാക്കിയ റീഫണ്ട്"
    },

    kn: {
        passenger: "ಪ್ರಯಾಣಿಕ",
        travelService: "ಪ್ರಯಾಣ ಸೇವೆ",
        bookingId: "ಬುಕಿಂಗ್ ಐಡಿ",
        from: "ಇಂದ",
        to: "ಗೆ",
        travelDate: "ಪ್ರಯಾಣ ದಿನಾಂಕ",
        departure: "ನಿರ್ಗಮನ",
        arrival: "ಆಗಮನ",
        duration: "ಅವಧಿ",
        passengers: "ಪ್ರಯಾಣಿಕರು",
        seats: "ಆಸನಗಳು",
        passengerNames: "ಪ್ರಯಾಣಿಕರ ಹೆಸರುಗಳು",
        payment: "ಪಾವತಿ",
        totalAmount: "ಒಟ್ಟು ಮೊತ್ತ",
        cancelBooking: "ಬುಕಿಂಗ್ ರದ್ದುಮಾಡಿ",
        cancellation: "ರದ್ದತಿ ವಿವರಗಳು",
        refund: "ಡೆಮೊ ಮರುಪಾವತಿ ಮೊತ್ತ",
        cancelledByUser: "ಬಳಕೆದಾರರಿಂದ ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ",
        confirmed: "ದೃಢೀಕರಿಸಲಾಗಿದೆ",
        pending: "ಬಾಕಿ ಇದೆ",
        cancelled: "ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ",
        notFound: "ಬುಕಿಂಗ್ ಕಂಡುಬಂದಿಲ್ಲ.",
        alreadyCancelled: "ಈ ಬುಕಿಂಗ್ ಈಗಾಗಲೇ ರದ್ದುಗೊಂಡಿದೆ.",
        invalidDate: "ಪ್ರಯಾಣದ ದಿನಾಂಕ ಅಥವಾ ಸಮಯ ಅಮಾನ್ಯವಾಗಿದೆ.",
        journeyPassed: "ಈ ಪ್ರಯಾಣ ಈಗಾಗಲೇ ಪ್ರಾರಂಭವಾಗಿದೆ ಅಥವಾ ಮುಗಿದಿದೆ.",
        confirmCancel: "ಬುಕಿಂಗ್ ರದ್ದು ಮಾಡಲು ಬಯಸುವಿರಾ?",
        deduction: "ರದ್ದತಿ ಕಡಿತ",
        estimatedRefund: "ಅಂದಾಜು ಡೆಮೊ ಮರುಪಾವತಿ",
        simulation: "ಇದು ಪ್ರಾಜೆಕ್ಟ್ ಸಿಮ್ಯುಲೇಶನ್ ಮಾತ್ರ. ನಿಜವಾದ ಮರುಪಾವತಿ ಆಗುವುದಿಲ್ಲ.",
        success: "ಬುಕಿಂಗ್ ಯಶಸ್ವಿಯಾಗಿ ರದ್ದುಗೊಂಡಿದೆ!",
        noRealRefund: "ನಿಜವಾದ ಮರುಪಾವತಿ ಮಾಡಲಾಗಿಲ್ಲ.",
        keepBooking: "ಬುಕಿಂಗ್ ಉಳಿಸಿ",
        confirmCancellation: "ರದ್ದತಿಯನ್ನು ದೃಢೀಕರಿಸಿ",
        applicableSlab: "ಅನ್ವಯಿಸುವ ನಿಯಮ",
        more48: "48 ಗಂಟೆಗಳಿಗಿಂತ ಹೆಚ್ಚು",
        between48and12: "48 – 12 ಗಂಟೆಗಳು",
        between12and4: "12 – 4 ಗಂಟೆಗಳು",
        under4: "4 ಗಂಟೆಗಳಿಗಿಂತ ಕಡಿಮೆ",
        noRefund: "ಮರುಪಾವತಿ ಇಲ್ಲ",
        slabDetails: "ರದ್ದು ಮಾಡುವ ಮೊದಲು ಕಡಿತ ಮತ್ತು ಮರುಪಾವತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
        demoNotice: "ಡೆಮೊ ಸೂಚನೆ",
        cancelledSlab: "ರದ್ದತಿ ನಿಯಮ",
        deductionSaved: "ಕಡಿತ",
        refundSaved: "ಅಂದಾಜು ಮರುಪಾವತಿ"
    },

    bn: {
        passenger: "যাত্রী",
        travelService: "ভ্রমণ পরিষেবা",
        bookingId: "বুকিং আইডি",
        from: "থেকে",
        to: "পর্যন্ত",
        travelDate: "ভ্রমণের তারিখ",
        departure: "প্রস্থান",
        arrival: "আগমন",
        duration: "সময়কাল",
        passengers: "যাত্রী",
        seats: "আসন",
        passengerNames: "যাত্রীদের নাম",
        payment: "পেমেন্ট",
        totalAmount: "মোট পরিমাণ",
        cancelBooking: "বুকিং বাতিল করুন",
        cancellation: "বাতিলের বিবরণ",
        refund: "ডেমো রিফান্ডের পরিমাণ",
        cancelledByUser: "ব্যবহারকারী বাতিল করেছেন",
        confirmed: "নিশ্চিত",
        pending: "অপেক্ষমাণ",
        cancelled: "বাতিল",
        notFound: "বুকিং পাওয়া যায়নি।",
        alreadyCancelled: "এই বুকিং ইতিমধ্যেই বাতিল করা হয়েছে।",
        invalidDate: "ভ্রমণের তারিখ বা সময় সঠিক নয়।",
        journeyPassed: "এই যাত্রা শুরু হয়েছে বা শেষ হয়েছে।",
        confirmCancel: "আপনি কি বুকিং বাতিল করতে চান?",
        deduction: "বাতিলের জন্য কাটা টাকা",
        estimatedRefund: "আনুমানিক ডেমো রিফান্ড",
        simulation: "এটি শুধুমাত্র একটি প্রজেক্ট সিমুলেশন। কোনো প্রকৃত রিফান্ড দেওয়া হবে না।",
        success: "বুকিং সফলভাবে বাতিল হয়েছে!",
        noRealRefund: "কোনো প্রকৃত রিফান্ড করা হয়নি।",
        keepBooking: "বুকিং রাখুন",
        confirmCancellation: "বাতিল নিশ্চিত করুন",
        applicableSlab: "প্রযোজ্য নিয়ম",
        more48: "48 ঘণ্টার বেশি",
        between48and12: "48 – 12 ঘণ্টা",
        between12and4: "12 – 4 ঘণ্টা",
        under4: "4 ঘণ্টার কম",
        noRefund: "কোনো রিফান্ড নেই",
        slabDetails: "বাতিলের আগে কাটা টাকা এবং রিফান্ড দেখুন।",
        demoNotice: "ডেমো নোটিশ",
        cancelledSlab: "বাতিলের নিয়ম",
        deductionSaved: "কাটা টাকা",
        refundSaved: "আনুমানিক রিফান্ড"
    },

    mr: {
        passenger: "प्रवासी",
        travelService: "प्रवास सेवा",
        bookingId: "बुकिंग आयडी",
        from: "पासून",
        to: "पर्यंत",
        travelDate: "प्रवासाची तारीख",
        departure: "प्रस्थान",
        arrival: "आगमन",
        duration: "कालावधी",
        passengers: "प्रवासी",
        seats: "जागा",
        passengerNames: "प्रवाशांची नावे",
        payment: "पेमेंट",
        totalAmount: "एकूण रक्कम",
        cancelBooking: "बुकिंग रद्द करा",
        cancellation: "रद्द करण्याचा तपशील",
        refund: "डेमो परतावा रक्कम",
        cancelledByUser: "वापरकर्त्याने रद्द केले",
        confirmed: "पुष्टी झालेले",
        pending: "प्रलंबित",
        cancelled: "रद्द केलेले",
        notFound: "बुकिंग सापडले नाही.",
        alreadyCancelled: "हे बुकिंग आधीच रद्द केले आहे.",
        invalidDate: "प्रवासाची तारीख किंवा वेळ अवैध आहे.",
        journeyPassed: "हा प्रवास सुरू झाला आहे किंवा संपला आहे.",
        confirmCancel: "तुम्हाला बुकिंग रद्द करायचे आहे का?",
        deduction: "रद्द करण्याची कपात",
        estimatedRefund: "अंदाजे डेमो परतावा",
        simulation: "हे फक्त प्रोजेक्ट सिम्युलेशन आहे. कोणताही वास्तविक परतावा दिला जाणार नाही.",
        success: "बुकिंग यशस्वीरित्या रद्द केले!",
        noRealRefund: "कोणताही वास्तविक परतावा दिलेला नाही.",
        keepBooking: "बुकिंग ठेवा",
        confirmCancellation: "रद्दीकरण निश्चित करा",
        applicableSlab: "लागू नियम",
        more48: "48 तासांपेक्षा जास्त",
        between48and12: "48 – 12 तास",
        between12and4: "12 – 4 तास",
        under4: "4 तासांपेक्षा कमी",
        noRefund: "परतावा नाही",
        slabDetails: "रद्द करण्यापूर्वी कपात आणि परतावा तपासा.",
        demoNotice: "डेमो सूचना",
        cancelledSlab: "रद्द करण्याचा नियम",
        deductionSaved: "कपात",
        refundSaved: "अंदाजे परतावा"
    }

};

// ==========================================
// GET CURRENT LANGUAGE
// ==========================================

function getBookingLanguage() {

    const language =
        localStorage.getItem("triporaLanguage") || "en";

    return bookingTranslations[language]
        ? language
        : "en";

}

function bt(key) {

    const language = getBookingLanguage();

    return bookingTranslations[language][key] ||
        bookingTranslations.en[key] ||
        key;

}

// ==========================================
// GET BOOKINGS
// ==========================================

function getBookings() {

    try {

        const bookings = JSON.parse(
            localStorage.getItem("trip:bookings")
        );

        return Array.isArray(bookings) ? bookings : [];

    } catch (error) {

        console.error("Booking data error:", error);

        return [];

    }

}

// ==========================================
// SAVE BOOKINGS
// ==========================================

function saveBookings(bookings) {

    localStorage.setItem(
        "trip:bookings",
        JSON.stringify(bookings)
    );

}

// ==========================================
// PRICE FORMAT
// ==========================================

function formatPrice(amount) {

    return "₹" + Number(amount || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}

// ==========================================
// SAFE HTML TEXT
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}

// ==========================================
// TRANSLATE STATUS
// ==========================================

function translateStatus(status) {

    const statusKeys = {
        CONFIRMED: "confirmed",
        PENDING: "pending",
        CANCELLED: "cancelled"
    };

    return bt(statusKeys[status] || "confirmed");

}

// ==========================================
// UPDATE BOOKING STATISTICS
// ==========================================

function updateStatistics(bookings) {

    const confirmed = bookings.filter(
        booking => booking.bookingStatus === "CONFIRMED"
    ).length;

    const pending = bookings.filter(
        booking => booking.bookingStatus === "PENDING"
    ).length;

    const cancelled = bookings.filter(
        booking => booking.bookingStatus === "CANCELLED"
    ).length;

    document.getElementById("totalBookings").textContent =
        bookings.length;

    document.getElementById("confirmedBookings").textContent =
        confirmed;

    document.getElementById("pendingBookings").textContent =
        pending;

    document.getElementById("cancelledBookings").textContent =
        cancelled;

}

// ==========================================
// DISPLAY BOOKINGS
// ==========================================

function displayBookings() {

    const bookings = getBookings();

    updateStatistics(bookings);

    bookingList.innerHTML = "";

    emptyBookings.style.display = "none";
    noFilterResults.style.display = "none";

    if (bookings.length === 0) {

        emptyBookings.style.display = "block";

        return;

    }

    const selectedFilter = bookingFilter.value;

    const filteredBookings = bookings.filter(booking => {

        if (selectedFilter === "all") {
            return true;
        }

        return booking.bookingStatus ===
            selectedFilter.toUpperCase();

    });

    if (filteredBookings.length === 0) {

        noFilterResults.style.display = "block";

        return;

    }

    filteredBookings.slice().reverse().forEach(booking => {

        bookingList.insertAdjacentHTML(
            "beforeend",
            createBookingCard(booking)
        );

    });

}

// ==========================================
// CREATE BOOKING CARD
// ==========================================

function createBookingCard(booking) {

    const service = booking.service || {};
    const search = booking.search || {};

    const seats = Array.isArray(booking.seats)
        ? booking.seats
        : [];

    const passengerDetails = Array.isArray(booking.passengerDetails)
        ? booking.passengerDetails
        : [];

    const status = booking.bookingStatus || "CONFIRMED";

    const travelType = (
        service.type || search.travelType || "travel"
    ).toUpperCase();

    const seatNames = seats.map(seat => {

        if (typeof seat === "object") {
            return seat.label || seat.number || "-";
        }

        return seat;

    });

    const passengerNames = passengerDetails.map(passenger => {

        return passenger.name || bt("passenger");

    });

    let statusClass = "confirmed";

    if (status === "PENDING") {
        statusClass = "pending";
    }

    if (status === "CANCELLED") {
        statusClass = "cancelled";
    }

    const cancelButton = status !== "CANCELLED"
        ? `
            <button
                class="cancel-booking-button"
                data-booking-id="${escapeHTML(booking.bookingId)}"
            >
                ${bt("cancelBooking")}
            </button>
        `
        : "";

    const cancellationInfo = booking.cancellation
        ? `
            <div class="cancellation-info">

                <p>
                    <strong>${bt("cancellation")}:</strong>
                    ${escapeHTML(
                        booking.cancellation.reason === "Cancelled by user"
                            ? bt("cancelledByUser")
                            : booking.cancellation.reason
                    )}
                </p>

                <p>
                    <strong>${bt("cancelledSlab")}:</strong>
                    ${escapeHTML(booking.cancellation.slab || "-")}
                </p>

                <p>
                    <strong>${bt("deductionSaved")}:</strong>
                    ${formatPrice(booking.cancellation.deductionAmount)}
                </p>

                <p>
                    <strong>${bt("refundSaved")}:</strong>
                    ${formatPrice(booking.cancellation.refundAmount)}
                </p>

            </div>
        `
        : "";

    return `

        <article class="booking-card">

            <div class="booking-card-top">

                <div>

                    <span class="booking-type">
                        ${escapeHTML(travelType)}
                    </span>

                    <h3>
                        ${escapeHTML(service.name || bt("travelService"))}
                    </h3>

                    <p class="booking-id">
                        ${bt("bookingId")}:
                        <strong>${escapeHTML(booking.bookingId || "-")}</strong>
                    </p>

                </div>

                <span class="booking-status ${statusClass}">
                    ${escapeHTML(translateStatus(status))}
                </span>

            </div>

            <div class="booking-route">

                <div>
                    <span>${bt("from")}</span>
                    <h2>${escapeHTML(search.from || "-")}</h2>
                </div>

                <div class="booking-route-arrow">
                    →
                </div>

                <div>
                    <span>${bt("to")}</span>
                    <h2>${escapeHTML(search.to || "-")}</h2>
                </div>

            </div>

            <div class="booking-details-grid">

                <div>
                    <span>${bt("travelDate")}</span>
                    <strong>${escapeHTML(search.date || "-")}</strong>
                </div>

                <div>
                    <span>${bt("departure")}</span>
                    <strong>${escapeHTML(service.departure || "-")}</strong>
                </div>

                <div>
                    <span>${bt("arrival")}</span>
                    <strong>${escapeHTML(service.arrival || "-")}</strong>
                </div>

                <div>
                    <span>${bt("duration")}</span>
                    <strong>${escapeHTML(service.duration || "-")}</strong>
                </div>

                <div>
                    <span>${bt("passengers")}</span>
                    <strong>${escapeHTML(
                        booking.passengers || passengerDetails.length
                    )}</strong>
                </div>

                <div>
                    <span>${bt("seats")}</span>
                    <strong>${escapeHTML(seatNames.join(", ") || "-")}</strong>
                </div>

                <div>
                    <span>${bt("passengerNames")}</span>
                    <strong>${escapeHTML(passengerNames.join(", ") || "-")}</strong>
                </div>

                <div>
                    <span>${bt("payment")}</span>
                    <strong>${escapeHTML(booking.payment?.method || "-")}</strong>
                </div>

            </div>

            <div class="booking-card-bottom">

                <div>
                    <span>${bt("totalAmount")}</span>
                    <h2>${formatPrice(booking.total)}</h2>
                </div>

                ${cancelButton}

            </div>

            ${cancellationInfo}

        </article>

    `;

}

// ==========================================
// CANCELLATION MODAL REFERENCES
// ==========================================

const cancellationModal =
    document.getElementById("cancellationModal");

const cancellationDialogContent =
    document.getElementById("cancellationDialogContent");

const closeCancellationDialog =
    document.getElementById("closeCancellationDialog");

const confirmCancellationButton =
    document.getElementById("confirmCancellation");

let pendingCancellation = null;

// ==========================================
// PARSE DEPARTURE DATE AND TIME
// Supports HH:mm, AM/PM
// ==========================================

function getBookingDepartureDate(booking) {

    const search = booking.search || {};
    const service = booking.service || {};

    const dateValue = String(search.date || "").trim();
    const timeValue = String(
        service.departure || "00:00"
    ).trim();

    const dateMatch = dateValue.match(
        /^(\d{4})-(\d{2})-(\d{2})$/
    );

    if (!dateMatch) return null;

    const year = Number(dateMatch[1]);
    const month = Number(dateMatch[2]);
    const day = Number(dateMatch[3]);

    const timeMatch = timeValue.match(
        /^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i
    );

    if (!timeMatch) return null;

    let hours = Number(timeMatch[1]);
    const minutes = Number(timeMatch[2]);

    const meridian = (timeMatch[3] || "").toUpperCase();

    if (minutes > 59) return null;

    if (meridian) {

        if (hours < 1 || hours > 12) return null;

        if (meridian === "PM" && hours !== 12) {
            hours += 12;
        }

        if (meridian === "AM" && hours === 12) {
            hours = 0;
        }

    } else if (hours > 23) {

        return null;

    }

    const departureDate = new Date(
        year,
        month - 1,
        day,
        hours,
        minutes,
        0,
        0
    );

    if (
        departureDate.getFullYear() !== year ||
        departureDate.getMonth() !== month - 1 ||
        departureDate.getDate() !== day
    ) {
        return null;
    }

    return departureDate;

}

// ==========================================
// CALCULATE CANCELLATION SLAB
// ==========================================

function calculateCancellation(booking) {

    const departureDate = getBookingDepartureDate(booking);

    if (!departureDate) {

        return {
            error: bt("invalidDate")
        };

    }

    const hoursRemaining =
        (departureDate.getTime() - Date.now()) /
        (1000 * 60 * 60);

    if (hoursRemaining <= 0) {

        return {
            error: bt("journeyPassed")
        };

    }

    let deductionRate;
    let slabKey;

    if (hoursRemaining > 48) {

        deductionRate = 0.10;
        slabKey = "more48";

    } else if (hoursRemaining > 12) {

        deductionRate = 0.25;
        slabKey = "between48and12";

    } else if (hoursRemaining >= 4) {

        deductionRate = 0.50;
        slabKey = "between12and4";

    } else {

        deductionRate = 1.00;
        slabKey = "under4";

    }

    const totalAmount = Math.max(
        0,
        Number(booking.total || 0)
    );

    const deduction = Number(
        (totalAmount * deductionRate).toFixed(2)
    );

    const refundAmount = Number(
        (totalAmount - deduction).toFixed(2)
    );

    return {
        hoursRemaining,
        deductionRate,
        deduction,
        refundAmount,
        totalAmount,
        slabTitle: bt(slabKey)
    };

}

// ==========================================
// OPEN CANCELLATION DIALOG
// ==========================================

function cancelBooking(bookingId) {

    if (
        !cancellationModal ||
        !cancellationDialogContent ||
        !closeCancellationDialog ||
        !confirmCancellationButton
    ) {

        alert(
            "Cancellation dialog is missing. Please add the modal HTML to bookings.html."
        );

        return;

    }

    const bookings = getBookings();

    const booking = bookings.find(
        item => String(item.bookingId) === String(bookingId)
    );

    if (!booking) {

        alert(bt("notFound"));
        return;

    }

    if (booking.bookingStatus === "CANCELLED") {

        alert(bt("alreadyCancelled"));
        return;

    }

    const calculation = calculateCancellation(booking);

    if (calculation.error) {

        alert(calculation.error);
        return;

    }

    pendingCancellation = {
        bookingId: bookingId
    };

    cancellationDialogContent.innerHTML = `

        <h2>${bt("confirmCancel")}</h2>

        <p class="dialog-description">
            ${bt("slabDetails")}
        </p>

        <div class="cancellation-slab
            ${calculation.deductionRate === 0.10 ? "active" : ""}">

            <span>${bt("more48")}</span>
            <strong>10% deduction</strong>

        </div>

        <div class="cancellation-slab
            ${calculation.deductionRate === 0.25 ? "active" : ""}">

            <span>${bt("between48and12")}</span>
            <strong>25% deduction</strong>

        </div>

        <div class="cancellation-slab
            ${calculation.deductionRate === 0.50 ? "active" : ""}">

            <span>${bt("between12and4")}</span>
            <strong>50% deduction</strong>

        </div>

        <div class="cancellation-slab
            ${calculation.deductionRate === 1.00 ? "active" : ""}">

            <span>${bt("under4")}</span>
            <strong>${bt("noRefund")}</strong>

        </div>

        <div class="cancellation-calculation">

            <div>
                <span>${bt("bookingId")}</span>
                <strong>${escapeHTML(booking.bookingId || "-")}</strong>
            </div>

            <div>
                <span>${bt("applicableSlab")}</span>
                <strong>${escapeHTML(calculation.slabTitle)}</strong>
            </div>

            <div>
                <span>${bt("totalAmount")}</span>
                <strong>${formatPrice(calculation.totalAmount)}</strong>
            </div>

            <div>
                <span>${bt("deduction")}</span>
                <strong>${formatPrice(calculation.deduction)}</strong>
            </div>

            <div>
                <span>${bt("estimatedRefund")}</span>
                <strong>${formatPrice(calculation.refundAmount)}</strong>
            </div>

        </div>

        <div class="cancellation-warning">

            <strong>${bt("demoNotice")}:</strong>
            ${bt("simulation")}
            ${bt("noRealRefund")}

        </div>

    `;

    closeCancellationDialog.textContent = bt("keepBooking");

    confirmCancellationButton.textContent =
        bt("confirmCancellation");

    cancellationModal.classList.add("show");

}

// ==========================================
// CLOSE CANCELLATION DIALOG
// ==========================================

function closeCancellationModal() {

    if (!cancellationModal) return;

    cancellationModal.classList.remove("show");

    pendingCancellation = null;

}

if (closeCancellationDialog) {

    closeCancellationDialog.addEventListener(
        "click",
        closeCancellationModal
    );

}

if (cancellationModal) {

    cancellationModal.addEventListener("click", function(event) {

        if (event.target === cancellationModal) {
            closeCancellationModal();
        }

    });

}

// ==========================================
// CONFIRM CANCELLATION
// ==========================================

if (confirmCancellationButton) {

    confirmCancellationButton.addEventListener("click", function() {

        if (!pendingCancellation) return;

        const bookings = getBookings();

        const booking = bookings.find(
            item =>
                String(item.bookingId) ===
                String(pendingCancellation.bookingId)
        );

        if (!booking) {

            closeCancellationModal();
            alert(bt("notFound"));
            return;

        }

        if (booking.bookingStatus === "CANCELLED") {

            closeCancellationModal();
            alert(bt("alreadyCancelled"));
            return;

        }

        // Recalculate at confirmation time.

        const calculation = calculateCancellation(booking);

        if (calculation.error) {

            closeCancellationModal();
            alert(calculation.error);
            return;

        }

        booking.bookingStatus = "CANCELLED";

        booking.cancellation = {

            reason: "Cancelled by user",

            cancelledAt: new Date().toISOString(),

            slab: calculation.slabTitle,

            deductionRate: calculation.deductionRate,

            deductionAmount: calculation.deduction,

            refundAmount: calculation.refundAmount,

            totalAmount: calculation.totalAmount

        };

        saveBookings(bookings);

        closeCancellationModal();

        alert(
            bt("success") + "\n\n" +
            bt("deduction") + ": " +
            formatPrice(calculation.deduction) + "\n" +
            bt("estimatedRefund") + ": " +
            formatPrice(calculation.refundAmount) + "\n\n" +
            bt("noRealRefund")
        );

        displayBookings();

    });

}

// ==========================================
// CANCEL BUTTON EVENT
// ==========================================

bookingList.addEventListener("click", function(event) {

    const button = event.target.closest(
        ".cancel-booking-button"
    );

    if (!button) return;

    cancelBooking(button.dataset.bookingId);

});

// ==========================================
// FILTER CHANGE
// ==========================================

bookingFilter.addEventListener("change", displayBookings);

// ==========================================
// PROFILE DETAILS
// ==========================================

const profileName = document.getElementById("profileName");

function updateProfileName() {

    if (profileName) {

        profileName.textContent =
            sessionStorage.getItem("triporaUserName") ||
            "Tripora User";

    }

}

updateProfileName();

// ==========================================
// LANGUAGE BUTTONS
// ==========================================

document.querySelectorAll(".language-btn").forEach(button => {

    button.addEventListener("click", function() {

        const selectedLanguage = this.dataset.lang;

        if (!bookingTranslations[selectedLanguage]) return;

        document.querySelectorAll(".language-btn")
            .forEach(btn => btn.classList.remove("selected"));

        this.classList.add("selected");

        localStorage.setItem(
            "triporaLanguage",
            selectedLanguage
        );

        if (typeof applyTriporaLanguage === "function") {

            applyTriporaLanguage(selectedLanguage);

        }

        displayBookings();

    });

});

// ==========================================
// UPDATE LANGUAGE WHEN CHANGED ELSEWHERE
// ==========================================

window.addEventListener("triporaLanguageChanged", function() {

    displayBookings();

    const currentLanguage = getBookingLanguage();

    document.querySelectorAll(".language-btn").forEach(button => {

        button.classList.toggle(
            "selected",
            button.dataset.lang === currentLanguage
        );

    });

});

// ==========================================
// INITIALIZE PAGE
// ==========================================

const savedLanguage = getBookingLanguage();

document.querySelectorAll(".language-btn").forEach(button => {

    button.classList.toggle(
        "selected",
        button.dataset.lang === savedLanguage
    );

});

displayBookings();

// ==========================================
// REFRESH BOOKINGS
// ==========================================

const refreshButton =
    document.querySelector(".refresh-bookings");

if (refreshButton) {

    refreshButton.addEventListener("click", function() {

        displayBookings();

        this.classList.add("refreshing");

        setTimeout(() => {

            this.classList.remove("refreshing");

        }, 600);

    });

}
