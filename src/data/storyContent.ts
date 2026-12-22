import regeneratedCelebrationPhoto from '../assets/images/regenerated_image_1797470425873.jpg';
import regeneratedChapterOnePhoto from '../assets/images/regenerated_image_1797636877364.png';
import regeneratedGalleryP14 from '../assets/images/regenerated_image_1797684567107.jpg';
import regeneratedGalleryP8 from '../assets/images/regenerated_image_1797684691374.jpg';
import regeneratedGalleryP11 from '../assets/images/regenerated_image_1797684700414.jpg';
import regeneratedGalleryP12 from '../assets/images/regenerated_image_1797684703048.png';
import regeneratedPoisedPortrait from '../assets/images/regenerated_image_1797768648742.jpg';
import regeneratedHeroPortrait from '../assets/images/regenerated_image_1797768651180.jpg';
import regeneratedJoyfulPortrait from '../assets/images/regenerated_image_1797768661863.png';
import regeneratedGalleryP13 from '../assets/images/regenerated_image_1797780965966.jpg';
import regeneratedGalleryP3 from '../assets/images/regenerated_image_1797780967786.jpg';
import regeneratedGalleryP5 from '../assets/images/regenerated_image_1797780969254.jpg';
import regeneratedChapterThreePhoto from '../assets/images/regenerated_image_1797784683284.jpg';
import regeneratedChapterSixPhoto from '../assets/images/regenerated_image_1797784689739.jpg';
import regeneratedChapterTwoPhoto from '../assets/images/regenerated_image_1797784692427.png';

export interface StoryChapter {
  id: number;
  numberLabel: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  highlightQuote: string;
  quranVerse?: {
    reference: string;
    translation: string;
  };
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  collection: 'White Grace' | 'Heritage & Gold' | 'Monochrome';
  caption: string;
  aspect: 'portrait' | 'featured';
}

export interface LoveQuote {
  id: number;
  quote: string;
  reassurance: string;
}

export const HERO_PORTRAIT = regeneratedHeroPortrait;

export const PROPOSAL_MAIN_PHOTO =
  '/assets/aistudio/IMG_4047_44ec2ed8.JPG';

export const PROPOSAL_BUTTON_PHOTO =
  '/assets/aistudio/IMG_4047_44ec2ed8.JPG';

export const PROPOSAL_CELEBRATION_PHOTO = regeneratedCelebrationPhoto;

export const STUDIO_VIDEO_URL =
  '/assets/aistudio/v1c044g50000dbvol6nog65s5cnmugg0_266cbaa8.MP4';

export const COUPLE_JOYFUL_PORTRAIT = regeneratedJoyfulPortrait;

export const COUPLE_POISED_PORTRAIT = regeneratedPoisedPortrait;

export const BRIDE_PEACH_VEIL_PORTRAIT =
  '/assets/aistudio/IMG_4371_d814b3e2.JPG';

export const LOVE_LETTER = {
  heading: 'To the Woman I Want to Spend Forever With, My Salima.',
  salutation: 'My dearest Salima,',
  paragraphs: [
    'My love, sometimes I sit quietly and think about how Allah brings people into our lives, and I cannot help but feel grateful that our paths crossed. Of all the people in this world, somehow, I found you, and my heart found a reason to believe in a beautiful future with someone.',
    'Salima, I want you to understand something: I am not choosing you simply because I am in love with you today. I am choosing you because I want to love you tomorrow, next year, ten years from now, and for as long as Allah grants us life.',
    'I want to experience life with you. I want to see you happy, watch you achieve your dreams, support your ambitions, and celebrate every little victory with you. I want to be there when things are easy and, more importantly, when life tests our patience.',
    'I want to know every version of you: the happy you, the emotional you, the stubborn you, the playful you, the tired you, and even the days when you don’t feel like talking. I want you to know that you don’t have to pretend to be perfect around me. You can be yourself, because I want to love the real you.',
    'I imagine the beautiful little things about our future: waking up beside you, checking on you during the day, sharing meals, making plans, laughing over silly things, discussing our businesses, praying together, and going to bed knowing we have each other.',
    'I want us to become that couple who don’t allow outsiders to destroy what we are building. A couple who communicate instead of assuming, forgive instead of keeping records of mistakes, and hold each other closer when misunderstandings arise.',
    'And when Allah blesses us with children, I want us to raise them in a home filled with Islamic values, discipline, kindness, affection, and respect. I want our children to grow up seeing love in the way their father treats their mother.',
    'My beautiful Salima, I may not always have the perfect words, and I know I will sometimes make mistakes, but please never mistake my imperfections for a lack of love. I am willing to learn how to love you better every day.',
    'I want to be your husband, not just in name, but in responsibility, friendship, leadership, protection, and companionship. I want to be the person you can confidently turn to without feeling that you are a burden.',
    'You are my choice, not because I have no other options, but because my heart has found someone worth committing to.',
    'I don’t just want a beautiful wedding with you; I want a beautiful marriage after the wedding. I don’t just want to hold your hands on our Nikkah day; I want to keep holding them through every season of our lives.',
    'May Allah bless our journey towards January 2nd, 2027, make our Nikkah easy, put endless Barakah in our union, and make our marriage a source of Sakinah, Mawaddah and Rahmah.',
    'If there is one thing I want you to remember tonight, it is this:',
    'I am not preparing to marry you just because I love you. I am preparing to marry you because I want to spend my life proving that my love is genuine.',
    'I love you, my wife to be. My Salima. My answered prayer. My forever person. I promise to cherish, honor, and protect you until the end of time.',
  ],
  signature: 'Safiyanu Abubakar (Sapeefy)',
};

export const STORY_META = {
  title: 'The Love Story of Safiyanu & Salima',
  subtitle: 'Two Hearts, One Destiny — A Love Written by Allah',
  epigraph:
    '“Their love was not a perfect journey, but it was a beautiful story of patience, sacrifice, struggles, prayers, and two hearts determined to find their way to each other.”',
  epilogueTitle: 'The End of the Waiting. The Beginning of Forever.',
  epilogueSignature: 'Safiyanu & Salima — A love story still being written.',
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 1,
    numberLabel: 'Chapter 01',
    title: 'When Two Hearts Found Each Other',
    subtitle: 'Two souls finding peace in each other',
    image: regeneratedChapterOnePhoto,
    imageAlt: 'Safiyanu and Salima seated side by side, smiling warmly at each other',
    highlightQuote:
      'He didn’t just want Salima as his girlfriend. He wanted her as his wife, his companion, his best friend, and the mother of his future children.',
    paragraphs: [
      'Every beautiful love story has a beginning, but some love stories are different. They are not simply about two people falling in love. They are about two souls finding peace in each other despite the challenges life places before them.',
      'This is the love story of Safiyanu Abubakar (Sapeefy) and Salima Saleh Arin.',
      'When Safiyanu came into Salima’s life, neither of them could fully imagine what the future had prepared for them. What began as a connection gradually became something deeper, something neither distance, misunderstandings, nor difficult moments could easily erase.',
      'Safiyanu saw something special in Salima. Beyond her beauty, he admired her personality, her heart, and the peace he felt whenever he thought about her.',
      'Salima was becoming more than someone he loved. She was becoming the woman he wanted to build his future with.',
      'And somewhere along the journey, Safiyanu made a decision that would change his life forever.',
      'He didn’t just want Salima as his girlfriend. He wanted her as his wife, his companion, his best friend, and the mother of his future children.',
    ],
  },
  {
    id: 2,
    numberLabel: 'Chapter 02',
    title: 'The Struggles Behind Their Smiles',
    subtitle: 'Choosing each other when things became difficult',
    image: regeneratedChapterTwoPhoto,
    imageAlt: 'Monochrome portrait of Safiyanu and Salima bathed in light and shadow',
    highlightQuote:
      'True love is not measured by how many happy days two people share, but by how willing they are to work through difficult days together.',
    paragraphs: [
      'Like every meaningful relationship, their journey was not always filled with happiness.',
      'There were moments of misunderstanding, emotional struggles, difficult conversations, and times when loving each other required more patience than either of them expected.',
      'Sometimes, words were misunderstood. Sometimes, emotions became overwhelming. Sometimes, the fear of losing each other was stronger than the happiness they shared.',
      'There were moments when Safiyanu had to learn that loving someone was not only about saying “I love you.” It was about listening, understanding, apologizing, and choosing that person even when things became difficult.',
      'Salima, too, had to learn that building a future together required patience, forgiveness, trust, and understanding.',
      'Their relationship taught them an important lesson:',
      'True love is not measured by how many happy days two people share, but by how willing they are to work through difficult days together.',
    ],
  },
  {
    id: 3,
    numberLabel: 'Chapter 03',
    title: 'The Power of Patience and Prayer',
    subtitle: 'Sabr, trust in Allah, and growing together',
    image: regeneratedChapterThreePhoto,
    imageAlt: 'Safiyanu walking gracefully toward Salima between grand stone columns',
    highlightQuote:
      'Marriage was not about finding a perfect person, but about two imperfect people willing to grow together.',
    paragraphs: [
      'Through the difficult nights of their journey, one thing remained stronger than fear: hope.',
      'Safiyanu believed that if Salima was truly written for him by Allah, no challenge would prevent what Allah had destined.',
      'He prayed for understanding, peace, and the strength to become a better man for the woman he loved.',
      'He wanted to give Salima more than promises. He wanted to offer her respect, protection, emotional security, and a home filled with love and the remembrance of Allah.',
      'Their journey became a lesson in sabr — patience.',
      'They began to understand that marriage was not about finding a perfect person, but about two imperfect people willing to grow together.',
      'And with every challenge they overcame, their love gained a deeper meaning.',
    ],
  },
  {
    id: 4,
    numberLabel: 'Chapter 04',
    title: 'The Decision That Changed Everything',
    subtitle: 'Standing beside you through every season',
    image: '/assets/aistudio/DC82ED00-19F9-4805-9F4B-B20AF7CFCBCF_04e0341e.PNG',
    imageAlt: 'Safiyanu in beige agbada and crimson kufi holding hands with Salima in vibrant Ankara',
    highlightQuote:
      '“Salima, I cannot promise that every day of our marriage will be easy. But I promise to keep choosing you, to respect you, to stand beside you, and to do my best to protect the love Allah has placed between us.”',
    paragraphs: [
      'After everything their hearts had experienced, Safiyanu became certain of one thing.',
      'Salima was the woman he wanted to spend the rest of his life with.',
      'Not because their relationship had been without difficulties, but because he believed their future was worth every effort.',
      'He imagined waking up beside her, sharing meals, praying together, supporting her dreams, raising a beautiful family, and growing old with the woman who had captured his heart.',
      'He wanted to be there for every version of Salima — when she was happy, sad, emotional, playful, tired, or facing life’s challenges.',
      'He didn’t promise her a life without problems. He wanted to promise her something more meaningful:',
      '“Salima, I cannot promise that every day of our marriage will be easy. But I promise to keep choosing you, to respect you, to stand beside you, and to do my best to protect the love Allah has placed between us.”',
      'And that was when their love story began moving toward something greater than romance: Marriage.',
    ],
  },
  {
    id: 5,
    numberLabel: 'Chapter 05',
    title: 'From Struggles to Wedding Bells',
    subtitle: 'Tranquillity, affection, and mercy',
    image: '/assets/aistudio/827E3770-2519-4A00-A922-DA0E5EE69384_7a36797a.PNG',
    imageAlt: 'Safiyanu and Salima dressed in luminous white lace and agbada beneath golden lights',
    highlightQuote:
      'The wedding date represents more than a celebration. It represents a new beginning, a promise of commitment, and the hope of a lifetime of togetherness.',
    quranVerse: {
      reference: 'Surah Ar-Rum (30:21)',
      translation:
        '“And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.”',
    },
    paragraphs: [
      'And finally, after the emotions, the lessons, the patience, and the prayers, their journey reached a beautiful new chapter.',
      'The wedding date represents more than a celebration. It represents a new beginning, a promise of commitment, and the hope of a lifetime of togetherness.',
      'Their story reminds us of the beautiful message in Surah Ar-Rum (30:21), which describes marriage as a source of tranquillity, affection, and mercy.',
    ],
  },
  {
    id: 6,
    numberLabel: 'Chapter 06',
    title: 'Our Forever Begins Here',
    subtitle: 'Yesterday was our journey, today is our blessing',
    image: regeneratedChapterSixPhoto,
    imageAlt: 'Safiyanu seated in white agbada beside Salima in radiant gold and black attire',
    highlightQuote:
      '“If Allah grants us a hundred years together, I will still pray for one more day with you.”',
    paragraphs: [
      'One day, Safiyanu and Salima will look back at the beginning of their journey and remember how far they have come.',
      'They will remember the beautiful conversations, the laughter, the emotional moments, the lessons, and everything that helped them understand the true meaning of love.',
      'And Safiyanu will look into Salima’s eyes and say:',
      '“My Salima, our story was never about finding a love without challenges. It was about finding someone worth building a future with.”',
      '“I chose you not because life would always be easy with you, but because I wanted you beside me through whatever life brings.”',
      '“You are my answered prayer, my beautiful blessing, and the woman I want to grow old with.”',
      '“If Allah grants us a hundred years together, I will still pray for one more day with you.”',
      '“I love you, Salima. Yesterday was our journey, today is our blessing, and tomorrow, Insha Allah, will be our forever.”',
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'p1',
    src: '/assets/aistudio/DC4645A2-CD16-4321-9AD9-9A36BEE72AE3_5178e3a1.PNG',
    title: 'Beneath the Floral Arch',
    collection: 'White Grace',
    caption: 'Quiet joy in white lace and agbada framed by ivory blossoms.',
    aspect: 'featured',
  },
  {
    id: 'p13',
    src: regeneratedGalleryP13,
    title: 'Joyful Laughter & Warmth',
    collection: 'Heritage & Gold',
    caption: 'Safiyanu smiling softly at Salima while she waves wrapped in peach tulle.',
    aspect: 'portrait',
  },
  {
    id: 'p14',
    src: regeneratedGalleryP14,
    title: 'Seated in Stillness',
    collection: 'Heritage & Gold',
    caption: 'Calm poise side by side in Ankara gold, floral white, and flowing veil.',
    aspect: 'portrait',
  },
  {
    id: 'p15',
    src: '/assets/aistudio/IMG_4371_d814b3e2.JPG',
    title: 'Peach Veil & Golden Grace',
    collection: 'Heritage & Gold',
    caption: 'Salima standing radiant in orange-gold Ankara with billowing peach tulle.',
    aspect: 'portrait',
  },
  {
    id: 'p2',
    src: '/assets/aistudio/DC82ED00-19F9-4805-9F4B-B20AF7CFCBCF_04e0341e.PNG',
    title: 'Hand in Hand',
    collection: 'Heritage & Gold',
    caption: 'Crimson kufi, woven heritage, and hands held steady.',
    aspect: 'portrait',
  },
  {
    id: 'p3',
    src: regeneratedGalleryP3,
    title: 'Gold & Ember',
    collection: 'Heritage & Gold',
    caption: 'Standing tall beside you in gold, black, and warm candlelight.',
    aspect: 'portrait',
  },
  {
    id: 'p4',
    src: '/assets/aistudio/0C576204-5988-49D1-B927-4036F6976C54_9f4552a3.PNG',
    title: 'Wind in the Veil',
    collection: 'Monochrome',
    caption: 'Timeless editorial portrait in pure white and silver tone.',
    aspect: 'portrait',
  },
  {
    id: 'p5',
    src: regeneratedGalleryP5,
    title: 'Radiant Salima',
    collection: 'Heritage & Gold',
    caption: 'Her grace, warmth, and effortless poise in golden Ankara.',
    aspect: 'portrait',
  },
  {
    id: 'p6',
    src: '/assets/aistudio/IMG_3963_72cf572c.JPG',
    title: 'Always Looking Back to You',
    collection: 'Heritage & Gold',
    caption: 'Even when facing forward, her smile anchors every frame.',
    aspect: 'portrait',
  },
  {
    id: 'p7',
    src: '/assets/aistudio/IMG_4047_44ec2ed8.JPG',
    title: 'Two Against the Storm',
    collection: 'White Grace',
    caption: 'A billowing veil and calm devotion against textured charcoal.',
    aspect: 'featured',
  },
  {
    id: 'p8',
    src: regeneratedGalleryP8,
    title: 'Shared Laughter',
    collection: 'Monochrome',
    caption: 'The look that says everything without speaking a word.',
    aspect: 'portrait',
  },
  {
    id: 'p9',
    src: '/assets/aistudio/E41ED11D-6382-4E7F-A19C-62618EE1CEC4_b8ebfa4c.PNG',
    title: 'Warmth of the Evening',
    collection: 'White Grace',
    caption: 'Golden sconces and gentle smiles before our forever.',
    aspect: 'portrait',
  },
  {
    id: 'p10',
    src: '/assets/aistudio/4035986D-7582-4385-9E78-E3946EDF8363_2_8f2e8b24.PNG',
    title: 'Light Through the Leaves',
    collection: 'Monochrome',
    caption: 'Standing side by side in quiet strength and shadow.',
    aspect: 'portrait',
  },
  {
    id: 'p11',
    src: regeneratedGalleryP11,
    title: 'Close to My Heart',
    collection: 'White Grace',
    caption: 'Peace in one another’s presence.',
    aspect: 'portrait',
  },
  {
    id: 'p12',
    src: regeneratedGalleryP12,
    title: 'Safiyanu & Salima',
    collection: 'Monochrome',
    caption: 'Two names joined as one promise.',
    aspect: 'portrait',
  },
];

export const PROPOSAL_PRESENTATION_NOTE = {
  title: 'How I Stand Before You & Ask Forever',
  subtitle: 'A quiet promise spoken face to face',
  steps: [
    'Before a single word leaves my lips, I take both of your hands gently in mine and wait until the noise of the world fades around us.',
    'I look directly into your eyes — not with fear of our past or doubts about tomorrow, but with the calm certainty of a man who has prayed over your name and found peace.',
    'I remind you that you never have to be anything other than yourself with me: not guarded, not worried, not carrying any burden alone.',
    'And facing you, heart open and steady, I ask you softly and sincerely: “Salima, my love, my answered prayer — would you marry me?”',
  ],
};

export const REASSURING_LOVE_QUOTES: LoveQuote[] = [
  {
    id: 1,
    quote:
      '“With me, you will never have to shrink your dreams, hide your tears, or earn my patience — my heart is already your safe place.”',
    reassurance: 'You are safe to say yes because you are loved completely as you are.',
  },
  {
    id: 2,
    quote:
      '“I do not expect a flawless road; I only ask to hold your hand on every mile of it, in ease and in patience, for the sake of Allah.”',
    reassurance: 'You are not stepping into perfection — you are stepping into unwavering loyalty.',
  },
  {
    id: 3,
    quote:
      '“Saying yes to me means never having to face a single tomorrow alone. Your joy becomes my celebration, and your worries become mine to carry.”',
    reassurance: 'My promise is partnership, protection, and kindness in every season.',
  },
  {
    id: 4,
    quote:
      '“Every prayer I made for a peaceful home had your name written inside it. Let me spend the rest of my life proving you made the right choice.”',
    reassurance: 'Your heart will always be honored, cherished, and protected.',
  },
];

export const MARRIAGE_REFLECTION = {
  eyebrow: 'Safiyanu & Salima · Reflections on Forever',
  whatIsTitle: 'What is Marriage?',
  whatIsParagraphs: [
    'Marriage is a beautiful and meaningful union between two people who choose to share their lives, hearts, dreams, and future together. It is a commitment built on love, trust, respect, patience, understanding, faithfulness, and responsibility.',
    'Marriage is more than wearing rings, having a wedding ceremony, or living under the same roof. It is about choosing each other every day, standing together through good and difficult times, and growing together as partners.',
  ],
  pillars: [
    'Love & Trust',
    'Respect & Patience',
    'Understanding & Faithfulness',
    'Responsibility & Partnership',
  ],
  specialTitle: 'Something Special About Marriage',
  specialParagraphs: [
    'Marriage is not about finding someone who is perfect; it is about finding someone whose heart you are willing to journey through life with.',
    'The most beautiful thing about marriage is having someone who becomes your best friend, your comfort, your greatest supporter, and your home away from home.',
    'It is having someone to laugh with when life is beautiful, someone to hold your hand when life becomes difficult, and someone who reminds you that you are never alone.',
    'A beautiful marriage is not one without problems, but one where two people refuse to let their problems become bigger than their love.',
  ],
  closingLead: 'And remember this special thought:',
  closingQuote:
    '“A wedding makes two people husband and wife, but love, patience, forgiveness, loyalty, and understanding are what make them lifelong partners.”',
};

export const DEEPER_MARRIAGE_CONTENT = {
  title: 'The Deeper Meaning of Marriage',
  introParagraphs: [
    'Marriage is one of the most beautiful journeys two people can embark on. It is the coming together of two different hearts, backgrounds, personalities, dreams, and experiences to build one future.',
    'Marriage is not just about love; it is about commitment. Love may bring two people together, but commitment, patience, respect, sacrifice, and understanding help them stay together.',
  ],
  meansItems: [
    {
      label: 'Choosing each other every day',
      detail:
        'Even when the excitement fades and life becomes challenging, you continue to choose your partner.',
    },
    {
      label: 'Being best friends',
      detail:
        'Having someone you can talk to about anything without fear of being judged.',
    },
    {
      label: 'Building together',
      detail:
        "Supporting each other's dreams, celebrating achievements, and working towards a better future.",
    },
    {
      label: 'Forgiving each other',
      detail:
        'Understanding that nobody is perfect and learning to apologize, forgive, and grow.',
    },
    {
      label: 'Being faithful',
      detail: 'Protecting the trust your partner has placed in you.',
    },
    {
      label: 'Growing together',
      detail:
        'Becoming better individuals and better partners as the years go by.',
    },
    {
      label: 'Creating a home',
      detail:
        'A place where both partners feel safe, valued, respected, and loved.',
    },
  ],
  beautifulThoughtsTitle: 'Beautiful Thoughts About Marriage',
  beautifulThoughtsLead:
    'Here are some special words about marriage that touch the heart:',
  beautifulThoughts: [
    '“Marriage is not finding someone to live with; it is finding someone you cannot imagine living your life without.”',
    '“A successful marriage is not measured by how many years two people spend together, but by how much love, peace, respect, and happiness they create during those years.”',
    '“Marriage is when two imperfect people decide to build a beautiful life together, knowing that love requires effort every single day.”',
    '“The greatest gift in marriage is not wealth or material possessions; it is having someone who genuinely cares about your happiness, dreams, fears, and wellbeing.”',
    '“A good husband is not just someone who provides financially, but someone who provides emotional security, respect, friendship, and genuine love.”',
    '“A good wife is not simply someone who manages a home, but a partner whose love, wisdom, encouragement, and companionship make life more meaningful.”',
    '“Marriage is a partnership where nobody should feel alone while standing beside the person they love.”',
  ],
  mostSpecialTitle: 'The Most Special Thing About Marriage',
  mostSpecialParagraphs: [
    'One of the most special things about marriage is growing old together.',
    'Imagine looking at someone after 40 or 50 years of marriage and remembering all the beautiful memories you created: the struggles you overcame, the prayers you shared, the laughter, the children you raised, the sacrifices you made, and the countless moments when you chose not to give up on each other.',
    'That is something money cannot buy.',
    'Marriage is not just about finding someone to share your youth with; it is about finding someone whose hand you still want to hold when both of you are old.',
  ],
  specialMessageTitle: 'A Special Message to Remember',
  specialMessageParagraphs: [
    'Never enter marriage thinking only about what you will gain. Enter marriage with a heart prepared to love, give, understand, respect, support, and grow. Don’t just look for someone who will make you happy; become someone who contributes to their happiness too.',
    'Remember, marriage is not a competition about who is right or who has sacrificed more. It is a partnership where both people should feel loved, appreciated, protected, and respected.',
    'The real beauty of marriage is when two people can look at each other after many years and still say: If I had to choose again, I would still choose you.',
  ],
};

export interface MorningExchange {
  id: string;
  label: string;
  time: string;
  salimaMessage: string;
  safiyanuReply: string;
  replyTime: string;
}

export const MORNING_LOVE_EXCHANGES: MorningExchange[] = [
  {
    id: 'm1',
    label: 'Fajr & Morning Prayer',
    time: '6:15 AM',
    salimaMessage:
      'Good morning, my Habibi. May Allah bless your morning with peace, protect every step you take today, and make all your efforts easy and fruitful.',
    safiyanuReply:
      'Ameen, my dearest Habibty. Hearing from you right after Fajr always settles my heart. May Allah wrap your entire day in Sakinah, keep that radiant smile on your face, and reward you for every prayer you whisper for us.',
    replyTime: '6:22 AM',
  },
  {
    id: 'm2',
    label: 'First Thought at Sunrise',
    time: '7:05 AM',
    salimaMessage:
      'Sabah al-khayr, Habibi. Did you rest well last night? Just checking on you before the day gets busy — please eat well and do not stress yourself too much.',
    safiyanuReply:
      'Seeing your name on my screen every morning is still my favorite part of waking up, Habibty. I rested well knowing you are in my life. Take care of yourself today too, and remember I am always just one call away.',
    replyTime: '7:10 AM',
  },
  {
    id: 'm3',
    label: 'Soft Reassurance',
    time: '7:40 AM',
    salimaMessage:
      'Good morning, Habibi. Thank you for always being so patient with me and loving me softly even on the days I get quiet or emotional.',
    safiyanuReply:
      'You never have to apologize for having a soft heart, my Habibty. Every morning I wake up grateful that Allah entrusted me with you. I will choose gentleness, patience, and understanding with you every single day.',
    replyTime: '7:46 AM',
  },
  {
    id: 'm4',
    label: 'Counting Down to 2027',
    time: '8:12 AM',
    salimaMessage:
      'Good morning, Habibi. Another morning closer to January 2nd, 2027 — Insha Allah soon I will not have to text good morning from far away.',
    safiyanuReply:
      'That thought alone makes every hard day feel lighter, Habibty. Counting down every morning until we say Bismillah together in Fadan Fobur and every sunrise begins right beside each other.',
    replyTime: '8:18 AM',
  },
  {
    id: 'm5',
    label: 'Busy Day Check-In',
    time: '8:45 AM',
    salimaMessage:
      'Morning, my Habibi. Heading into a busy day — keep me in your duas today, and tell me when you get a free minute so I can hear your voice.',
    safiyanuReply:
      'You are always in my duas before you even ask, my Habibty. May Allah bless everything your hands touch today and clear every worry from your path. I will call you the moment I catch my breath.',
    replyTime: '8:50 AM',
  },
  {
    id: 'm6',
    label: 'Gratitude Morning',
    time: '9:05 AM',
    salimaMessage:
      'Good morning to my best friend and my peace, Habibi. Thank you for being my safe place, my support, and the best answered prayer in my life.',
    safiyanuReply:
      'Alhamdulillah for you every morning, my Habibty. Being your husband, your friend, and your safe place is the greatest honor of my life. I love you more with every sunrise.',
    replyTime: '9:11 AM',
  },
];



