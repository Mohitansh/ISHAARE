// --- ISHARE APP: FULL SCRIPT & BILINGUAL DATA ---

const aslUniversalData = [
    { id: 'asl-a', category: 'alphabet', titleEn: 'Letter A', titleHi: 'वर्ण A', descEn: 'Make a fist with the thumb resting straight up against the side of the index finger.', hiDescEn: 'Muthi band karein aur anguthe ko index finger ke sath bilkul seedha khada rakhein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Ensure the student keeps the thumb straight and upright.', hiEducatorNote: 'Dhyan dein ki angutha seedha ho.' },
    { id: 'asl-b', category: 'alphabet', titleEn: 'Letter B', titleHi: 'वर्ण B', descEn: 'Hold hand upright, fingers together pointing straight up, thumb folded across the palm.', hiDescEn: 'Haath upar rakhein, ungliyan aapas mein mili hui upar ki taraf, angutha hatheli par.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Keep fingers firm and straight.', hiEducatorNote: 'Ungliyon ko seedha rakhein.' },
    { id: 'asl-c', category: 'alphabet', titleEn: 'Letter C', titleHi: 'वर्ण C', descEn: 'Curve your hand and fingers to form the shape of the letter C.', hiDescEn: 'Apne haath aur ungliyon ko C ka aakar dene ke liye modein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Curve should resemble a clear semicircle.', hiEducatorNote: 'Curve ekdam saaf semicircle jaisa ho.' },
    { id: 'asl-d', category: 'alphabet', titleEn: 'Letter D', titleHi: 'वर्ण D', descEn: 'Point index finger straight up, thumb and other fingers touch to form a circle.', hiDescEn: 'Index finger seedha upar, angutha aur baaki ungliyan circle banayein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Check for a clear circular gap.', hiEducatorNote: 'Gol gap ko check karein.' },
    { id: 'asl-e', category: 'alphabet', titleEn: 'Letter E', titleHi: 'वर्ण E', descEn: 'Curl all fingers down towards palm, thumb tucked horizontally.', hiDescEn: 'Sabhi ungliyan hatheli ki taraf modein, angutha neeche horizontally ho.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Fingertips rest gently on thumb tip.', hiEducatorNote: 'Sire anguthe par halke tikey hon.' },
    { id: 'asl-f', category: 'alphabet', titleEn: 'Letter F', titleHi: 'वर्ण F', descEn: 'Touch index tip to thumb tip, other three fingers extended.', hiDescEn: 'Index tip ko anguthe se chhuayein, teen ungliyan upar rahengi.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Looks like OK sign shape.', hiEducatorNote: 'OK sign jaisa dikhta hai.' },
    { id: 'asl-g', category: 'alphabet', titleEn: 'Letter G', titleHi: 'वर्ण G', descEn: 'Point index and thumb horizontally forward, parallel.', hiDescEn: 'Index aur anguthe ko samne horizontal rakhein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Hand is oriented sideways.', hiEducatorNote: 'Haath side ki taraf hota hai.' },
    { id: 'asl-h', category: 'alphabet', titleEn: 'Letter H', titleHi: 'वर्ण H', descEn: 'Extend index and middle fingers horizontally together.', hiDescEn: 'Index aur middle finger ko horizontal side ki taraf failayein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Keep fingers parallel and close.', hiEducatorNote: 'Ungliyon ko satakar rakhein.' },
    { id: 'asl-i', category: 'alphabet', titleEn: 'Letter I', titleHi: 'वर्ण I', descEn: 'Extend only little finger straight up, others in fist.', hiDescEn: 'Sirf pinky finger seedha upar, baaki muthi mein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Palm should face outward.', hiEducatorNote: 'Hatheli samne honi chahiye.' },
    { id: 'asl-j', category: 'alphabet', titleEn: 'Letter J', titleHi: 'वर्ण J', descEn: 'Start with letter I handshape and trace a J in air.', hiDescEn: 'I handshape se shuru karke hawa mein J banayein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Dynamic motion sign.', hiEducatorNote: 'Yeh ek motion sign hai.' },
    { id: 'asl-k', category: 'alphabet', titleEn: 'Letter K', titleHi: 'वर्ण K', descEn: 'Point index and middle fingers upward in V-shape with thumb between.', hiDescEn: 'Index aur middle finger V-shape mein, angutha beech mein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Requires finger independence.', hiEducatorNote: 'Finger independence chahiye.' },
    { id: 'asl-l', category: 'alphabet', titleEn: 'Letter L', titleHi: 'वर्ण L', descEn: 'Extend index finger up and thumb to side forming L.', hiDescEn: 'Index upar aur angutha side mein, L banayein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Easy visual shape.', hiEducatorNote: 'Aasan visual shape hai.' },
    { id: 'asl-m', category: 'alphabet', titleEn: 'Letter M', titleHi: 'वर्ण M', descEn: 'Fold fingers down over thumb tucked underneath.', hiDescEn: 'Teen ungliyan anguthe ke upar modein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Three fingers cover thumb.', hiEducatorNote: 'Teen ungliyan anguthe ko dhakti hain.' },
    { id: 'asl-n', category: 'alphabet', titleEn: 'Letter N', titleHi: 'वर्ण N', descEn: 'Fold first two fingers down over thumb.', hiDescEn: 'Pehli do ungliyan anguthe ke upar modein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Uses two fingers covering thumb.', hiEducatorNote: 'Do ungliyan anguthe ko dhakti hain.' },
    { id: 'asl-o', category: 'alphabet', titleEn: 'Letter O', titleHi: 'वर्ण O', descEn: 'Curve all fingers and thumb together to touch tips.', hiDescEn: 'Sabhi ungliyan aur angutha mila kar O banayein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Clear round opening in center.', hiEducatorNote: 'Beech mein gol opening ho.' },
    { id: 'asl-p', category: 'alphabet', titleEn: 'Letter P', titleHi: 'वर्ण P', descEn: 'Point index forward/down, middle sideways.', hiDescEn: 'Index samne/niche, middle side mein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Inverted letter K pointing down.', hiEducatorNote: 'K ka ulta roop hai.' },
    { id: 'asl-q', category: 'alphabet', titleEn: 'Letter Q', titleHi: 'वर्ण Q', descEn: 'Point index and thumb straight down.', hiDescEn: 'Index aur angutha bilkul niche ki taraf.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Like G pointing down.', hiEducatorNote: 'G jaisa jo niche point kare.' },
    { id: 'asl-r', category: 'alphabet', titleEn: 'Letter R', titleHi: 'वर्ण R', descEn: 'Cross index and middle fingers upward.', hiDescEn: 'Index aur middle finger cross karein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Fingers intertwined tightly.', hiEducatorNote: 'Ungliyan cross hoti hain.' },
    { id: 'asl-s', category: 'alphabet', titleEn: 'Letter S', titleHi: 'वर्ण S', descEn: 'Make tight fist with thumb across front.', hiDescEn: 'Muthi banayein angutha samne ho.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Thumb must be outside across fingers.', hiEducatorNote: 'Angutha bahar samne ho.' },
    { id: 'asl-t', category: 'alphabet', titleEn: 'Letter T', titleHi: 'वर्ण T', descEn: 'Make fist with thumb tucked between index and middle.', hiDescEn: 'Angutha index aur middle ke beech mein ho.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Thumb tip peeks out.', hiEducatorNote: 'Angutha thoda bahar dikhe.' },
    { id: 'asl-u', category: 'alphabet', titleEn: 'Letter U', titleHi: 'वर्ण U', descEn: 'Extend index and middle fingers straight up, pressed together.', hiDescEn: 'Index aur middle upar, aapas mein satakar.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Two fingers must touch completely.', hiEducatorNote: 'Dono ungliyan judi hon.' },
    { id: 'asl-v', category: 'alphabet', titleEn: 'Letter V', titleHi: 'वर्ण V', descEn: 'Extend index and middle fingers in separated V-shape.', hiDescEn: 'Index aur middle V-shape mein kholkar.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Clear V-spread.', hiEducatorNote: 'Saaf V-spread ho.' },
    { id: 'asl-w', category: 'alphabet', titleEn: 'Letter W', titleHi: 'वर्ण W', descEn: 'Extend index, middle, and ring fingers spread out.', hiDescEn: 'Teen ungliyan failakar upar.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Thumb and pinky touch.', hiEducatorNote: 'Angutha aur pinky touch hon.' },
    { id: 'asl-x', category: 'alphabet', titleEn: 'Letter X', titleHi: 'वर्ण X', descEn: 'Hook index finger inward like a bent hook.', hiDescEn: 'Index finger ko hook ki tarah modein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Pirate hook gesture.', hiEducatorNote: 'Pirate hook jaisa.' },
    { id: 'asl-y', category: 'alphabet', titleEn: 'Letter Y', titleHi: 'वर्ण Y', descEn: 'Extend thumb and pinky outward to sides.', hiDescEn: 'Angutha aur pinky side mein bahar.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Used for cool or phone sign.', hiEducatorNote: 'Phone sign jaisa.' },
    { id: 'asl-z', category: 'alphabet', titleEn: 'Letter Z', titleHi: 'वर्ण Z', descEn: 'Point index and trace zig-zag shape of Z.', hiDescEn: 'Hawa mein Z ka zig-zag banayein.', grade: 'Grade 1 - Early Literacy', hiGrade: 'कक्षा 1 - शुरुआती साक्षरता', educatorNote: 'Motion sign tracing path.', hiEducatorNote: 'Motion sign hai.' },
  // --- ASL COUNTING: 1 TO 10 (ENGLISH + HINDI) ---
    {
        id: 'asl-count-1',
        category: 'counting',
        titleEn: 'Number 1',
        titleHi: 'संख्या 1 (एक)',
        descEn: 'Hold hand up with the index finger pointing straight up and palm facing inward.',
        hiDescEn: 'तर्जनी (index finger) को सीधा ऊपर रखें और हथेली को अंदर की ओर रखें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Keep the remaining fingers folded neatly into the palm.',
        hiEducatorNote: 'बाकी उंगलियों को हथेली में साफ तरीके से मोड़कर रखें।'
    },
    {
        id: 'asl-count-2',
        category: 'counting',
        titleEn: 'Number 2',
        titleHi: 'संख्या 2 (दो)',
        descEn: 'Extend the index and middle fingers straight up with palm facing inward.',
        hiDescEn: 'तर्जनी और मध्यमा को सीधा ऊपर फैलाएं और हथेली अंदर की ओर रखें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Ensure the thumb stays folded over the ring and pinky fingers.',
        hiEducatorNote: 'ध्यान रखें कि अंगूठा अनामिका और छोटी उंगली पर मुड़ा रहे।'
    },
    {
        id: 'asl-count-3',
        category: 'counting',
        titleEn: 'Number 3',
        titleHi: 'संख्या 3 (तीन)',
        descEn: 'Extend the thumb, index, and middle fingers upward while folding the ring and pinky fingers.',
        hiDescEn: 'अंगूठे, तर्जनी और मध्यमा को ऊपर फैलाएं और अनामिका व छोटी उंगली को मोड़ दें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Contrast with ASL Letter W so students learn thumb inclusion for numbers.',
        hiEducatorNote: 'ASL के W अक्षर से अंतर दिखाएं ताकि बच्चे गिनती में अंगूठे का उपयोग समझें।'
    },
    {
        id: 'asl-count-4',
        category: 'counting',
        titleEn: 'Number 4',
        titleHi: 'संख्या 4 (चार)',
        descEn: 'Extend all four fingers straight up and slightly apart with the thumb folded across the palm.',
        hiDescEn: 'चारों उंगलियों को सीधा ऊपर थोड़ा फैलाकर रखें और अंगूठे को हथेली पर मोड़ें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Keep palm facing outward or slightly angled for clear counting.',
        hiEducatorNote: 'स्पष्ट गिनती के लिए हथेली बाहर या हल्के कोण पर रखें।'
    },
    {
        id: 'asl-count-5',
        category: 'counting',
        titleEn: 'Number 5',
        titleHi: 'संख्या 5 (पांच)',
        descEn: 'Spread all five digits—thumb and four fingers—open with palm facing outward.',
        hiDescEn: 'अंगूठे सहित सभी पांचों उंगलियों को खुला फैलाएं और हथेली बाहर रखें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Great anchor sign for base-10 classroom grouping activities.',
        hiEducatorNote: 'कक्षा में बेस-10 समूह बनाने की गतिविधियों के लिए अच्छा आधार संकेत है।'
    },
    {
        id: 'asl-count-6',
        category: 'counting',
        titleEn: 'Number 6',
        titleHi: 'संख्या 6 (छह)',
        descEn: 'Touch the tip of the pinky finger to the thumb tip while keeping index, middle, and ring fingers up.',
        hiDescEn: 'छोटी उंगली के सिरे को अंगूठे से मिलाएं और तर्जनी, मध्यमा व अनामिका को ऊपर रखें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'ASL numbers 6 to 9 pair the thumb with one finger at a time.',
        hiEducatorNote: 'ASL में 6 से 9 तक अंगूठा बारी-बारी से एक उंगली से जुड़ता है।'
    },
    {
        id: 'asl-count-7',
        category: 'counting',
        titleEn: 'Number 7',
        titleHi: 'संख्या 7 (सात)',
        descEn: 'Touch the tip of the ring finger to the thumb tip with the other three fingers extended up.',
        hiDescEn: 'अनामिका (ring finger) के सिरे को अंगूठे से मिलाएं और बाकी तीन उंगलियां ऊपर रखें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Verify the pinky stays extended so it is not confused with 6.',
        hiEducatorNote: 'जांचें कि छोटी उंगली ऊपर रहे ताकि 6 से भ्रम न हो।'
    },
    {
        id: 'asl-count-8',
        category: 'counting',
        titleEn: 'Number 8',
        titleHi: 'संख्या 8 (आठ)',
        descEn: 'Touch the tip of the middle finger to the thumb tip with index, ring, and pinky extended.',
        hiDescEn: 'मध्यमा के सिरे को अंगूठे से मिलाएं और तर्जनी, अनामिका व छोटी उंगली ऊपर रखें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Practice slow finger-to-thumb transitions for fine motor control.',
        hiEducatorNote: 'सूक्ष्म मोटर नियंत्रण के लिए उंगली-अंगूठा बदलाव का धीमा अभ्यास करें।'
    },
    {
        id: 'asl-count-9',
        category: 'counting',
        titleEn: 'Number 9',
        titleHi: 'संख्या 9 (नौ)',
        descEn: 'Touch the tip of the index finger to the thumb tip while keeping the other three fingers up.',
        hiDescEn: 'तर्जनी के सिरे को अंगूठे से मिलाएं और बाकी तीन उंगलियां ऊपर खुली रखें।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'Contrast with ASL Letter F by keeping palm oriented clearly for counting.',
        hiEducatorNote: 'ASL के F अक्षर से अलग दिखाने के लिए गिनती में हथेली की दिशा स्पष्ट रखें।'
    },
    {
        id: 'asl-count-10',
        category: 'counting',
        titleEn: 'Number 10',
        titleHi: 'संख्या 10 (दस)',
        descEn: 'Make a thumbs-up fist with the thumb pointing up and shake it gently back and forth.',
        hiDescEn: 'अंगूठा ऊपर रखते हुए मुट्ठी बनाएं और हल्के से आगे-पीछे हिलाएं।',
        grade: 'Grade 1 - Basic Numeracy',
        hiGrade: 'कक्षा 1 - बुनियादी संख्या ज्ञान',
        educatorNote: 'A small, steady wrist motion distinguishes 10 from a static thumbs-up.',
        hiEducatorNote: 'कलाई की हल्की और स्थिर गति इसे सामान्य थम्स-अप से अलग करती है।'
    },
  // --- ASL DAILY USE: CLASSROOM & ROUTINE (ENGLISH + HINDI) ---
    {
        id: 'asl-daily-water',
        category: 'daily',
        titleEn: 'Water',
        titleHi: 'पानी',
        descEn: 'Form a W handshape with three extended fingers and tap the chin twice near the mouth.',
        hiDescEn: 'तीन उंगलियों से W आकृति बनाएं और मुंह के पास ठोड़ी (chin) पर दो बार हल्का टैप करें।',
        grade: 'Grade 1-3 - Daily Survival Vocabulary',
        hiGrade: 'कक्षा 1-3 - दैनिक शब्दावली',
        educatorNote: 'High-priority classroom sign so students can request water independently.',
        hiEducatorNote: 'कक्षा का अत्यंत उपयोगी संकेत ताकि छात्र बिना हिचकिचाहट पानी मांग सकें।'
    },
    {
        id: 'asl-daily-food',
        category: 'daily',
        titleEn: 'Food / Eat',
        titleHi: 'खाना / भोजन',
        descEn: 'Bring fingertips and thumb together in a flattened O shape and tap lightly against the lips.',
        hiDescEn: 'उंगलियों के सिरों और अंगूठे को मिलाकर चपटी O आकृति बनाएं और होंठों के पास हल्का छुएं।',
        grade: 'Grade 1-3 - Daily Survival Vocabulary',
        hiGrade: 'कक्षा 1-3 - दैनिक शब्दावली',
        educatorNote: 'Useful during lunch breaks and snack-time routines.',
        hiEducatorNote: 'लंच ब्रेक और नाश्ते के समय की दिनचर्या के लिए उपयोगी है।'
    },
    {
        id: 'asl-daily-help',
        category: 'daily',
        titleEn: 'Help',
        titleHi: 'मदद',
        descEn: 'Place a closed thumbs-up fist on top of a flat open palm and lift both hands slightly forward.',
        hiDescEn: 'खुली हथेली के ऊपर अंगूठा-उठी मुट्ठी रखें और दोनों हाथों को थोड़ा आगे की ओर उठाएं।',
        grade: 'Grade 1-4 - Classroom Support',
        hiGrade: 'कक्षा 1-4 - कक्षा सहायता',
        educatorNote: 'Encourages students to ask for assistance instead of getting stuck.',
        hiEducatorNote: 'छात्रों को अटकने के बजाय मदद मांगने के लिए प्रोत्साहित करता है।'
    },
    {
        id: 'asl-daily-thank-you',
        category: 'daily',
        titleEn: 'Thank You',
        titleHi: 'धन्यवाद',
        descEn: 'Touch flat fingertips near the chin or lips and sweep the hand smoothly forward and down.',
        hiDescEn: 'ठोड़ी या होंठों के पास सपाट उंगलियां छुएं और हाथ को आगे-नीचे की ओर सहजता से ले जाएं।',
        grade: 'Grade 1-4 - Social Etiquette',
        hiGrade: 'कक्षा 1-4 - सामाजिक शिष्टाचार',
        educatorNote: 'Keep movement calm and open; pair with a warm facial expression.',
        hiEducatorNote: 'गति सहज रखें और चेहरे पर स्वाभाविक भाव बनाए रखें।'
    },
    {
        id: 'asl-daily-please',
        category: 'daily',
        titleEn: 'Please',
        titleHi: 'कृपया',
        descEn: 'Place a flat open palm on the center of the chest and rub it in a gentle clockwise circle.',
        hiDescEn: 'सीने के बीच में खुली हथेली रखें और घड़ी की दिशा में हल्के गोल घेरे में घुमाएं।',
        grade: 'Grade 1-4 - Social Etiquette',
        hiGrade: 'कक्षा 1-4 - सामाजिक शिष्टाचार',
        educatorNote: 'Pair with polite requests like water, toilet, or book.',
        hiEducatorNote: 'पानी, टॉयलेट या किताब मांगते समय इस शिष्टाचार संकेत को साथ जोड़ें।'
    },
    {
        id: 'asl-daily-yes',
        category: 'daily',
        titleEn: 'Yes',
        titleHi: 'हाँ',
        descEn: 'Make an S fist and nod the wrist up and down twice like a head nod.',
        hiDescEn: 'S मुट्ठी बनाएं और कलाई को सिर हिलाने की तरह दो बार ऊपर-नीचे झुकाएं।',
        grade: 'Grade 1-3 - Quick Responses',
        hiGrade: 'कक्षा 1-3 - त्वरित उत्तर',
        educatorNote: 'Helps students answer comprehension checks quickly.',
        hiEducatorNote: 'समझ-बूझ के सवालों का तुरंत जवाब देने में मदद करता है।'
    },
    {
        id: 'asl-daily-no',
        category: 'daily',
        titleEn: 'No',
        titleHi: 'नहीं',
        descEn: 'Tap the index and middle fingers against the thumb twice in a snapping motion.',
        hiDescEn: 'तर्जनी और मध्यमा को अंगूठे से दो बार हल्का टकराते हुए बंद करें।',
        grade: 'Grade 1-3 - Quick Responses',
        hiGrade: 'कक्षा 1-3 - त्वरित उत्तर',
        educatorNote: 'Clear boundary marker for classroom choices and turn-taking.',
        hiEducatorNote: 'विकल्प चुनने और बारी आने के स्पष्ट संकेत के रूप में उपयोगी है।'
    },
    {
        id: 'asl-daily-toilet',
        category: 'daily',
        titleEn: 'Toilet / Restroom',
        titleHi: 'शौचालय',
        descEn: 'Form the letter T with the thumb between index and middle fingers and twist the wrist slightly.',
        hiDescEn: 'तर्जनी और मध्यमा के बीच अंगूठा रखकर T बनाएं और कलाई को हल्का घुमाएं।',
        grade: 'Grade 1-3 - Daily Survival Vocabulary',
        hiGrade: 'कक्षा 1-3 - दैनिक शब्दावली',
        educatorNote: 'Essential privacy-friendly sign for young learners.',
        hiEducatorNote: 'छोटे बच्चों के लिए गोपनीयता के साथ जरूरत बताने का जरूरी संकेत।'
    },
    {
        id: 'asl-daily-stop',
        category: 'daily',
        titleEn: 'Stop',
        titleHi: 'रुकें',
        descEn: 'Bring the edge of one flat hand down firmly across the open palm of the other hand.',
        hiDescEn: 'एक खुली हथेली के किनारे को दूसरे हाथ की खुली हथेली पर स्पष्ट रूप से रोकें।',
        grade: 'Grade 1-4 - Classroom Management',
        hiGrade: 'कक्षा 1-4 - कक्षा प्रबंधन',
        educatorNote: 'Useful for transitions, safety cues, and pausing group work.',
        hiEducatorNote: 'गतिविधि बदलने, सुरक्षा और समूह कार्य रोकने के लिए प्रभावी संकेत।'
    },
    {
        id: 'asl-daily-home',
        category: 'daily',
        titleEn: 'Home',
        titleHi: 'घर',
        descEn: 'Touch flattened O fingertips to the cheek near the mouth and move them back toward the ear.',
        hiDescEn: 'मुंह के पास गाल पर चपटी O उंगलियां छुएं और कान की ओर पीछे ले जाएं।',
        grade: 'Grade 1-4 - Daily Survival Vocabulary',
        hiGrade: 'कक्षा 1-4 - दैनिक शब्दावली',
        educatorNote: 'Helpful for dismissal routines and family discussions.',
        hiEducatorNote: 'छुट्टी के समय और परिवार से जुड़ी बातचीत में उपयोगी है।'
    },
  // --- ASL MODE: HINDI VARNMALA PHONETIC REFERENCE (ENGLISH + HINDI) ---
    {
        id: 'asl-hindi-a',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - अ (A)',
        titleHi: 'हिंदी वर्णमाला - अ (A)',
        descEn: 'Phonetic classroom bridge for vowel "A" (अ) when pairing ASL fingerspelling with Hindi literacy.',
        hiDescEn: 'ASL फिंगरस्पेलिंग के साथ हिंदी साक्षरता जोड़ते समय स्वर "अ" के लिए ध्वन्यात्मक संदर्भ।',
        grade: 'Bilingual Literacy - Swar',
        hiGrade: 'द्विभाषी साक्षरता - स्वर',
        educatorNote: 'In ASL mode this acts as a phonetic note; switch to Official ISL for ISLRTC alignment.',
        hiEducatorNote: 'ASL मोड में यह उच्चारण संदर्भ है; ISLRTC मिलान के लिए Official ISL मोड चुनें।'
    },
    {
        id: 'asl-hindi-aa',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - आ (Aa)',
        titleHi: 'हिंदी वर्णमाला - आ (Aa)',
        descEn: 'Phonetic classroom bridge for long vowel "Aa" (आ) with open mouth posture.',
        hiDescEn: 'खुले उच्चारण के साथ दीर्घ स्वर "आ" के लिए द्विभाषी कक्षा संदर्भ।',
        grade: 'Bilingual Literacy - Swar',
        hiGrade: 'द्विभाषी साक्षरता - स्वर',
        educatorNote: 'Helpful for students transitioning between English phonics and Devanagari.',
        hiEducatorNote: 'अंग्रेजी ध्वनि और देवनागरी के बीच तालमेल बिठाने में सहायक है।'
    },
    {
        id: 'asl-hindi-i',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - इ / ई (I / Ee)',
        titleHi: 'हिंदी वर्णमाला - इ / ई',
        descEn: 'Phonetic classroom bridge for short and long "I" vowels in Hindi reading drills.',
        hiDescEn: 'हिंदी पठन अभ्यास में ह्रस्व और दीर्घ "इ / ई" स्वरों के लिए संदर्भ।',
        grade: 'Bilingual Literacy - Swar',
        hiGrade: 'द्विभाषी साक्षरता - स्वर',
        educatorNote: 'Pair with lip-reading cues only when appropriate for the learner.',
        hiEducatorNote: 'छात्र की आवश्यकता के अनुसार ही होंठों के संकेत साथ रखें।'
    },
    {
        id: 'asl-hindi-u',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - उ / ऊ (U / Oo)',
        titleHi: 'हिंदी वर्णमाला - उ / ऊ',
        descEn: 'Phonetic classroom bridge for rounded "U" vowels in Hindi primers.',
        hiDescEn: 'हिंदी प्रवेशिका में "उ / ऊ" स्वरों के लिए द्विभाषी संदर्भ।',
        grade: 'Bilingual Literacy - Swar',
        hiGrade: 'द्विभाषी साक्षरता - स्वर',
        educatorNote: 'Use alongside visual flashcards for early decoding.',
        hiEducatorNote: 'शुरुआती पहचान के लिए दृश्य फ्लैशकार्ड के साथ उपयोग करें।'
    },
    {
        id: 'asl-hindi-ka',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - क (Ka)',
        titleHi: 'हिंदी वर्णमाला - क (Ka)',
        descEn: 'Consonant entry "Ka" (क) mapped to ASL "K" fingerspelling bridge for bilingual notes.',
        hiDescEn: 'द्विभाषी नोट्स के लिए व्यंजन "क" का ASL "K" संदर्भ सेतु।',
        grade: 'Bilingual Literacy - Vyanjan',
        hiGrade: 'द्विभाषी साक्षरता - व्यंजन',
        educatorNote: 'For certified Indian classroom signs, verify against Official ISL (ISLRTC).',
        hiEducatorNote: 'भारतीय कक्षा के मानक संकेतों के लिए Official ISL (ISLRTC) से मिलान करें।'
    },
    {
        id: 'asl-hindi-kha',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - ख (Kha)',
        titleHi: 'हिंदी वर्णमाला - ख (Kha)',
        descEn: 'Aspirated consonant "Kha" (ख) reference entry for bilingual educators.',
        hiDescEn: 'द्विभाषी शिक्षकों के लिए महाप्राण व्यंजन "ख" का संदर्भ।',
        grade: 'Bilingual Literacy - Vyanjan',
        hiGrade: 'द्विभाषी साक्षरता - व्यंजन',
        educatorNote: 'Focus on consonant family grouping (क, ख, ग, घ).',
        hiEducatorNote: 'व्यंजन परिवार (क, ख, ग, घ) के समूह में अभ्यास कराएं।'
    },
    {
        id: 'asl-hindi-ga',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - ग (Ga)',
        titleHi: 'हिंदी वर्णमाला - ग (Ga)',
        descEn: 'Consonant "Ga" (ग) bilingual classroom reference entry.',
        hiDescEn: 'व्यंजन "ग" के लिए द्विभाषी कक्षा संदर्भ प्रविष्टि।',
        grade: 'Bilingual Literacy - Vyanjan',
        hiGrade: 'द्विभाषी साक्षरता - व्यंजन',
        educatorNote: 'Keep card descriptions concise during dictations.',
        hiEducatorNote: 'श्रुतलेख या अभ्यास के दौरान विवरण संक्षिप्त रखें।'
    },
    {
        id: 'asl-hindi-ma',
        category: 'hindi',
        titleEn: 'Hindi Varnmala - म (Ma)',
        titleHi: 'हिंदी वर्णमाला - म (Ma)',
        descEn: 'Consonant "Ma" (म) bilingual literacy reference entry.',
        hiDescEn: 'व्यंजन "म" के लिए द्विभाषी साक्षरता संदर्भ।',
        grade: 'Bilingual Literacy - Vyanjan',
        hiGrade: 'द्विभाषी साक्षरता - व्यंजन',
        educatorNote: 'Useful for two-letter Hindi words like मन or मत.',
        hiEducatorNote: 'मन या मत जैसे दो अक्षर के हिंदी शब्दों में उपयोगी है।'
    },
  // --- ASL EMOTIONS: CLASSROOM FEELINGS (ENGLISH + HINDI) ---
    {
        id: 'asl-emotion-happy',
        category: 'emotions',
        titleEn: 'Happy',
        titleHi: 'खुश',
        descEn: 'Brush open palms upward against the chest twice in a bright, steady motion.',
        hiDescEn: 'खुली हथेलियों को सीने के सामने दो बार ऊपर की ओर हल्के से ब्रश करें।',
        grade: 'Grade 1-4 - Emotional Literacy',
        hiGrade: 'कक्षा 1-4 - भावनात्मक साक्षरता',
        educatorNote: 'Pair with a natural smile so learners connect facial expression with the sign.',
        hiEducatorNote: 'स्वाभाविक मुस्कान के साथ दिखाएं ताकि छात्र भाव और संकेत दोनों को जोड़ सकें।'
    },
    {
        id: 'asl-emotion-sad',
        category: 'emotions',
        titleEn: 'Sad',
        titleHi: 'उदास',
        descEn: 'Place open palms in front of the face and draw them slowly downward along the cheeks.',
        hiDescEn: 'खुली हथेलियों को चेहरे के सामने रखें और गालों के साथ धीरे-धीरे नीचे की ओर खींचें।',
        grade: 'Grade 1-4 - Emotional Literacy',
        hiGrade: 'कक्षा 1-4 - भावनात्मक साक्षरता',
        educatorNote: 'Helpful for check-in circles when students need gentle support.',
        hiEducatorNote: 'मॉर्निंग चेक-इन में उपयोगी है जब किसी छात्र को संवेदनशील सहारे की जरूरत हो।'
    },
    {
        id: 'asl-emotion-angry',
        category: 'emotions',
        titleEn: 'Angry',
        titleHi: 'गुस्सा',
        descEn: 'Form a claw handshape in front of the face and pull it outward with firm tension.',
        hiDescEn: 'चेहरे के सामने पंजे जैसी आकृति बनाएं और दृढ़ता से बाहर की ओर खींचें।',
        grade: 'Grade 1-5 - Self-Regulation',
        hiGrade: 'कक्षा 1-5 - आत्म-नियंत्रण',
        educatorNote: 'Teach alongside calm-down cues so learners can name frustration safely.',
        hiEducatorNote: 'शांत होने के तरीकों के साथ सिखाएं ताकि बच्चे नाराजगी सुरक्षित रूप से बता सकें।'
    },
    {
        id: 'asl-emotion-scared',
        category: 'emotions',
        titleEn: 'Scared / Afraid',
        titleHi: 'डरा हुआ',
        descEn: 'Hold both hands in front of the chest with fingers spread and pull them slightly inward.',
        hiDescEn: 'उंगलियां फैलाकर दोनों हाथों को सीने के आगे रखें और हल्का अंदर की ओर खींचें।',
        grade: 'Grade 1-5 - Emotional Literacy',
        hiGrade: 'कक्षा 1-5 - भावनात्मक साक्षरता',
        educatorNote: 'Useful during fire drills, new tasks, or loud classroom transitions.',
        hiEducatorNote: 'नए काम, ड्रिल या शोरगुल वाले बदलाव के समय भावना पहचानने में मदद करता है।'
    },
    {
        id: 'asl-emotion-tired',
        category: 'emotions',
        titleEn: 'Tired',
        titleHi: 'थका हुआ',
        descEn: 'Place bent hands on the chest with fingertips pointing down and let them droop gently.',
        hiDescEn: 'मुड़ी हुई हथेलियों को सीने पर रखें और उंगलियों को नीचे की ओर ढीला छोड़ें।',
        grade: 'Grade 1-4 - Daily Check-Ins',
        hiGrade: 'कक्षा 1-4 - दैनिक स्थिति',
        educatorNote: 'Lets students signal fatigue before meltdowns or off-task behavior.',
        hiEducatorNote: 'छात्रों को थकान बताने का सीधा माध्यम देता है।'
    },
    {
        id: 'asl-emotion-confused',
        category: 'emotions',
        titleEn: 'Confused',
        titleHi: 'भ्रमित / उलझन में',
        descEn: 'Hold one open hand near the forehead with fingers curved and twist it slightly back and forth.',
        hiDescEn: 'माथे के पास एक खुली हथेली रखें और हल्के से आगे-पीछे घुमाएं।',
        grade: 'Grade 2-6 - Classroom Feedback',
        hiGrade: 'कक्षा 2-6 - कक्षा प्रतिक्रिया',
        educatorNote: 'Great formative check-in so students can ask for a re-explanation.',
        hiEducatorNote: 'शिक्षक को तुरंत संकेत मिलता है कि किसी विषय को दोबारा समझाने की जरूरत है।'
    },
    {
        id: 'asl-emotion-excited',
        category: 'emotions',
        titleEn: 'Excited',
        titleHi: 'उत्साहित',
        descEn: 'Brush both open palms alternately up the chest in quick, energetic movements.',
        hiDescEn: 'दोनों खुली हथेलियों से सीने पर बारी-बारी से तेज़ और ऊर्जावान गति करें।',
        grade: 'Grade 1-5 - Emotional Literacy',
        hiGrade: 'कक्षा 1-5 - भावनात्मक साक्षरता',
        educatorNote: 'Contrast pace with Happy so learners notice energy differences.',
        hiEducatorNote: 'खुश (Happy) की तुलना में गति का अंतर दिखाएं ताकि ऊर्जा का फर्क समझ आए।'
    },
    {
        id: 'asl-emotion-calm',
        category: 'emotions',
        titleEn: 'Calm / Peaceful',
        titleHi: 'शांत',
        descEn: 'Hold both open palms facing down at chest height and lower them smoothly.',
        hiDescEn: 'दोनों खुली हथेलियों को सीने की ऊंचाई पर नीचे की ओर रखें और सहजता से नीचे लाएं।',
        grade: 'Grade 1-6 - Self-Regulation',
        hiGrade: 'कक्षा 1-6 - आत्म-नियंत्रण',
        educatorNote: 'Works well as a group reset cue after recess or tests.',
        hiEducatorNote: 'ब्रेक या परीक्षा के बाद पूरी कक्षा को शांत करने के लिए प्रभावी है।'
    },
];

const islOfficialData = [
    { id: 'isl-a', category: 'alphabet', titleEn: 'ISL Letter A (ISLRTC)', titleHi: 'ISL वर्ण अ / A (ISLRTC मानक)', descEn: 'Closed fist with thumb resting on side pointing upward per ISLRTC.', hiDescEn: 'ISLRTC ke anusar angutha side mein upar ki taraf.', grade: 'ISL Level 1 - Basic Handshapes', hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ', educatorNote: 'Official ISL manual alphabet reference.', hiEducatorNote: 'Aadhikarik ISL manual alphabet sandarbh.' },
    { id: 'isl-b', category: 'alphabet', titleEn: 'ISL Letter B (ISLRTC)', titleHi: 'ISL वर्ण ब / B (ISLRTC मानक)', descEn: 'Palm facing forward with fingers extended upward and relaxed.', hiDescEn: 'Hatheri samne aur ungliyan upar ki taraf.', grade: 'ISL Level 1 - Basic Handshapes', hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ', educatorNote: 'Ensure correct palm orientation.', hiEducatorNote: 'Hatheli ki sahi disha rakhein.' },
    { id: 'isl-c', category: 'alphabet', titleEn: 'ISL Letter C (ISLRTC)', titleHi: 'ISL वर्ण स / C (ISLRTC मानक)', descEn: 'Curved handshape forming an outward-facing C profile.', hiDescEn: 'Bahar ki taraf C profile banane wali curved hatheli.', grade: 'ISL Level 1 - Basic Handshapes', hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ', educatorNote: 'Aligned with regional training.', hiEducatorNote: 'Kshetriya prashikshan ke anuroop.' },
        {
        id: 'isl-d',
        category: 'alphabet',
        titleEn: 'ISL Letter D (ISLRTC)',
        titleHi: 'ISL वर्ण ड / D (ISLRTC मानक)',
        descEn: 'Index finger pointing upright with the remaining fingers forming a rounded loop, per ISLRTC standards.',
        hiDescEn: 'ISLRTC मानकों के अनुसार, शेष उंगलियों के साथ एक गोल लूप बनाते हुए तर्जनी ऊपर की ओर इशारा करती है।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Fundamental ISL finger posture; check that the loop stays clear and relaxed.',
        hiEducatorNote: 'ISL के लिए बुनियादी उंगली की मुद्रा; जांचें कि लूप स्पष्ट और सहज रहे।'
    },
    {id: 'isl-e',
        category: 'alphabet',
        titleEn: 'ISL Letter E (ISLRTC)',
        titleHi: 'ISL वर्ण ए / E (ISLRTC मानक)',
        descEn: 'Curl fingers inward toward the palm with the thumb positioned neatly across the front, following ISLRTC manual reference.',
        hiDescEn: 'ISLRTC मैन्युअल संदर्भ के अनुसार, उंगलियों को हथेली की ओर मोड़ें और अंगूठे को आगे की ओर व्यवस्थित रखें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Keep the handshape compact and clearly visible during classroom practice.',
        hiEducatorNote: 'कक्षा के अभ्यास के दौरान आकृति को स्पष्ट और सुव्यवस्थित रखें।'
    },
    {
        id: 'isl-f',
        category: 'alphabet',
        titleEn: 'ISL Letter F (ISLRTC)',
        titleHi: 'ISL वर्ण एफ / F (ISLRTC मानक)',
        descEn: 'Bring thumb and index finger together into a distinct handshape while keeping remaining fingers aligned per ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुसार, अंगूठे और तर्जनी को मिलाकर स्पष्ट आकृति बनाएं और शेष उंगलियों को व्यवस्थित रखें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Helps learners distinguish close handshapes in early sign drills.',
        hiEducatorNote: 'शुरुआती संकेत अभ्यास में मिलती-जुलती आकृतियों में अंतर समझने में मदद करता है।'
    },
    {
        id: 'isl-g',
        category: 'alphabet',
        titleEn: 'ISL Letter G (ISLRTC)',
        titleHi: 'ISL वर्ण जी / G (ISLRTC मानक)',
        descEn: 'Extend the index finger and thumb horizontally with other fingers folded, aligned with ISLRTC manual standards.',
        hiDescEn: 'ISLRTC मैन्युअल मानकों के अनुरूप, शेष उंगलियों को मोड़ते हुए तर्जनी और अंगूठे को क्षैतिज रूप से फैलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Maintain steady horizontal alignment for clear visual recognition.',
        hiEducatorNote: 'स्पष्ट दृश्य पहचान के लिए क्षैतिज संरेखण को स्थिर रखें।'
    },
    {
        id: 'isl-h',
        category: 'alphabet',
        titleEn: 'ISL Letter H (ISLRTC)',
        titleHi: 'ISL वर्ण एच / H (ISLRTC मानक)',
        descEn: 'Extend index and middle fingers together horizontally with remaining fingers secured, per ISLRTC guidelines.',
        hiDescEn: 'ISLRTC दिशानिर्देशों के अनुसार, शेष उंगलियों को संभालते हुए तर्जनी और मध्यमा को साथ में क्षैतिज फैलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Encourage students to keep both extended fingers parallel.',
        hiEducatorNote: 'छात्रों को दोनों फैली हुई उंगलियों को समानांतर रखने के लिए प्रेरित करें।'
    },
    {
        id: 'isl-i',
        category: 'alphabet',
        titleEn: 'ISL Letter I (ISLRTC)',
        titleHi: 'ISL वर्ण आई / I (ISLRTC मानक)',
        descEn: 'Extend the little finger upward while keeping other fingers curled into the palm, following ISLRTC standards.',
        hiDescEn: 'ISLRTC मानकों के अनुसार, अन्य उंगलियों को हथेली में मोड़कर कनिष्ठा (छोटी उंगली) को ऊपर की ओर फैलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Good exercise for pinky finger control in young learners.',
        hiEducatorNote: 'छोटे शिक्षार्थियों में छोटी उंगली के नियंत्रण के लिए अच्छा अभ्यास है।'
    },
    {
        id: 'isl-j',
        category: 'alphabet',
        titleEn: 'ISL Letter J (ISLRTC)',
        titleHi: 'ISL वर्ण जे / J (ISLRTC मानक)',
        descEn: 'Begin with the little-finger posture and trace a smooth curved J motion in space per ISLRTC training modules.',
        hiDescEn: 'ISLRTC प्रशिक्षण मॉड्यूल के अनुसार, छोटी उंगली की मुद्रा से शुरू करके हवा में J की घुमावदार गति बनाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Demonstrate the curve slowly so students follow the full movement.',
        hiEducatorNote: 'गति को धीरे दिखाएं ताकि छात्र पूरी गति का सही अनुसरण कर सकें।'
    },
    {
        id: 'isl-k',
        category: 'alphabet',
        titleEn: 'ISL Letter K (ISLRTC)',
        titleHi: 'ISL वर्ण के / K (ISLRTC मानक)',
        descEn: 'Raise index and middle fingers in a split formation with the thumb positioned centrally, per ISLRTC standards.',
        hiDescEn: 'ISLRTC मानकों के अनुसार, अंगूठे को बीच में रखते हुए तर्जनी और मध्यमा को अलग करके ऊपर उठाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Take time on finger separation so posture stays relaxed.',
        hiEducatorNote: 'उंगलियों को अलग करने का अभ्यास धीरे करें ताकि मुद्रा सहज रहे।'
    },
    {
        id: 'isl-l',
        category: 'alphabet',
        titleEn: 'ISL Letter L (ISLRTC)',
        titleHi: 'ISL वर्ण एल / L (ISLRTC मानक)',
        descEn: 'Extend index finger upward and thumb outward at a right angle to form an L shape, aligned with ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुरूप, L आकृति बनाने के लिए तर्जनी को ऊपर और अंगूठे को बाहर की ओर फैलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'High visual clarity makes this helpful for early letter-shape matching.',
        hiEducatorNote: 'स्पष्ट आकृति होने से शुरुआती अक्षर मिलान में यह उपयोगी रहता है।'
    },
    {
        id: 'isl-m',
        category: 'alphabet',
        titleEn: 'ISL Letter M (ISLRTC)',
        titleHi: 'ISL वर्ण एम / M (ISLRTC मानक)',
        descEn: 'Fold three fingers over the thumb tucked beneath them, following ISLRTC manual alphabet guidelines.',
        hiDescEn: 'ISLRTC मैन्युअल वर्णमाला दिशानिर्देशों के अनुसार, नीचे रखे अंगूठे के ऊपर तीन उंगलियों को मोड़ें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Check that all three fingers rest cleanly over the thumb.',
        hiEducatorNote: 'जांचें कि तीनों उंगलियां अंगूठे के ऊपर साफ तरीके से टिकी हों।'
    },
    {
        id: 'isl-n',
        category: 'alphabet',
        titleEn: 'ISL Letter N (ISLRTC)',
        titleHi: 'ISL वर्ण एन / N (ISLRTC मानक)',
        descEn: 'Fold two fingers over the tucked thumb while keeping remaining fingers closed, per ISLRTC reference.',
        hiDescEn: 'ISLRTC संदर्भ के अनुसार, मुड़े अंगूठे के ऊपर दो उंगलियों को मोड़ें और शेष उंगलियों को बंद रखें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Compare side-by-side with M to reinforce two-finger vs. three-finger count.',
        hiEducatorNote: 'दो और तीन उंगली के अंतर को पक्का करने के लिए M के साथ तुलना करके दिखाएं।'
    },
    {
        id: 'isl-o',
        category: 'alphabet',
        titleEn: 'ISL Letter O (ISLRTC)',
        titleHi: 'ISL वर्ण ओ / O (ISLRTC मानक)',
        descEn: 'Bring fingertips and thumb tip together to form a rounded O shape, aligned with ISLRTC standards.',
        hiDescEn: 'ISLRTC मानकों के अनुरूप, गोल O आकृति बनाने के लिए उंगलियों के सिरों और अंगूठे को मिलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Keep the circular loop clear so learners can see the shape easily.',
        hiEducatorNote: 'गोलाकार लूप को स्पष्ट रखें ताकि शिक्षार्थी आकृति आसानी से पहचान सकें।'
    },
    {
        id: 'isl-p',
        category: 'alphabet',
        titleEn: 'ISL Letter P (ISLRTC)',
        titleHi: 'ISL वर्ण पी / P (ISLRTC मानक)',
        descEn: 'Orient the hand downward with index and middle fingers positioned as per ISLRTC manual standards.',
        hiDescEn: 'ISLRTC मैन्युअल मानकों के अनुसार, हथेली को नीचे की ओर रखते हुए तर्जनी और मध्यमा की मुद्रा बनाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Watch wrist angle so learners do not strain their hand.',
        hiEducatorNote: 'कलाई के कोण पर ध्यान दें ताकि छात्रों के हाथ में खिंचाव न आए।'
    },
    {
        id: 'isl-q',
        category: 'alphabet',
        titleEn: 'ISL Letter Q (ISLRTC)',
        titleHi: 'ISL वर्ण क्यू / Q (ISLRTC मानक)',
        descEn: 'Point the index finger and thumb downward in a parallel alignment per ISLRTC training guidelines.',
        hiDescEn: 'ISLRTC प्रशिक्षण दिशानिर्देशों के अनुसार, तर्जनी और अंगूठे को समानांतर रखते हुए नीचे की ओर करें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Reinforce direction difference between horizontal and downward hand positions.',
        hiEducatorNote: 'क्षैतिज और नीचे की ओर होने वाली मुद्राओं के अंतर को स्पष्ट कराएं।'
    },
    {
        id: 'isl-r',
        category: 'alphabet',
        titleEn: 'ISL Letter R (ISLRTC)',
        titleHi: 'ISL वर्ण आर / R (ISLRTC मानक)',
        descEn: 'Cross the index and middle fingers while folding other fingers into the palm, per ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुसार, अन्य उंगलियों को हथेली में मोड़कर तर्जनी और मध्यमा को क्रॉस करें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Support students gently if crossing two fingers feels tricky at first.',
        hiEducatorNote: 'शुरुआत में दो उंगलियां क्रॉस करने में कठिनाई हो तो छात्रों की सहज मदद करें।'
    },
    {
        id: 'isl-s',
        category: 'alphabet',
        titleEn: 'ISL Letter S (ISLRTC)',
        titleHi: 'ISL वर्ण एस / S (ISLRTC मानक)',
        descEn: 'Form a closed fist with the thumb resting across the front of the fingers, following ISLRTC standards.',
        hiDescEn: 'ISLRTC मानकों के अनुसार, उंगलियों के आगे अंगूठे को रखते हुए बंद मुट्ठी बनाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Verify thumb placement across the front rather than tucked inside.',
        hiEducatorNote: 'जांचें कि अंगूठा अंदर दबाने के बजाय उंगलियों के आगे रखा हो।'
    },
    {
        id: 'isl-t',
        category: 'alphabet',
        titleEn: 'ISL Letter T (ISLRTC)',
        titleHi: 'ISL वर्ण टी / T (ISLRTC मानक)',
        descEn: 'Close the hand into a fist with the thumb placed between the index and middle fingers per ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुसार, तर्जनी और मध्यमा के बीच अंगूठा रखते हुए बंद मुट्ठी बनाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Ensure the thumb tip is slightly visible between the two fingers.',
        hiEducatorNote: 'ध्यान रखें कि अंगूठे का सिरा दोनों उंगलियों के बीच से हल्का दिखाई दे।'
    },
    {
        id: 'isl-u',
        category: 'alphabet',
        titleEn: 'ISL Letter U (ISLRTC)',
        titleHi: 'ISL वर्ण यू / U (ISLRTC मानक)',
        descEn: 'Extend the index and middle fingers upward together with other fingers folded, per ISLRTC guidelines.',
        hiDescEn: 'ISLRTC दिशानिर्देशों के अनुसार, अन्य उंगलियों को मोड़कर तर्जनी और मध्यमा को साथ में ऊपर फैलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Keep both raised fingers close together so they read as a pair.',
        hiEducatorNote: 'दोनों उठी हुई उंगलियों को पास-पास रखें ताकि वे एक जोड़े के रूप में दिखें।'
    },
    {
        id: 'isl-v',
        category: 'alphabet',
        titleEn: 'ISL Letter V (ISLRTC)',
        titleHi: 'ISL वर्ण वी / V (ISLRTC मानक)',
        descEn: 'Spread the index and middle fingers apart upward in a V shape while folding other fingers, per ISLRTC.',
        hiDescEn: 'ISLRTC के अनुसार, अन्य उंगलियों को मोड़ते हुए तर्जनी और मध्यमा को अलग करके V आकार बनाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Contrast clearly with U so learners notice the space between the two fingers.',
        hiEducatorNote: 'U से स्पष्ट अंतर दिखाएं ताकि छात्र दोनों उंगलियों के बीच की जगह समझ सकें।'
    },
    {
        id: 'isl-w',
        category: 'alphabet',
        titleEn: 'ISL Letter W (ISLRTC)',
        titleHi: 'ISL वर्ण डब्ल्यू / W (ISLRTC मानक)',
        descEn: 'Raise and spread the index, middle, and ring fingers upward while securing the little finger, per ISLRTC.',
        hiDescEn: 'ISLRTC के अनुसार, छोटी उंगली को संभालते हुए तर्जनी, मध्यमा और अनामिका को ऊपर फैलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Encourage even spacing across all three extended fingers.',
        hiEducatorNote: 'तीनों फैली हुई उंगलियों के बीच समान दूरी रखने के लिए प्रोत्साहित करें।'
    },
    {
        id: 'isl-x',
        category: 'alphabet',
        titleEn: 'ISL Letter X (ISLRTC)',
        titleHi: 'ISL वर्ण एक्स / X (ISLRTC मानक)',
        descEn: 'Bend the index finger into a hooked shape with remaining fingers closed in a fist, per ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुसार, शेष उंगलियों को बंद रखते हुए तर्जनी को हुक की तरह मोड़ें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Useful for teaching curved vs. straight finger positions.',
        hiEducatorNote: 'मुड़ी हुई और सीधी उंगली की स्थिति सिखाने के लिए यह उपयोगी है।'
    },
    {
        id: 'isl-y',
        category: 'alphabet',
        titleEn: 'ISL Letter Y (ISLRTC)',
        titleHi: 'ISL वर्ण वाई / Y (ISLRTC मानक)',
        descEn: 'Extend the thumb and little finger outward while keeping middle three fingers folded, per ISLRTC.',
        hiDescEn: 'ISLRTC के अनुसार, बीच की तीन उंगलियों को मोड़कर अंगूठे और छोटी उंगली को बाहर फैलाएं।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Check that the middle fingers stay folded comfortably against the palm.',
        hiEducatorNote: 'जांचें कि बीच की उंगलियां हथेली के पास आराम से मुड़ी हुई हों।'
    },
    {
        id: 'isl-z',
        category: 'alphabet',
        titleEn: 'ISL Letter Z (ISLRTC)',
        titleHi: 'ISL वर्ण ज़ेड / Z (ISLRTC मानक)',
        descEn: 'Use the extended index finger to trace a zig-zag Z path in the air, per ISLRTC standard reference.',
        hiDescEn: 'ISLRTC मानक संदर्भ के अनुसार, हवा में ज़िग-ज़ैग Z आकृति बनाने के लिए फैली तर्जनी का उपयोग करें।',
        grade: 'ISL Level 1 - Basic Handshapes',
        hiGrade: 'ISL स्तर 1 - बुनियादी आकृतियाँ',
        educatorNote: 'Guide learners through each turn of the zig-zag stroke clearly.',
        hiEducatorNote: 'शिक्षार्थियों को ज़िग-ज़ैग के हर मोड़ को स्पष्ट रूप से दिखाएं।'
    },
  // --- ISL OFFICIAL (ISLRTC) COUNTING: 1 TO 10 (ENGLISH + HINDI) ---
    {
        id: 'isl-count-1',
        category: 'counting',
        titleEn: 'ISL Number 1 (ISLRTC)',
        titleHi: 'ISL संख्या 1 (एक)',
        descEn: 'Extend the index finger upward from a closed fist with the palm facing the recipient, per ISLRTC.',
        hiDescEn: 'ISLRTC के अनुसार, प्राप्तकर्ता की ओर हथेली रखते हुए बंद मुट्ठी से तर्जनी को ऊपर फैलाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Core reference for roll call and basic classroom counting.',
        hiEducatorNote: 'हाजिरी और कक्षा की शुरुआती गिनती के लिए मुख्य संदर्भ।'
    },
    {
        id: 'isl-count-2',
        category: 'counting',
        titleEn: 'ISL Number 2 (ISLRTC)',
        titleHi: 'ISL संख्या 2 (दो)',
        descEn: 'Raise the index and middle fingers upward together with remaining fingers folded, per ISLRTC.',
        hiDescEn: 'ISLRTC के अनुसार, शेष उंगलियों को मोड़कर तर्जनी और मध्यमा को साथ में ऊपर उठाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Keep posture steady so learners can count each extended finger clearly.',
        hiEducatorNote: 'मुद्रा स्थिर रखें ताकि छात्र हर उठी हुई उंगली को स्पष्ट गिन सकें।'
    },
    {
        id: 'isl-count-3',
        category: 'counting',
        titleEn: 'ISL Number 3 (ISLRTC)',
        titleHi: 'ISL संख्या 3 (तीन)',
        descEn: 'Extend the index, middle, and ring fingers upward while securing the thumb and pinky, per ISLRTC.',
        hiDescEn: 'ISLRTC के अनुसार, अंगूठे और छोटी उंगली को संभालते हुए तर्जनी, मध्यमा और अनामिका को ऊपर फैलाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Helpful visual check when transitioning students from finger counting to numerals.',
        hiEducatorNote: 'उंगलियों से अंकों की ओर बढ़ने पर यह स्पष्ट दृश्य जांच देता है।'
    },
    {
        id: 'isl-count-4',
        category: 'counting',
        titleEn: 'ISL Number 4 (ISLRTC)',
        titleHi: 'ISL संख्या 4 (चार)',
        descEn: 'Extend all four fingers upward with the thumb folded across the palm, following ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुसार, अंगूठे को हथेली पर मोड़कर चारों उंगलियों को ऊपर फैलाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Maintain clear visibility of all four fingers in group instruction.',
        hiEducatorNote: 'समूह शिक्षण में चारों उंगलियों की स्पष्ट दृश्यता बनाए रखें।'
    },
    {
        id: 'isl-count-5',
        category: 'counting',
        titleEn: 'ISL Number 5 (ISLRTC)',
        titleHi: 'ISL संख्या 5 (पांच)',
        descEn: 'Open all five fingers and the thumb outward with palm oriented clearly, per ISLRTC guidelines.',
        hiDescEn: 'ISLRTC दिशानिर्देशों के अनुसार, हथेली स्पष्ट रखते हुए सभी पांचों उंगलियों और अंगूठे को फैलाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Supports early addition games and visual quantity matching.',
        hiEducatorNote: 'शुरुआती जोड़ के खेल और मात्रा मिलान में सहायक है।'
    },
    {
        id: 'isl-count-6',
        category: 'counting',
        titleEn: 'ISL Number 6 (ISLRTC)',
        titleHi: 'ISL संख्या 6 (छह)',
        descEn: 'Represent six using standard ISLRTC two-hand or sequential numeracy handshape reference.',
        hiDescEn: 'ISLRTC मानक संख्यात्मकता संदर्भ के अनुसार छह की आकृति या संयोजन दिखाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Verify regional ISLRTC chart alignment when teaching multi-digit sums.',
        hiEducatorNote: 'एकाधिक अंकों के जोड़ सिखाते समय ISLRTC चार्ट के अनुरूप मिलान करें।'
    },
    {
        id: 'isl-count-7',
        category: 'counting',
        titleEn: 'ISL Number 7 (ISLRTC)',
        titleHi: 'ISL संख्या 7 (सात)',
        descEn: 'Represent seven following ISLRTC numeracy guidelines with clear hand positioning.',
        hiDescEn: 'ISLRTC संख्यात्मकता दिशानिर्देशों के अनुसार स्पष्ट हाथ की स्थिति के साथ सात दिखाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Keep demonstrations slow for learners practicing number recall.',
        hiEducatorNote: 'संख्या याद करने का अभ्यास कर रहे छात्रों के लिए प्रदर्शन धीमा रखें।'
    },
    {
        id: 'isl-count-8',
        category: 'counting',
        titleEn: 'ISL Number 8 (ISLRTC)',
        titleHi: 'ISL संख्या 8 (आठ)',
        descEn: 'Represent eight aligned with ISLRTC classroom numeracy reference standards.',
        hiDescEn: 'ISLRTC कक्षा संख्यात्मकता मानकों के अनुरूप आठ का संकेत दिखाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Pair with flashcard numerals for bilingual reinforcement.',
        hiEducatorNote: 'द्विभाषी अभ्यास के लिए अंक फ्लैशकार्ड के साथ मिलाकर दिखाएं।'
    },
    {
        id: 'isl-count-9',
        category: 'counting',
        titleEn: 'ISL Number 9 (ISLRTC)',
        titleHi: 'ISL संख्या 9 (नौ)',
        descEn: 'Represent nine according to ISLRTC numeracy handshape conventions.',
        hiDescEn: 'ISLRTC संख्यात्मकता परंपराओं के अनुसार नौ का संकेत प्रस्तुत करें।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Ensure consistent palm orientation before moving to two-digit numbers.',
        hiEducatorNote: 'दो अंकों की संख्याओं पर जाने से पहले हथेली की दिशा एकसमान रखें।'
    },
    {
        id: 'isl-count-10',
        category: 'counting',
        titleEn: 'ISL Number 10 (ISLRTC)',
        titleHi: 'ISL संख्या 10 (दस)',
        descEn: 'Represent ten following ISLRTC standard numeracy guidance for inclusive classrooms.',
        hiDescEn: 'समावेशी कक्षाओं के लिए ISLRTC मानक संख्यात्मकता मार्गदर्शन के अनुसार दस दिखाएं।',
        grade: 'ISL Numeracy Level 1',
        hiGrade: 'ISL संख्यात्मकता स्तर 1',
        educatorNote: 'Marks completion of the first decade in classroom counting drills.',
        hiEducatorNote: 'कक्षा के गिनती अभ्यास में पहले दहाई चक्र को पूरा करता है।'
    },
  // --- ISL OFFICIAL (ISLRTC) DAILY USE: CLASSROOM & ROUTINE (ENGLISH + HINDI) ---
    {
        id: 'isl-daily-water',
        category: 'daily',
        titleEn: 'ISL Water (ISLRTC)',
        titleHi: 'ISL पानी (ISLRTC मानक)',
        descEn: 'Bring the index finger near the mouth in a drinking-cup orientation following ISLRTC lexicon.',
        hiDescEn: 'ISLRTC शब्दकोश के अनुसार, पीने की मुद्रा में तर्जनी को मुंह के पास लाएं।',
        grade: 'ISL Everyday Communication',
        hiGrade: 'ISL दैनिक संवाद',
        educatorNote: 'Aligned with Indian Sign Language classroom basics for hydration needs.',
        hiEducatorNote: 'पानी की जरूरत के लिए भारतीय सांकेतिक भाषा के बुनियादी मानकों के अनुरूप।'
    },
    {
        id: 'isl-daily-food',
        category: 'daily',
        titleEn: 'ISL Food / Eat (ISLRTC)',
        titleHi: 'ISL खाना / भोजन (ISLRTC मानक)',
        descEn: 'Tap fingertips gently toward the mouth indicating eating action per ISLRTC guidelines.',
        hiDescEn: 'ISLRTC दिशानिर्देशों के अनुसार, खाने की क्रिया दर्शाते हुए उंगलियों को मुंह की ओर लाएं।',
        grade: 'ISL Everyday Communication',
        hiGrade: 'ISL दैनिक संवाद',
        educatorNote: 'Pairs well with midday meal and snack-time routines.',
        hiEducatorNote: 'मध्याह्न भोजन और नाश्ते की दिनचर्या के साथ आसानी से जुड़ता है।'
    },
    {
        id: 'isl-daily-help',
        category: 'daily',
        titleEn: 'ISL Help (ISLRTC)',
        titleHi: 'ISL मदद (ISLRTC मानक)',
        descEn: 'Support one hand with the other and move forward as a cooperative gesture per ISLRTC.',
        hiDescEn: 'ISLRTC के अनुसार, एक हाथ से दूसरे को सहारा देते हुए आगे की ओर सहयोग का संकेत दें।',
        grade: 'ISL Classroom Support',
        hiGrade: 'ISL कक्षा सहायता',
        educatorNote: 'Encourages peer support in inclusive Indian classrooms.',
        hiEducatorNote: 'समावेशी भारतीय कक्षाओं में सहपाठी सहायता को बढ़ावा देता है।'
    },
    {
        id: 'isl-daily-thank-you',
        category: 'daily',
        titleEn: 'ISL Thank You (ISLRTC)',
        titleHi: 'ISL धन्यवाद (ISLRTC मानक)',
        descEn: 'Perform a polite outward palm movement from near the chin/chest per ISLRTC etiquette.',
        hiDescEn: 'ISLRTC शिष्टाचार के अनुसार, ठोड़ी या सीने के पास से बाहर की ओर विनम्र गति करें।',
        grade: 'ISL Social Etiquette',
        hiGrade: 'ISL सामाजिक शिष्टाचार',
        educatorNote: 'Reinforce daily gratitude habits with consistent facial expression.',
        hiEducatorNote: 'नियमित चेहरे के भाव के साथ रोज़ाना आभार की आदत पक्की करें।'
    },
    {
        id: 'isl-daily-please',
        category: 'daily',
        titleEn: 'ISL Please (ISLRTC)',
        titleHi: 'ISL कृपया (ISLRTC मानक)',
        descEn: 'Use a respectful request gesture near the chest/hand aligned with ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुरूप, अनुरोध दर्शाने वाला विनम्र संकेत करें।',
        grade: 'ISL Social Etiquette',
        hiGrade: 'ISL सामाजिक शिष्टाचार',
        educatorNote: 'Useful before requesting teacher feedback or shared materials.',
        hiEducatorNote: 'शिक्षक से प्रतिक्रिया या साझा सामग्री मांगने से पहले उपयोगी है।'
    },
    {
        id: 'isl-daily-yes',
        category: 'daily',
        titleEn: 'ISL Yes (ISLRTC)',
        titleHi: 'ISL हाँ (ISLRTC मानक)',
        descEn: 'Give a clear affirmative hand/wrist nod aligned with ISLRTC communication standards.',
        hiDescEn: 'ISLRTC संवाद मानकों के अनुसार, स्पष्ट स्वीकृति वाला हाथ या कलाई का संकेत दें।',
        grade: 'ISL Everyday Communication',
        hiGrade: 'ISL दैनिक संवाद',
        educatorNote: 'Note that ISL questions often pair with non-manual markers like eyebrows.',
        hiEducatorNote: 'ध्यान रखें कि ISL में प्रश्नों के साथ भौहों जैसे गैर-मैन्युअल संकेत भी जुड़ते हैं。'
    },
    {
        id: 'isl-daily-no',
        category: 'daily',
        titleEn: 'ISL No (ISLRTC)',
        titleHi: 'ISL नहीं (ISLRTC मानक)',
        descEn: 'Use a clear denial motion with the hand/fingers per ISLRTC standards.',
        hiDescEn: 'ISLRTC मानकों के अनुसार, अस्वीकृति दर्शाने वाली स्पष्ट हाथ की गति करें।',
        grade: 'ISL Everyday Communication',
        hiGrade: 'ISL दैनिक संवाद',
        educatorNote: 'Keep tone calm and matter-of-fact during classroom corrections.',
        hiEducatorNote: 'कक्षा में सुधार के दौरान मुद्रा शांत और स्पष्ट रखें।'
    },
    {
        id: 'isl-daily-toilet',
        category: 'daily',
        titleEn: 'ISL Toilet / Restroom (ISLRTC)',
        titleHi: 'ISL शौचालय (ISLRTC मानक)',
        descEn: 'Indicate restroom need using the standard ISLRTC classroom reference gesture.',
        hiDescEn: 'ISLRTC कक्षा संदर्भ के अनुसार शौचालय की आवश्यकता का संकेत दें।',
        grade: 'ISL Everyday Communication',
        hiGrade: 'ISL दैनिक संवाद',
        educatorNote: 'Ensure every student can access this sign without hesitation.',
        hiEducatorNote: 'सुनिश्चित करें कि हर छात्र बिना झिझक इस संकेत का उपयोग कर सके।'
    },
    {
        id: 'isl-daily-stop',
        category: 'daily',
        titleEn: 'ISL Stop (ISLRTC)',
        titleHi: 'ISL रुकें (ISLRTC मानक)',
        descEn: 'Hold a firm stop hand placement aligned with ISLRTC safety and classroom cues.',
        hiDescEn: 'ISLRTC सुरक्षा और कक्षा संकेतों के अनुरूप रुकने की स्पष्ट मुद्रा बनाएं।',
        grade: 'ISL Classroom Management',
        hiGrade: 'ISL कक्षा प्रबंधन',
        educatorNote: 'Helpful for hallway safety and group transitions.',
        hiEducatorNote: 'कॉरिडोर की सुरक्षा और समूह बदलाव के लिए उपयोगी है।'
    },
    {
        id: 'isl-daily-home',
        category: 'daily',
        titleEn: 'ISL Home (ISLRTC)',
        titleHi: 'ISL घर (ISLRTC मानक)',
        descEn: 'Represent home/house using the ISLRTC standard daily-life reference.',
        hiDescEn: 'ISLRTC दैनिक जीवन संदर्भ के अनुसार घर का संकेत प्रस्तुत करें।',
        grade: 'ISL Everyday Communication',
        hiGrade: 'ISL दैनिक संवाद',
        educatorNote: 'Works well for homework reminders and dispersal routines.',
        hiEducatorNote: 'होमवर्क याद दिलाने और छुट्टी की दिनचर्या के लिए उपयुक्त है।'
    },
  // --- ISL OFFICIAL (ISLRTC) HINDI VARNMALA: SWAR & VYANJAN (ENGLISH + HINDI) ---
    {
        id: 'isl-hindi-a',
        category: 'hindi',
        titleEn: 'ISL Vowel - अ (ISLRTC)',
        titleHi: 'ISL स्वर - अ (ISLRTC मानक)',
        descEn: 'Standard Hindi vowel "A" (अ) reference aligned with ISLRTC inclusive classroom modules.',
        hiDescEn: 'ISLRTC समावेशी कक्षा मॉड्यूल के अनुरूप हिंदी स्वर "अ" का मानक संदर्भ।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Connects Devanagari vowel recognition with official ISL training.',
        hiEducatorNote: 'देवनागरी स्वर पहचान को आधिकारिक ISL प्रशिक्षण से जोड़ता है।'
    },
    {
        id: 'isl-hindi-aa',
        category: 'hindi',
        titleEn: 'ISL Vowel - आ (ISLRTC)',
        titleHi: 'ISL स्वर - आ (ISLRTC मानक)',
        descEn: 'Long Hindi vowel "Aa" (आ) classroom reference per ISLRTC literacy guidance.',
        hiDescEn: 'ISLRTC साक्षरता मार्गदर्शन के अनुसार दीर्घ स्वर "आ" का कक्षा संदर्भ।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Contrast with अ during matra introduction.',
        hiEducatorNote: 'मात्रा परिचय के समय अ के साथ अंतर स्पष्ट करें।'
    },
    {
        id: 'isl-hindi-i',
        category: 'hindi',
        titleEn: 'ISL Vowels - इ / ई (ISLRTC)',
        titleHi: 'ISL स्वर - इ / ई (ISLRTC मानक)',
        descEn: 'Short and long "I" vowel references for Hindi-medium inclusive classrooms.',
        hiDescEn: 'हिंदी माध्यम की समावेशी कक्षाओं के लिए इ और ई स्वर संदर्भ।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Helpful before introducing इ/ई matra reading sheets.',
        hiEducatorNote: 'इ/ई मात्रा के पठन पत्रक शुरू करने से पहले उपयोगी है।'
    },
    {
        id: 'isl-hindi-u',
        category: 'hindi',
        titleEn: 'ISL Vowels - उ / ऊ (ISLRTC)',
        titleHi: 'ISL स्वर - उ / ऊ (ISLRTC मानक)',
        descEn: 'Rounded Hindi vowel "U / Oo" references following ISLRTC foundation norms.',
        hiDescEn: 'ISLRTC आधारभूत मानदंडों के अनुसार उ / ऊ स्वर संदर्भ।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Pair with picture cards for early vocabulary building.',
        hiEducatorNote: 'शुरुआती शब्दावली निर्माण के लिए चित्र कार्ड के साथ जोड़ें।'
    },
    {
        id: 'isl-hindi-ka',
        category: 'hindi',
        titleEn: 'ISL Consonant - क (ISLRTC)',
        titleHi: 'ISL व्यंजन - क (ISLRTC मानक)',
        descEn: 'Core Devanagari consonant "Ka" (क) entry for ISLRTC-aligned Indian classrooms.',
        hiDescEn: 'ISLRTC के अनुरूप भारतीय कक्षाओं के लिए देवनागरी व्यंजन "क" प्रविष्टि।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Anchor entry for Ka-varga drills in special education.',
        hiEducatorNote: 'विशेष शिक्षा में क-वर्ग अभ्यास के लिए मुख्य प्रविष्टि।'
    },
    {
        id: 'isl-hindi-kha',
        category: 'hindi',
        titleEn: 'ISL Consonant - ख (ISLRTC)',
        titleHi: 'ISL व्यंजन - ख (ISLRTC मानक)',
        descEn: 'Consonant "Kha" (ख) classroom reference aligned with ISLRTC literacy modules.',
        hiDescEn: 'ISLRTC साक्षरता मॉड्यूल के अनुरूप व्यंजन "ख" का कक्षा संदर्भ।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Practice alongside क and ग for clear discrimination.',
        hiEducatorNote: 'स्पष्ट पहचान के लिए क और ग के साथ अभ्यास कराएं।'
    },
    {
        id: 'isl-hindi-ga',
        category: 'hindi',
        titleEn: 'ISL Consonant - ग (ISLRTC)',
        titleHi: 'ISL व्यंजन - ग (ISLRTC मानक)',
        descEn: 'Consonant "Ga" (ग) reference entry for bilingual Hindi/English ISL teaching.',
        hiDescEn: 'द्विभाषी हिंदी/अंग्रेजी ISL शिक्षण के लिए व्यंजन "ग" संदर्भ।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Useful for early word building like घर or गमला.',
        hiEducatorNote: 'घर या गमला जैसे शुरुआती शब्द निर्माण में उपयोगी है।'
    },
    {
        id: 'isl-hindi-ma',
        category: 'hindi',
        titleEn: 'ISL Consonant - म (ISLRTC)',
        titleHi: 'ISL व्यंजन - म (ISLRTC मानक)',
        descEn: 'Consonant "Ma" (म) reference entry for Indian Sign Language learners.',
        hiDescEn: 'भारतीय सांकेतिक भाषा के शिक्षार्थियों के लिए व्यंजन "म" संदर्भ।',
        grade: 'ISL Foundation - Varnmala',
        hiGrade: 'ISL फाउंडेशन - वर्णमाला',
        educatorNote: 'Supports syllable blending in primary inclusive classes.',
        hiEducatorNote: 'प्राथमिक समावेशी कक्षाओं में अक्षर जोड़ने के अभ्यास में सहायक।'
    },
  // --- ISL OFFICIAL (ISLRTC) EMOTIONS: CLASSROOM FEELINGS (ENGLISH + HINDI) ---
    {
        id: 'isl-emotion-happy',
        category: 'emotions',
        titleEn: 'ISL Happy (ISLRTC)',
        titleHi: 'ISL खुश (ISLRTC मानक)',
        descEn: 'Express happiness near the chest/face with a bright, open gesture aligned with ISLRTC norms.',
        hiDescEn: 'ISLRTC मानदंडों के अनुरूप, चेहरे या सीने के पास प्रसन्नता दर्शाने वाला खुला संकेत करें।',
        grade: 'ISL Emotional Literacy',
        hiGrade: 'ISL भावनात्मक साक्षरता',
        educatorNote: 'Encourage consistent eye contact and matching facial expression.',
        hiEducatorNote: 'सही नेत्र संपर्क और चेहरे के भाव के साथ अभ्यास कराएं।'
    },
    {
        id: 'isl-emotion-sad',
        category: 'emotions',
        titleEn: 'ISL Sad (ISLRTC)',
        titleHi: 'ISL उदास (ISLRTC मानक)',
        descEn: 'Convey sadness with a downward hand movement near the face per ISLRTC guidance.',
        hiDescEn: 'ISLRTC मार्गदर्शन के अनुसार, चेहरे के पास नीचे की ओर हाथ ले जाकर उदासी दिखाएं।',
        grade: 'ISL Emotional Literacy',
        hiGrade: 'ISL भावनात्मक साक्षरता',
        educatorNote: 'Use in empathy-building stories and counseling check-ins.',
        hiEducatorNote: 'सहानुभूति वाली कहानियों और परामर्श संवाद में उपयोगी है।'
    },
    {
        id: 'isl-emotion-angry',
        category: 'emotions',
        titleEn: 'ISL Angry (ISLRTC)',
        titleHi: 'ISL गुस्सा (ISLRTC मानक)',
        descEn: 'Indicate anger using a firm, controlled gesture aligned with ISLRTC classroom standards.',
        hiDescEn: 'ISLRTC कक्षा मानकों के अनुरूप, दृढ़ और नियंत्रित मुद्रा से क्रोध दर्शाएं।',
        grade: 'ISL Self-Regulation',
        hiGrade: 'ISL आत्म-नियंत्रण',
        educatorNote: 'Helps learners distinguish naming anger from acting out aggressively.',
        hiEducatorNote: 'छात्रों को गुस्सा बताने और आक्रामक व्यवहार के बीच अंतर सिखाता है।'
    },
    {
        id: 'isl-emotion-scared',
        category: 'emotions',
        titleEn: 'ISL Scared / Afraid (ISLRTC)',
        titleHi: 'ISL डरा हुआ (ISLRTC मानक)',
        descEn: 'Represent fear or startled reaction using ISLRTC-aligned hand and facial cues.',
        hiDescEn: 'ISLRTC के अनुरूप हाथ और चेहरे के संकेतों से डर या चौंकने की भावना दिखाएं।',
        grade: 'ISL Emotional Literacy',
        hiGrade: 'ISL भावनात्मक साक्षरता',
        educatorNote: 'Check comfort level before using in role-play activities.',
        hiEducatorNote: 'भूमिका-निर्वाह गतिविधियों से पहले छात्रों की सहजता जांच लें।'
    },
    {
        id: 'isl-emotion-tired',
        category: 'emotions',
        titleEn: 'ISL Tired (ISLRTC)',
        titleHi: 'ISL थका हुआ (ISLRTC मानक)',
        descEn: 'Show fatigue or low energy following ISLRTC everyday classroom conventions.',
        hiDescEn: 'ISLRTC की दैनिक कक्षा परंपरा के अनुसार थकान या कम ऊर्जा का संकेत दें।',
        grade: 'ISL Daily Check-Ins',
        hiGrade: 'ISL दैनिक स्थिति',
        educatorNote: 'Useful during afternoon periods to pace seatwork.',
        hiEducatorNote: 'दोपहर के पीरियड में कार्य की गति तय करने के लिए उपयोगी है।'
    },
    {
        id: 'isl-emotion-confused',
        category: 'emotions',
        titleEn: 'ISL Confused (ISLRTC)',
        titleHi: 'ISL भ्रमित / उलझन में (ISLRTC मानक)',
        descEn: 'Signal uncertainty or confusion near the head per ISLRTC communication norms.',
        hiDescEn: 'ISLRTC संवाद मानकों के अनुसार सिर के पास उलझन या असमंजस का संकेत दें।',
        grade: 'ISL Classroom Feedback',
        hiGrade: 'ISL कक्षा प्रतिक्रिया',
        educatorNote: 'Encourages students to raise a non-verbal question cue in class.',
        hiEducatorNote: 'कक्षा में बिना बोले प्रश्न पूछने की आदत को बढ़ावा देता है।'
    },
    {
        id: 'isl-emotion-excited',
        category: 'emotions',
        titleEn: 'ISL Excited (ISLRTC)',
        titleHi: 'ISL उत्साहित (ISLRTC मानक)',
        descEn: 'Express high enthusiasm with lively movement aligned with ISLRTC guidance.',
        hiDescEn: 'ISLRTC मार्गदर्शन के अनुसार सजीव गति के साथ उत्साह व्यक्त करें।',
        grade: 'ISL Emotional Literacy',
        hiGrade: 'ISL भावनात्मक साक्षरता',
        educatorNote: 'Great for sports days, art activities, and group milestones.',
        hiEducatorNote: 'खेल दिवस, कला गतिविधियों और समूह उपलब्धियों के लिए उपयुक्त है।'
    },
    {
        id: 'isl-emotion-calm',
        category: 'emotions',
        titleEn: 'ISL Calm / Peaceful (ISLRTC)',
        titleHi: 'ISL शांत (ISLRTC मानक)',
        descEn: 'Indicate calm or settling down using steady ISLRTC classroom cues.',
        hiDescEn: 'ISLRTC कक्षा संकेतों के अनुसार स्थिर मुद्रा से शांति या सहजता दिखाएं।',
        grade: 'ISL Self-Regulation',
        hiGrade: 'ISL आत्म-नियंत्रण',
        educatorNote: 'Pair with breathing pauses during inclusive mindfulness minutes.',
        hiEducatorNote: 'समावेशी ध्यान के पलों में श्वास विराम के साथ जोड़ें।'
    }, 
]; 

let currentMode = 'asl';
let currentLang = 'en';
let activeCategory = 'all';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const cardsGrid = document.getElementById('cardsGrid');
const langToggleBtn = document.getElementById('langToggleBtn');
const aslTabBtn = document.getElementById('aslTabBtn');
const islTabBtn = document.getElementById('islTabBtn');
const tabBtns = document.querySelectorAll('.tab-btn');

// Modals
const detailModal = document.getElementById('detailModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDesc = document.getElementById('modalDesc');
const educatorNoteBox = document.getElementById('educatorNoteBox');

const requestModal = document.getElementById('requestModal');
const openRequestModalBtn = document.getElementById('openRequestModalBtn');
const closeRequestModal = document.getElementById('closeRequestModal');

function initApp() {
    renderCards();
    setupEventListeners();
}

function getActiveDataset() {
    return currentMode === 'isl' ? islOfficialData : aslUniversalData;
}

function renderCards() {
    if (!cardsGrid) return;
    cardsGrid.innerHTML = '';
    const dataset = getActiveDataset();
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    const filtered = dataset.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        if (!query) return matchesCategory;

        const searchableText = [
            item.titleEn,
            item.titleHi,
            item.descEn,
            item.hiDescEn,
            item.grade,
            item.hiGrade,
            item.educatorNote,
            item.hiEducatorNote
        ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();

        return matchesCategory && searchableText.includes(query);
    });

    if (filtered.length === 0) {
        cardsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">🔍 ${currentLang === 'en' ? 'No signs found in this category.' : 'Is category mein koi sign nahi mila.'}</div>`;
        return;
    }

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'sign-card';

        const title = currentLang === 'en' ? item.titleEn : item.titleHi;
        const desc = currentLang === 'en' ? item.descEn : item.hiDescEn;
        const badgeColor = currentMode === 'isl' ? '#059669' : '#4f46e5';

        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span style="background: ${badgeColor}; color: white; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight:600;">✨ ${currentMode.toUpperCase()}</span>
                <span style="font-size: 12px; color: #64748b; font-weight: 500;">🏷️ ${item.category.toUpperCase()}</span>
            </div>
            <h3 style="margin: 0 0 8px 0; font-size: 18px; color: #1e293b;">📖 ${title}</h3>
            <p style="color: #475569; font-size: 14px; margin: 0 0 15px 0; line-height: 1.4;">💬 ${desc}</p>
            <div style="font-size: 13px; color: ${badgeColor}; font-weight: 600;">👁️ ${currentLang === 'en' ? 'View Details & Notes →' : 'विवरण और नोट्स देखें →'}</div>
        `;

        card.addEventListener('click', () => openDetailModal(item.id));
        cardsGrid.appendChild(card);
    });
}


function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    if (langToggleBtn) {
        langToggleBtn.textContent = currentLang === 'en' ? '🇮🇳 हिंदी / EN' : '🇬🇧 English / HI';
    }
    renderCards();
}

function switchPrimaryMode(mode) {
    currentMode = mode;
    if (aslTabBtn && islTabBtn) {
        if (mode === 'asl') {
            aslTabBtn.classList.add('active');
            islTabBtn.classList.remove('active');
        } else {
            islTabBtn.classList.add('active');
            aslTabBtn.classList.remove('active');
        }
    }
    renderCards();
}

function openDetailModal(id) {
    const dataset = getActiveDataset();
    const item = dataset.find(i => i.id === id);
    if (!item || !detailModal) return;

    if (modalTitle) modalTitle.textContent = `📖 ${currentLang === 'en' ? item.titleEn : item.titleHi}`;
    if (modalCategory) modalCategory.textContent = `🏷️️ Category: ${item.category.toUpperCase()} (${currentMode.toUpperCase()})`;
    if (modalDesc) modalDesc.textContent = `💬 ${currentLang === 'en' ? item.descEn : item.hiDescEn}`;

    const gradeText = currentLang === 'en' ? item.grade : (item.hiGrade || item.grade);
    const noteText = currentLang === 'en' ? item.educatorNote : (item.hiEducatorNote || item.educatorNote);
    const gradeLabel = currentLang === 'en' ? "🎯 Curriculum / Grade:" : "🎯 पाठ्यक्रम / कक्षा:";
    const noteLabel = currentLang === 'en' ? "💡 Educator Note:" : "💡 शिक्षक नोट:";

    if (educatorNoteBox) {
        if (gradeText && noteText) {
            educatorNoteBox.style.display = 'block';
            educatorNoteBox.innerHTML = `
                <p style="margin-bottom: 8px;"><strong>${gradeLabel}</strong> ${gradeText}</p>
                <p style="margin: 0;"><strong>${noteLabel}</strong> ${noteText}</p>
            `;
        } else {
            educatorNoteBox.style.display = 'none';
        }
    }

    detailModal.classList.add('active');
}

function setupEventListeners() {
    if (searchInput) searchInput.addEventListener('input', renderCards);
    if (langToggleBtn) langToggleBtn.addEventListener('click', toggleLanguage);

    if (aslTabBtn) aslTabBtn.addEventListener('click', () => switchPrimaryMode('asl'));
    if (islTabBtn) islTabBtn.addEventListener('click', () => switchPrimaryMode('isl'));

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-category');
            renderCards();
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => detailModal.classList.remove('active'));
    }

    if (openRequestModalBtn && requestModal) {
        openRequestModalBtn.addEventListener('click', () => requestModal.classList.add('active'));
    }
    if (closeRequestModal && requestModal) {
        closeRequestModal.addEventListener('click', () => requestModal.classList.remove('active'));
    }

    window.addEventListener('click', (e) => {
        if (e.target === detailModal) detailModal.classList.remove('active');
        if (e.target === requestModal) requestModal.classList.remove('active');
    });
}

window.onload = initApp;
