export interface MindTrick {
  id: string;
  title: string;
  category: 'cold-reading' | 'psychology' | 'mentalism' | 'memory' | 'nlp' | 'body-language' | 'card-tricks';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  steps: string[];
  tips: string[];
  examples?: string[];
  history?: string;
}

export interface LegendProfile {
  id: string;
  name: string;
  years: string;
  title: string;
  bio: string;
  achievements: string[];
  famousTricks: string[];
  quotes: string[];
  resources: { title: string; url: string }[];
}

export interface RealExperience {
  id: string;
  title: string;
  person: string;
  date: string;
  category: string;
  story: string;
  lesson: string;
  outcome: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'book' | 'video' | 'article' | 'course' | 'website';
  author: string;
  description: string;
  url?: string;
  rating: number;
  tags: string[];
}

// ============================================
// REAL MIND TRICKS - RESEARCHED TECHNIQUES
// ============================================

export const mindTricks: MindTrick[] = [
  // COLD READING TECHNIQUES
  {
    id: 'barnum-statements',
    title: 'Barnum Statements (The Forer Effect)',
    category: 'cold-reading',
    difficulty: 'beginner',
    description: 'Vague, general statements that apply to almost everyone but feel deeply personal. Named after P.T. Barnum. Used by psychics, astrologers, and mentalists.',
    steps: [
      'Observe your subject briefly for any visual cues (clothing, posture, age)',
      'Deliver a flattering Barnum statement with confidence',
      'Watch for confirmation - nods, agreement, engagement',
      'Build on their response with more specific observations',
      'Let them fill in the details themselves'
    ],
    tips: ['Always frame statements positively', 'Use "sometimes" and "at times" for flexibility', 'Watch body language for hits vs misses', 'People remember hits and forget misses'],
    examples: [
      'You have a great deal of unused capacity that you have not turned to your advantage yet.',
      'You are often very good at compensating for your weaknesses.',
      'Something you have been waiting for will happen shortly, and you will feel more confident.',
      'You critically analyze yourself in your duties.',
      'Fairness is a core value for you.',
      'You have a scar on your knee from an accident when you were younger.',
      'At a party you appear outgoing, but afterward you become introspective.'
    ],
    history: 'Named after circus showman P.T. Barnum. Psychologist Bertram Forer demonstrated this effect in 1949 by giving students identical personality descriptions that they rated as highly accurate.'
  },
  {
    id: 'rainbow-ruse',
    title: 'The Rainbow Ruse',
    category: 'cold-reading',
    difficulty: 'beginner',
    description: 'A statement that covers both ends of a personality spectrum, guaranteeing you are right. The psychic gives the subject both a trait AND its opposite.',
    steps: [
      'Identify a personality trait (e.g., outgoing vs shy)',
      'Construct a statement that includes BOTH possibilities',
      'Deliver it as if it is a deep insight',
      'The subject will identify with whichever part applies to them in that moment',
      'They forget the contradictory part'
    ],
    tips: ['Use mood, time, or potential as the link between opposites', 'Cover the whole spectrum like colors in a rainbow', 'Nearly everyone has experienced both sides of any emotion'],
    examples: [
      'You are generally patient and calm, but sometimes you have to hold back your anger.',
      'Most of the time you are positive and cheerful, but there has been a time when you were very upset.',
      'You are a very kind person, but when someone breaks your trust, you feel deep anger.',
      'I would say you are mostly shy and quiet, but when the mood strikes, you can be the center of attention.',
      'At times you are extroverted and sociable, while at other times you are introverted and reserved.'
    ],
    history: 'Called the "rainbow ruse" because it separates statements across the full spectrum of personality, just as a rainbow separates white light into colors.'
  },
  {
    id: 'fishing-technique',
    title: 'Fishing (Shotgunning)',
    category: 'cold-reading',
    difficulty: 'intermediate',
    description: 'Drop vague suggestions and let the subject provide the specifics. Rapid-fire multiple possibilities until something sticks.',
    steps: [
      'Make a vague statement: "I sense a name beginning with J... or possibly M"',
      'Watch for any reaction - facial expression, body language change',
      'When you get a hit, double down: "Yes, John... or was it James?"',
      'Let them correct and fill in details',
      'Pretend you knew it all along'
    ],
    tips: ['Start broad: letters, months, seasons', 'Watch micro-expressions carefully', 'Have an "out" ready if you miss', 'Use common names, dates, and events'],
    examples: [
      '"I\'m getting the letter J... or is it M?" (Common starting letters)',
      '"Someone passed recently... an older person..." (Everyone knows someone)',
      '"There\'s something about a trip... travel..." (Most people travel)',
      '"I see water... a lake, ocean, or river..." (Universal symbol)'
    ]
  },
  {
    id: 'jacques-statements',
    title: 'Jacques Statements',
    category: 'cold-reading',
    difficulty: 'intermediate',
    description: 'Insights linked to age or life stage. Different life events are predictable based on age, making these statements seem psychic.',
    steps: [
      'Estimate the person\'s age group',
      'Select life events typical for that age',
      'Frame as a psychic impression',
      'Use phrases like "When you were younger..." or "As a child..."'
    ],
    tips: ['Teens: identity, rebellion, first love', '20s: career, independence, relationships', '30s: settling down, children, career advancement', '40s: mid-life reflection, aging parents', '50s+: health, retirement, grandchildren'],
    examples: [
      'When you were younger, your dreams were different than they are now.',
      'As a child, you had an experience that shaped who you became.',
      'In your early twenties, you made a decision that changed your path.',
      'There was a time in your past when you felt completely free.'
    ]
  },

  // PSYCHOLOGY TRICKS
  {
    id: 'forced-choice',
    title: 'The Forced Choice',
    category: 'psychology',
    difficulty: 'beginner',
    description: 'Make someone think they have a free choice when you are actually controlling the outcome through presentation.',
    steps: [
      'Present three options, but make two obviously unappealing',
      'Use subtle body language to guide toward your target option',
      'Describe the target option last with more enthusiasm',
      'Confirm their choice enthusiastically to reinforce it was their idea',
      'Reveal that you knew what they would pick'
    ],
    tips: ['The "bad" options shouldn\'t be TOO obvious', 'Use vocal emphasis on your target', 'Nod slightly when mentioning the target option'],
    history: 'Used by magicians for centuries and studied extensively by psychologists as a form of choice architecture.'
  },
  {
    id: 'number-force-7',
    title: 'The Number 7 Force',
    category: 'psychology',
    difficulty: 'beginner',
    description: 'The most common number people think of between 1-10 is 7. Use this psychological tendency to create miracles.',
    steps: [
      'Ask someone to think of a number between 1 and 10',
      'Build suspense while they decide',
      'Reveal that you predicted they would choose 7',
      'About 30-40% of people will choose 7',
      'Have an "out" ready for those who don\'t'
    ],
    tips: ['Works best with no time to think', 'If wrong, pivot: "Interesting, most people say 7..."', 'Combine with other forces for higher hit rates'],
    history: 'Documented in psychological studies since the 1950s. The numbers 3 and 7 are the most commonly chosen in this range.'
  },
  {
    id: 'pink-elephant',
    title: 'The Pink Elephant Paradox',
    category: 'psychology',
    difficulty: 'beginner',
    description: 'Prove that you cannot NOT think about something when told not to. Demonstrates the paradox of thought suppression.',
    steps: [
      'Tell someone "DO NOT think about a pink elephant"',
      'Ask them what they are thinking about',
      'They MUST think of it to know what not to think about',
      'Explain the paradox of thought suppression'
    ],
    tips: ['Great ice breaker', 'Use to demonstrate mind control concepts', 'Leads into discussions about suggestion'],
    history: 'Based on the psychological phenomenon of ironic process theory, first described by social psychologist Daniel Wegner.'
  },

  // NLP TECHNIQUES
  {
    id: 'nlp-anchoring',
    title: 'NLP Anchoring',
    category: 'nlp',
    difficulty: 'intermediate',
    description: 'Create a neurological link between a stimulus and an emotional state. Fire the anchor to trigger the state at will.',
    steps: [
      'Have the person recall a time they felt the desired state (confidence, relaxation, etc.)',
      'Guide them to fully associate into that memory - see, hear, feel it',
      'Watch for the peak of the emotional intensity',
      'Apply a unique anchor (touch a specific spot, make a sound, use a word)',
      'Hold for 5-10 seconds at peak intensity',
      'Release as the emotion starts to fade',
      'Break state - ask an unrelated question',
      'Test by firing the anchor - the state should return'
    ],
    tips: ['Use a unique, rarely-touched location', 'Timing is critical - anchor at peak intensity', 'Apply pressure as intensity increases, release as it fades', 'Test immediately to confirm the anchor "took"'],
    history: 'Developed by Richard Bandler and John Grinder in the 1970s as part of Neuro-Linguistic Programming, based on classical conditioning principles.'
  },
  {
    id: 'pattern-interrupt',
    title: 'Pattern Interrupt',
    category: 'nlp',
    difficulty: 'advanced',
    description: 'Break someone\'s expected pattern to create a moment of confusion and heightened suggestibility.',
    steps: [
      'Establish a normal pattern of behavior or conversation',
      'Suddenly do something completely unexpected',
      'In the moment of confusion, plant a suggestion',
      'The person often complies without conscious resistance',
      'Return to normal as if nothing happened'
    ],
    tips: ['Popularized by Milton Erickson and Derren Brown', 'Requires precise timing', 'The interrupt must be genuinely surprising', 'Ethical considerations are crucial'],
    examples: [
      'Shake hands normally, then suddenly pull them into a hug while giving an instruction',
      'In conversation, suddenly ask "What\'s your name again?" then immediately give a suggestion',
      'Hand someone an object, then take it back unexpectedly while speaking'
    ]
  },

  // MEMORY TECHNIQUES
  {
    id: 'memory-palace',
    title: 'Memory Palace (Method of Loci)',
    category: 'memory',
    difficulty: 'intermediate',
    description: 'Ancient technique used by memory champions. Associate information with locations in a familiar place.',
    steps: [
      'Choose a familiar location (your home, route to work)',
      'Create a specific path through that location',
      'Identify distinct "stations" along the path (door, chair, table)',
      'Create vivid, bizarre, exaggerated images for what you want to remember',
      'Place each image at a specific station',
      'To recall, mentally walk through your palace and see the images'
    ],
    tips: ['Make images exaggerated, emotional, and bizarre', 'Use all senses - sight, sound, smell, touch', 'The stranger the image, the better it sticks', 'Practice with small lists first'],
    history: 'Dates back to ancient Greece around 500 BCE. Simonides of Ceos is credited with its discovery. Used by Cicero, medieval scholars, and modern memory champions.'
  },
  {
    id: 'major-system',
    title: 'The Major System (Phonetic Memory)',
    category: 'memory',
    difficulty: 'advanced',
    description: 'Convert numbers into consonant sounds, then into words, making them memorable.',
    steps: [
      'Learn the number-sound conversions: 1=T/D, 2=N, 3=M, 4=R, 5=L, 6=J/Sh/Ch, 7=K/G, 8=F/V, 9=P/B, 0=S/Z',
      'Take a number you want to remember (e.g., 1492)',
      'Convert to sounds: T/R/B/N',
      'Add vowels to make a word: TuRBaN',
      'Create a vivid image of a turban',
      'To recall, reverse the process'
    ],
    tips: ['Start with small numbers', 'Create your own personal word list', 'Combine with Memory Palace for longer numbers', 'Used by memory champions for pi digits'],
    history: 'Developed by Stanislaus Mink von Wennsshein in the 17th century and later refined by Major Beniowski.'
  },

  // BODY LANGUAGE
  {
    id: 'micro-expressions',
    title: 'Reading Micro-Expressions',
    category: 'body-language',
    difficulty: 'intermediate',
    description: 'Detect the 7 universal facial expressions that reveal true emotions. They last only 0.5-4 seconds and cannot be faked.',
    steps: [
      'Learn the 7 universal expressions: Happiness, Sadness, Anger, Fear, Surprise, Disgust, Contempt',
      'Watch the eyes, eyebrows, and mouth carefully',
      'Look for brief flashes of expression',
      'Compare with what the person is saying',
      'Incongruence between words and expressions reveals deception'
    ],
    tips: ['Happiness: Crow\'s feet around eyes (Duchenne smile)', 'Contempt: One side of mouth raised (only asymmetrical expression)', 'Anger: Lowered eyebrows, hard stare', 'Fear: Raised eyebrows, whites of eyes showing'],
    history: 'Research by Paul Ekman, who proved facial expressions are universal across cultures. Featured in the TV show "Lie to Me."'
  },
  {
    id: 'eye-accessing-cues',
    title: 'Eye Accessing Cues',
    category: 'body-language',
    difficulty: 'intermediate',
    description: 'Determine how someone is processing information by observing their eye movements.',
    steps: [
      'Ask questions that require different types of thinking',
      'Observe where their eyes move',
      'Visual remembered: Eyes up and to THEIR left',
      'Visual constructed: Eyes up and to THEIR right',
      'Auditory remembered: Eyes to THEIR left',
      'Auditory constructed: Eyes to THEIR right',
      'Kinesthetic (feelings): Eyes down and to THEIR right'
    ],
    tips: ['Reverse for left-handed people about 50% of the time', 'Establish a baseline first', 'Look for patterns, not single movements', 'Use with other indicators for accuracy'],
    history: 'Part of NLP, developed by Richard Bandler and John Grinder. Some scientific controversy, but widely used by practitioners.'
  },

  // MENTALISM
  {
    id: 'which-hand',
    title: 'Which Hand? (Coin Detection)',
    category: 'mentalism',
    difficulty: 'intermediate',
    description: 'Determine which hand someone is hiding a coin in, with seemingly psychic accuracy.',
    steps: [
      'Have someone hide a coin in one hand while you\'re not looking',
      'Tell them to hold both hands out, palms down',
      'Ask them to think about the hand with the coin',
      'Observe subtle cues: hand height, tension, micro-expressions',
      'The hand with the coin is often slightly higher due to unconscious tension',
      'Make your prediction with confidence'
    ],
    tips: ['Watch for shoulder tension', 'The coin hand may be held more carefully', 'Ask them to "send" the image to you', 'Use process of elimination with multiple rounds'],
    history: 'A classic mentalism effect performed by Derren Brown and many others. Can achieve very high accuracy with practice.'
  },
  {
    id: 'center-tear',
    title: 'The Center Tear (Billet Reading)',
    category: 'mentalism',
    difficulty: 'advanced',
    description: 'A secret method to read information written on a piece of paper without apparently opening it.',
    steps: [
      'Have someone write a question or word on paper',
      'Have them fold it multiple times',
      'Secretly retain a small center piece (the "tear")',
      'Distract while glimpsing the center piece',
      'Burn or destroy the billet dramatically',
      'Reveal the information as if by psychic power'
    ],
    tips: ['Practice the fold retention until invisible', 'Use misdirection to hide the glimpse', 'Have multiple "outs" ready', 'This is a closely guarded professional secret'],
    history: 'Used by mentalists and fake psychics for over a century. One of the most powerful effects in mentalism when performed well.'
  },

  // CARD TRICKS
  {
    id: 'three-of-diamonds',
    title: 'The Three of Diamonds Force',
    category: 'card-tricks',
    difficulty: 'intermediate',
    description: 'A classic card force that makes someone always pick the Three of Diamonds (or any card you choose).',
    steps: [
      'Place your force card on top of the deck',
      'Hold the deck face down in dealing position',
      'Riffle down the side with your thumb',
      'Ask them to say "stop" whenever they want',
      'When they stop, lift the upper packet',
      'Show them the bottom card of the upper packet - your force card',
      'It feels like a free choice, but you controlled the outcome'
    ],
    tips: ['Practice the riffle until smooth and natural', 'Don\'t rush - let them take their time', 'Have a good reveal ready', 'Works with any card as the force card'],
    history: 'One of the oldest and most reliable card forces in magic. Used by magicians and mentalists worldwide.'
  },
  {
    id: 'psychological-force-ace',
    title: 'Psychological Card Force',
    category: 'card-tricks',
    difficulty: 'advanced',
    description: 'Use verbal and visual suggestion to influence someone to think of a specific card without any physical force.',
    steps: [
      'Spread the deck and subtly expose your force card slightly more',
      'Use verbal guidance: "Don\'t pick the first or last card..."',
      'Guide them away from certain areas with your eyes or gestures',
      'Mention your force card casually in conversation beforehand',
      'The psychological priming increases the chance they\'ll pick it'
    ],
    tips: ['Not 100% reliable - have an out ready', 'Practice with friends to find your "hit rate"', 'Combine with equivoque for backup', 'Confidence is essential'],
    history: 'Popularized by modern mentalists like Peter Turner. Relies on subtle influence rather than mechanical methods.'
  }
];

// ============================================
// LEGEND PROFILES
// ============================================

export const legends: LegendProfile[] = [
  {
    id: 'james-randi',
    name: 'James "The Amazing" Randi',
    years: '1928-2020',
    title: 'The Godfather of Skepticism',
    bio: 'James Randi was a Canadian-American stage magician and scientific skeptic who extensively challenged paranormal and pseudoscientific claims. He was the founder of the James Randi Educational Foundation (JREF). Randi began his career as a magician under the stage name "The Amazing Randi" and later became known for investigating claims of the paranormal, pseudoscience, and fraud.',
    achievements: [
      'Founded the James Randi Educational Foundation in 1996',
      'Offered $1 million prize for anyone who could demonstrate paranormal abilities under controlled conditions',
      'Exposed faith healer Peter Popoff in 1986 using hidden radio receiver recordings',
      'Authored 10+ books on magic and skepticism including "Flim-Flam!"',
      'Received the MacArthur Foundation Fellowship (Genius Grant)',
      'Featured in the documentary "An Honest Liar" (2014)'
    ],
    famousTricks: [
      'Exposing Uri Geller\'s spoon bending as simple magic tricks',
      'The Carlos hoax - creating a fake psychic to expose media gullibility',
      'Project Alpha - sending fake psychics into a research lab to expose poor controls',
      'Faith healer investigations with hidden radio receivers',
      'The $1 Million Paranormal Challenge'
    ],
    quotes: [
      'Extraordinary claims require extraordinary evidence.',
      'No amount of belief makes something a fact.',
      'I am a trickster. I trick people. But I tell them I\'m going to trick them.',
      'The easiest people to fool are those who think they can\'t be fooled.',
      'I\'ve said it before: there are two kinds of people in the world - those who can be fooled, and those who think they can\'t be fooled.'
    ],
    resources: [
      { title: 'James Randi Educational Foundation', url: 'https://web.randi.org/' },
      { title: 'An Honest Liar Documentary', url: 'https://www.imdb.com/title/tt2246565/' },
      { title: 'TED Talk: Homeopathy, Quackery and Fraud', url: 'https://www.ted.com/talks/james_randi' },
      { title: 'Randi Exposes Uri Geller', url: 'https://www.youtube.com/watch?v=1lMj2f4Jt3w' }
    ]
  },
  {
    id: 'derren-brown',
    name: 'Derren Brown',
    years: '1971-Present',
    title: 'The Modern Mentalist',
    bio: 'Derren Brown is an English mentalist, illusionist, and author. He is known for his mind-reading acts and his ability to predict and influence human behavior. Brown combines magic, suggestion, psychology, misdirection, and showmanship to create his effects. He has written several books on magic and mind control and has starred in numerous television specials.',
    achievements: [
      'Star of "Mind Control with Derren Brown" (2000-2003)',
      'Created "The Great Art Robbery" and "Apocalypse" TV specials',
      'Wrote best-selling books on magic and psychology',
      'Performed live shows at London\'s West End',
      'Won two Laurence Olivier Awards',
      'Created "The Push" - a social experiment on Netflix'
    ],
    famousTricks: [
      'Predicting the lottery numbers (using crowd psychology)',
      'Playing Russian Roulette live on TV',
      'The System - predicting horse race winners',
      'Making someone confess to a murder they didn\'t commit',
      'The Assassin - creating a programmed assassin',
      'The Heist - convincing people to rob a security van'
    ],
    quotes: [
      'Magic is not about fooling people. It\'s about giving them an experience.',
      'The mind is everything. What you think you become.',
      'I\'m not a psychic. I\'m a magician who uses psychology.',
      'The best magic tricks are the ones that happen in the spectator\'s mind.',
      'We are all capable of extraordinary things.'
    ],
    resources: [
      { title: 'Official Website', url: 'https://derrenbrown.co.uk/' },
      { title: 'Tricks of the Mind (Book)', url: 'https://www.amazon.com/Tricks-Mind-Derren-Brown/dp/1905026358' },
      { title: 'Netflix Specials', url: 'https://www.netflix.com/search?q=derren%20brown' },
      { title: 'YouTube Channel', url: 'https://www.youtube.com/@DerrenBrownOfficial' }
    ]
  },
  {
    id: 'harry-houdini',
    name: 'Harry Houdini',
    years: '1874-1926',
    title: 'The Handcuff King',
    bio: 'Harry Houdini was a Hungarian-American illusionist and stunt performer, noted for his sensational escape acts. He first attracted notice in vaudeville in the United States and then as "Harry Handcuff Houdini" on a tour of Europe, where he challenged police forces to keep him locked up. Later in his career, Houdini turned his attention to exposing fraudulent spiritualists and mediums.',
    achievements: [
      'Escaped from handcuffs, chains, and straightjackets',
      'Performed the Chinese Water Torture Cell escape',
      'Exposed fake mediums and spiritualists',
      'Served as president of the Society of American Magicians',
      'Created the $10,000 challenge to spiritualists',
      'His name became synonymous with escape artistry'
    ],
    famousTricks: [
      'The Milk Can Escape',
      'The Chinese Water Torture Cell',
      'The Metamorphosis illusion',
      'Walking through a brick wall',
      'The Vanishing Elephant',
      'Exposing the Davenport Brothers\' spirit cabinet'
    ],
    quotes: [
      'My brain is the key that sets my mind free.',
      'Magic is the sole science not accepted by scientists.',
      'I knew, as everyone knows, that the easiest way to attract a crowd is to let it be known that at a given time and a given place someone is going to attempt something that in the event of failure will mean sudden death.',
      'I am a great admirer of mystery and magic. Look at this life - all mystery and magic.',
      'The greatest escape I ever made was when I left Appleton, Wisconsin.'
    ],
    resources: [
      { title: 'Houdini Museum', url: 'https://houdini.org/' },
      { title: 'Biography on PBS', url: 'https://www.pbs.org/wgbh/americanexperience/films/houdini/' },
      { title: 'Library of Congress Collection', url: 'https://www.loc.gov/collections/houdini/' },
      { title: 'Magic Hall of Fame', url: 'https://www.themagiccircle.co.uk/' }
    ]
  },
  {
    id: 'paul-ekman',
    name: 'Dr. Paul Ekman',
    years: '1934-Present',
    title: 'The Father of Micro-Expressions',
    bio: 'Paul Ekman is an American psychologist and pioneer in the study of emotions and their relation to facial expressions. He has been considered one of the 100 most eminent psychologists of the twentieth century. His research proved that facial expressions of emotion are universal across cultures, and he identified the seven universal micro-expressions.',
    achievements: [
      'Identified the 7 universal facial expressions of emotion',
      'Proved facial expressions are cross-culturally universal',
      'Consulted for the TV show "Lie to Me"',
      'Created the Facial Action Coding System (FACS)',
      'Named one of the 100 most eminent psychologists of the 20th century',
      'Advised the FBI, CIA, and TSA on deception detection'
    ],
    famousTricks: [
      'Research on universal emotions across cultures',
      'Studies with the Fore tribe in Papua New Guinea',
      'Deception detection research',
      'Facial Action Coding System development',
      'Micro-expression training tools'
    ],
    quotes: [
      'The face is the best indicator of a person\'s emotions.',
      'Emotions are universal. We all express them the same way.',
      'The face cannot lie when it comes to micro-expressions.',
      'Learning to read faces is one of the best people skills you can have.',
      'Contempt is the most destructive emotion in relationships.'
    ],
    resources: [
      { title: 'Paul Ekman Group', url: 'https://www.paulekman.com/' },
      { title: 'Emotions Revealed (Book)', url: 'https://www.amazon.com/Emotions-Revealed-Recognizing-Feelings-Communication/dp/0805083391' },
      { title: 'Telling Lies (Book)', url: 'https://www.amazon.com/Telling-Lies-Clues-Deceit-Politics/dp/0393337453' },
      { title: 'Micro-Expressions Training', url: 'https://www.paulekman.com/micro-expressions/' }
    ]
  },
  {
    id: 'tony-robbins',
    name: 'Tony Robbins',
    years: '1960-Present',
    title: 'The Peak Performance Strategist',
    bio: 'Tony Robbins is an American author, coach, speaker, and philanthropist. He is known for his infomercials, seminars, and self-help books including the books Unlimited Power and Awaken the Giant Within. Robbins uses neuro-linguistic programming (NLP) and other psychological techniques to help people achieve their goals and overcome their fears.',
    achievements: [
      'Authored 6 internationally bestselling books',
      'Created the Unleash the Power Within seminar',
      'Has worked with presidents, athletes, and business leaders',
      'Founded the Anthony Robbins Foundation',
      'Named to the Worth Magazine Power 100 list',
      'His seminars have reached over 50 million people'
    ],
    famousTricks: [
      'The firewalk experience',
      'Breaking boards with bare hands',
      'Instant state changes',
      'Pattern interrupts',
      'Swish pattern technique',
      'Anchoring positive states'
    ],
    quotes: [
      'The only limit to your impact is your imagination and commitment.',
      'It\'s not what we do once in a while that shapes our lives, but what we do consistently.',
      'Where focus goes, energy flows.',
      'The quality of your life is the quality of your relationships.',
      'If you do what you\'ve always done, you\'ll get what you\'ve always gotten.'
    ],
    resources: [
      { title: 'Official Website', url: 'https://www.tonyrobbins.com/' },
      { title: 'Unlimited Power (Book)', url: 'https://www.amazon.com/Unlimited-Power-Black-Anthony-Robbins/dp/068484577X' },
      { title: 'Netflix Documentary', url: 'https://www.netflix.com/title/80102204' },
      { title: 'YouTube Channel', url: 'https://www.youtube.com/@TonyRobbinsLive' }
    ]
  }
];

// ============================================
// REAL EXPERIENCES
// ============================================

export const realExperiences: RealExperience[] = [
  {
    id: 'randi-popoff',
    title: 'Exposing the Faith Healer',
    person: 'James Randi',
    date: '1986',
    category: 'Exposé',
    story: 'Peter Popoff was a famous televangelist faith healer who claimed to receive messages directly from God about audience members. Randi discovered that Popoff was actually using a hidden radio receiver to get information from his wife, who was reading prayer cards filled out by audience members before the show. Randi recorded the radio transmissions and played them on The Tonight Show Starring Johnny Carson, completely exposing Popoff\'s fraud. Popoff\'s ministry collapsed overnight, though he later returned with a new operation.',
    lesson: 'Always question extraordinary claims. What seems like divine intervention may have a simple technological explanation.',
    outcome: 'Popoff\'s ministry went bankrupt. The exposé became one of the most famous debunkings in history.'
  },
  {
    id: 'derren-lottery',
    title: 'Predicting the Lottery',
    person: 'Derren Brown',
    date: '2009',
    category: 'Mentalism',
    story: 'Derren Brown claimed to have predicted the UK National Lottery numbers live on television. He showed a set of balls with numbers that matched the lottery draw exactly. The method was kept secret, but Brown later explained it involved the "wisdom of crowds" - having a group of people each guess a number and averaging their responses. While controversial, it demonstrated how psychological principles can create seemingly impossible predictions.',
    lesson: 'Crowd psychology and statistical principles can create effects that seem supernatural.',
    outcome: 'The show became one of the most-watched magic specials in UK history.'
  },
  {
    id: 'houdini-spiritualists',
    title: 'The $10,000 Challenge',
    person: 'Harry Houdini',
    date: '1920s',
    category: 'Exposé',
    story: 'After his mother died, Houdini attended séances hoping to contact her spirit. When he realized all the mediums were frauds using magic tricks, he became furious. He offered $10,000 (equivalent to $150,000 today) to any medium who could produce a manifestation he couldn\'t duplicate as a magician. No one ever collected the money. Houdini attended séances in disguise, exposing frauds and writing about their methods.',
    lesson: 'Grief makes people vulnerable to exploitation. Critical thinking is essential even in emotional moments.',
    outcome: 'Houdini exposed hundreds of fake mediums and inspired future skeptics like James Randi.'
  },
  {
    id: 'carlos-hoax',
    title: 'The Carlos Hoax',
    person: 'James Randi',
    date: '1988',
    category: 'Social Experiment',
    story: 'Randi created "Carlos," a 2,000-year-old spirit supposedly channeled by a young artist named José Alvarez. The Australian media was completely fooled, giving Carlos extensive coverage. After the hoax was revealed, the media was embarrassed at how easily they had been deceived. The experiment showed that the media would promote paranormal claims without proper verification.',
    lesson: 'The media often fails to fact-check sensational claims. Skepticism should apply to all sources.',
    outcome: 'The hoax became a classic example of media gullibility and the importance of skepticism.'
  },
  {
    id: 'milgram-experiment',
    title: 'The Milgram Obedience Study',
    person: 'Stanley Milgram',
    date: '1961',
    category: 'Psychology',
    story: 'Stanley Milgram conducted a series of psychology experiments that measured the willingness of study participants to obey an authority figure who instructed them to perform acts conflicting with their personal conscience. Participants were told to administer electric shocks to a "learner" (an actor) when they answered questions incorrectly. 65% of participants administered the maximum voltage, showing how easily people can be influenced by authority.',
    lesson: 'Ordinary people can be influenced to do extraordinary things when an authority figure gives orders.',
    outcome: 'The study revolutionized our understanding of obedience and authority, though it raised ethical concerns.'
  },
  {
    id: 'asch-conformity',
    title: 'The Asch Conformity Experiments',
    person: 'Solomon Asch',
    date: '1951',
    category: 'Psychology',
    story: 'Solomon Asch conducted experiments where participants were asked to match line lengths. Confederates (actors) gave obviously wrong answers first. 75% of participants conformed to the incorrect group answer at least once, even when the correct answer was obvious. This demonstrated the powerful influence of social pressure on individual judgment.',
    lesson: 'Social pressure can make people doubt their own perceptions and agree with the group.',
    outcome: 'The experiments became foundational in social psychology, showing the power of conformity.'
  }
];

// ============================================
// RESOURCES
// ============================================

export const resources: Resource[] = [
  {
    id: '1',
    title: 'The Full Facts Book of Cold Reading',
    type: 'book',
    author: 'Ian Rowland',
    description: 'The definitive guide to cold reading techniques used by psychics and mentalists. Explains Barnum statements, rainbow ruses, and all major cold reading methods.',
    rating: 5,
    tags: ['cold-reading', 'mentalism', 'psychics']
  },
  {
    id: '2',
    title: 'Tricks of the Mind',
    type: 'book',
    author: 'Derren Brown',
    description: 'Derren Brown explains the psychology behind his mentalism effects and teaches critical thinking skills, memory techniques, and the truth about psychic powers.',
    rating: 5,
    tags: ['mentalism', 'psychology', 'critical-thinking']
  },
  {
    id: '3',
    title: 'Flim-Flam!',
    type: 'book',
    author: 'James Randi',
    description: 'Randi\'s classic exposé of psychics, ESP, UFOs, and other paranormal claims. Essential reading for skeptics and anyone interested in critical thinking.',
    rating: 5,
    tags: ['skepticism', 'exposé', 'paranormal']
  },
  {
    id: '4',
    title: 'Influence: The Psychology of Persuasion',
    type: 'book',
    author: 'Robert Cialdini',
    description: 'The classic book on the psychology of why people say yes, and how to defend against manipulation. Covers reciprocity, commitment, social proof, authority, liking, and scarcity.',
    rating: 5,
    tags: ['psychology', 'persuasion', 'social-engineering']
  },
  {
    id: '5',
    title: 'Thinking, Fast and Slow',
    type: 'book',
    author: 'Daniel Kahneman',
    description: 'Nobel Prize winner explains the two systems that drive the way we think and make decisions. Essential for understanding cognitive biases.',
    rating: 5,
    tags: ['psychology', 'decision-making', 'cognitive-bias']
  },
  {
    id: '6',
    title: 'Emotions Revealed',
    type: 'book',
    author: 'Dr. Paul Ekman',
    description: 'The definitive guide to recognizing facial expressions and understanding emotions. Learn to read the 7 universal micro-expressions.',
    rating: 5,
    tags: ['body-language', 'micro-expressions', 'emotions']
  },
  {
    id: '7',
    title: 'Moonwalking with Einstein',
    type: 'book',
    author: 'Joshua Foer',
    description: 'Journalist investigates memory champions and learns their techniques, eventually winning the US Memory Championship himself. Covers Memory Palace and other methods.',
    rating: 5,
    tags: ['memory', 'mnemonics', 'competition']
  },
  {
    id: '8',
    title: 'An Honest Liar',
    type: 'video',
    author: 'Documentary',
    description: 'The documentary about James Randi\'s life, his magic career, and his work exposing frauds. Features footage of his most famous exposés.',
    rating: 5,
    tags: ['documentary', 'james-randi', 'skepticism']
  },
  {
    id: '9',
    title: 'Derren Brown: The Push',
    type: 'video',
    author: 'Netflix',
    description: 'Social experiment exploring how easily people can be manipulated into pushing someone off a building through social compliance.',
    rating: 4,
    tags: ['social-experiment', 'manipulation', 'psychology']
  },
  {
    id: '10',
    title: 'Skeptics Guide to the Universe',
    type: 'website',
    author: 'Dr. Steven Novella',
    description: 'Popular podcast and website covering science, critical thinking, and skeptical investigation. Weekly episodes on pseudoscience and myths.',
    url: 'https://www.theskepticsguide.org/',
    rating: 5,
    tags: ['podcast', 'science', 'critical-thinking']
  },
  {
    id: '11',
    title: 'Penn & Teller: Bullshit!',
    type: 'video',
    author: 'Showtime',
    description: 'TV series where Penn & Teller debunk pseudoscience, conspiracy theories, and popular misconceptions with humor and facts.',
    rating: 4,
    tags: ['tv-series', 'debunking', 'entertainment']
  },
  {
    id: '12',
    title: 'Coursera: Learning How to Learn',
    type: 'course',
    author: 'Dr. Barbara Oakley',
    description: 'Popular online course teaching powerful mental tools to help you master tough subjects. Includes memory techniques and learning strategies.',
    url: 'https://www.coursera.org/learn/learning-how-to-learn',
    rating: 5,
    tags: ['education', 'memory', 'learning']
  },
  {
    id: '13',
    title: 'The Magic of Reality',
    type: 'book',
    author: 'Richard Dawkins',
    description: 'Explains natural phenomena that have been explained supernaturally throughout history, using science and reason. Beautifully illustrated.',
    rating: 5,
    tags: ['science', 'skepticism', 'education']
  },
  {
    id: '14',
    title: 'Telling Lies',
    type: 'book',
    author: 'Dr. Paul Ekman',
    description: 'The classic book on deception detection. Learn to spot lies through facial expressions, body language, and verbal cues.',
    rating: 4,
    tags: ['deception', 'body-language', 'psychology']
  },
  {
    id: '15',
    title: 'Unlimited Power',
    type: 'book',
    author: 'Tony Robbins',
    description: 'Guide to NLP, personal achievement, and peak performance. Covers anchoring, modeling, and rapid transformation techniques.',
    rating: 4,
    tags: ['nlp', 'personal-development', 'success']
  }
];

// ============================================
// CATEGORIES
// ============================================

export const categories = [
  { id: 'cold-reading', name: 'Cold Reading', icon: 'User', color: '#8b5cf6', description: 'Techniques used by psychics and mentalists to appear to know intimate details about strangers' },
  { id: 'psychology', name: 'Psychology Tricks', icon: 'Brain', color: '#ec4899', description: 'Psychological principles that influence perception, memory, and decision-making' },
  { id: 'nlp', name: 'NLP Techniques', icon: 'MessageCircle', color: '#10b981', description: 'Neuro-Linguistic Programming methods for influence and personal change' },
  { id: 'memory', name: 'Memory Techniques', icon: 'Database', color: '#f59e0b', description: 'Ancient and modern methods for remembering incredible amounts of information' },
  { id: 'body-language', name: 'Body Language', icon: 'Eye', color: '#06b6d4', description: 'Reading micro-expressions and non-verbal communication' },
  { id: 'mentalism', name: 'Mentalism', icon: 'Sparkles', color: '#6366f1', description: 'The art of mind reading, prediction, and psychic entertainment' },
  { id: 'card-tricks', name: 'Card Forces', icon: 'Layers', color: '#ef4444', description: 'Methods to secretly control which card a spectator chooses' }
];
