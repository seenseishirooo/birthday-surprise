/**
 * Centralized Configuration for the Birthday Surprise Website.
 *
 * Edit the values below to personalize every message, song, photo,
 * love letter, and surprise reason without touching HTML or app.js.
 */

window.BIRTHDAY_CONFIG = {
    // Set to true while testing to immediately preview the unlocked Birthday Celebration
    // & single-screen tabs before January 2, 2027. Set back to false before deploying/sharing!
    previewMode: false,

    // Recipient & Sender details
    herName: 'My Love',
    yourName: 'Yours Forever',

    // Target birthday date/time in Asia/Jakarta (+07:00)
    birthdayDate: '2027-01-02T00:00:00+07:00',

    // Browser tab title & meta
    site: {
        title: 'For My Favorite Person — Happy Birthday',
        description: 'A small corner of the internet made just for your birthday.',
    },

    // Pre-entry / Greeting overlay (unlocks audio playback on click)
    overlay: {
        eyebrow: 'A Little Surprise Awaits',
        headline: 'For My Favorite Person — Happy Birthday, January 2, 2027',
        subtext: 'Turn up your volume a little, take a breath, and open when you are ready.',
        buttonText: 'Open Your Gift',
    },

    // Background music player (place your MP3 file at assets/audio/song.mp3)
    music: {
        title: 'Our Song — Acoustic Serenade',
        artist: 'Just For You',
        file: 'assets/audio/song.mp3',
    },

    // Hero section & Countdown Lock / Celebration labels
    hero: {
        eyebrow: 'Counting Every Heartbeat Until Your Day',
        countdownTitle: 'Something Magical Is Almost Here',
        countdownSubtitle: 'Counting down the moments until January 2, 2027 — the day the world got brighter because of you.',
        countdownLockNote: 'Your birthday surprise is safely tucked away and will unlock automatically on January 2, 2027 at 00:00 WIB.',
        celebrationEyebrow: 'January 2, 2027 • It Is Finally Here',
        celebrationHeadline: 'Happy Birthday, {name}!',
        celebrationSubtitle: 'Today we celebrate your warmth, your laughter, and every single moment you make life feel like magic.',
    },

    // Single-screen navigation tabs & home quick-action buttons
    tabs: {
        home: {
            navLabel: 'Home',
        },
        letter: {
            navLabel: 'Love Letter',
            cardTitle: 'Read My Letter',
            cardDesc: 'A heartfelt birthday note written just for you.',
            icon: '✉',
        },
        memories: {
            navLabel: 'Memories',
            cardTitle: 'Our Memories',
            cardDesc: 'Polaroids of moments I keep close to my heart.',
            icon: '📷',
        },
        reasons: {
            navLabel: 'Reasons Jar',
            cardTitle: 'Reasons Why I Love You',
            cardDesc: 'Pull a sweet reminder from the surprise jar.',
            icon: '🫙',
        },
        wish: {
            navLabel: 'Make a Wish',
            cardTitle: 'Birthday Cake & Wish',
            cardDesc: 'Blow out the candles and reveal my promise.',
            icon: '🎂',
        },
    },

    // Interactive Love Letter (typewriter reveal)
    letter: {
        sectionEyebrow: 'Written From the Heart',
        sectionTitle: 'A Letter For You',
        envelopePrompt: 'Tap to unseal & read my letter',
        salutation: 'Dearest {name},',
        paragraphs: [
            'Happy Birthday to the person who turns ordinary afternoons into my favorite memories. Every day with you feels softer, brighter, and infinitely more meaningful.',
            'Thank you for every shared laugh, every quiet moment of comfort, and every way you inspire me simply by being yourself. You have a kindness that stays with everyone lucky enough to know you.',
            'As you step into a brand new year of your life, my wish is that every dream you carry finds its way to you — and that I get to keep holding your hand through all of them.',
        ],
        signOff: 'With all my love,',
    },

    // Our Memories Gallery (Polaroid cards + Lightbox)
    // Replace these placeholder SVGs with your real photos in assets/images/
    memories: [
        {
            path: 'assets/images/memory-1.svg',
            caption: 'The day everything started to feel like a fairytale.',
            date: 'First Spark',
        },
        {
            path: 'assets/images/memory-2.svg',
            caption: 'Coffee, endless laughter, and losing track of time.',
            date: 'Golden Afternoon',
        },
        {
            path: 'assets/images/memory-3.svg',
            caption: 'Walking under pink skies with your hand in mine.',
            date: 'Cherry Blossom Walk',
        },
        {
            path: 'assets/images/memory-4.svg',
            caption: 'Quiet late-night talks that I never wanted to end.',
            date: 'Under the Stars',
        },
        {
            path: 'assets/images/memory-5.svg',
            caption: 'Your smile in this moment is my favorite view.',
            date: 'Sweet Escape',
        },
        {
            path: 'assets/images/memory-6.svg',
            caption: 'To many more chapters, adventures, and birthdays together.',
            date: 'Always & Forever',
        },
    ],

    // "Reasons Why I Love You" Surprise Jar
    reasonsSection: {
        eyebrow: 'Whenever You Need a Smile',
        title: 'Reasons Why I Love You',
        subtitle: 'Tap the jar to pull out a little reminder of how special you are to me.',
        buttonText: 'Open a Reason',
        initialMsg: 'Tap the button below to reveal your first little note.',
    },
    reasons: [
        'The way your eyes light up whenever you talk about something you love.',
        'How your laugh can instantly turn my worst day into a good one.',
        'Your gentle, thoughtful heart and how deeply you care for others.',
        'The little looks we share across a crowded room that only we understand.',
        'How safe, calm, and completely at home I feel whenever I am next to you.',
        'Your strength and grace, even on days when things feel overwhelming.',
        'The way you notice small details that everyone else walks right past.',
        'How every ordinary errand somehow becomes an adventure with you.',
        'Your kindness, your warmth, and the soft magic you bring into my life.',
        'The fact that being with you makes me excited for every tomorrow.',
        'How your voice is my favorite sound at the start and end of every day.',
        'Simply because you are you — and there is no one else like you in the world.',
    ],

    // Interactive Birthday Cake & Secret Wish
    cake: {
        eyebrow: 'Close Your Eyes',
        title: 'Make a Birthday Wish',
        subtitle: 'Think of something wonderful for the year ahead, then blow out the candles.',
        buttonText: 'Make a Wish & Blow Candles',
        relightText: 'Relight the Candles',
        wishTitle: 'My Promise to You',
        wishMessage: 'May this new year bring you endless joy, gentle mornings, and dreams coming true. No matter where the calendar takes us, I promise to keep cheering for you, choosing you, and loving you a little more every single day.',
    },

    // Footer note
    footer: {
        note: 'Crafted with love for {name} • January 2, 2027',
    },
};
