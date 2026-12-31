/* Your projects. Edit this list to change the site.
   Fields:
     slug     - used in the link, like jgocke.com/#live-from-sephora
     title    - shown in the grid and the titles list
     industry - any of "Fashion", "Beauty", "Food & drink", "Music", like ["Beauty"]
     client, category ("Activation" | "Brand launch" | "Brand collab" | "Event" | "YouTube series"), role, agency, place, year
     brief    - one line on what the brand wanted
     result   - one number people remember, like "2.1M views" (leave "" to hide)
     poster   - a still image (jpg/webp, 9:16) shown before the video loads
     preview  - a short, silent 9:16 loop for the grid (mp4 or .m3u8 from your video host)
     video    - the main 9:16 cut with sound (mp4 or .m3u8)
     cuts     - optional extra 9:16 cuts: [{ poster: "...", video: "..." }]
   Optional, each hidden when left out:
     description   - a few sentences, or ["paragraph one", "paragraph two"]
     role          - only where your role was different from the usual one
     venue         - where it happened, like "Othership Flatiron" (shown with place)
     gear          - only if this project used different kit from SITE.gear
     collaborators - [{ name: "Ana Ruiz", role: "Producer", ig: "anaruiz" }] (ig is optional)
     links         - [{ label: "Instagram reel", url: "https://www.instagram.com/reel/..." }]
   With Bunny Stream (easiest): set SITE.bunnyHost below, then give a project
     bunny: "VIDEO-ID"        and the site fills in poster, preview and video for you.
     cuts: [{ bunny: "VIDEO-ID" }, { bunny: "VIDEO-ID" }]
   The video ID is the long code Bunny shows for each upload.
   Anything in [BRACKETS] is a placeholder to fill in. */
// Agencies, written once and reused below.
var FOAM = "Foam Creative Agency", DLP = "Dera Lee Productions";
var FOAM_CREDIT = { name: FOAM, role: "Agency", ig: "foamcreativeagency" };
var DLP_CREDIT = { name: DLP, role: "Agency", ig: "deraleeproductions" };

window.PROJECTS = [
  // The showreel opens from the button under the headline, not the grid.
  { slug: "showreel", title: "Showreel", client: "[CLIENT]", category: "Reel", featured: true, bunny: "5f6b608d-e540-48b1-9ab6-13e96d42b1c0" },
  // Order matters: this is the order on the site.
  { slug: "youtube-tyla", industry: ["Music"], title: "YouTube Artist Series: Tyla Album Release", client: "YouTube", category: "YouTube series", agency: FOAM, year: "2026",
    description: "Part of a YouTube series on its popular artists.",
    collaborators: [{ name: "Tyla", role: "Artist", ig: "tyla" }, FOAM_CREDIT],
    links: [{ label: "Press: YouTube listening sessions, InMusic", url: "https://inmusicblog.com/news/tyla-apop-listening-sessions-youtube/" }],
    bunny: "0b6ae968-47a8-48c0-bdbf-9bf0ffaf5be8" },
  { slug: "guggenheim-roze-traore", industry: ["Food & drink"], title: "Guggenheim Curated Dinner: Chef Roze Traore", client: "Chef Roze Traore", category: "Event", role: "Videographer", agency: "Direct", venue: "Guggenheim", year: "2024",
    description: "A curated dinner with Chef Roze Traore for the Guggenheim's chef exhibition series.",
    collaborators: [{ name: "Roze Traore", role: "Chef", ig: "rozetraore" }, { name: "Em Wallace", role: "Editor", ig: "emgwallacefilm" }],
    links: [{ label: "Instagram reel", url: "https://www.instagram.com/reel/C0w5KfdJQCf/" }],
    bunny: "b2455384-5c47-42b8-a3b2-b437ad13ee8d" },
  { slug: "halara-pickleball", industry: ["Fashion"], title: "Halara Pickleball Event", client: "Halara", category: "Event", role: "Producer and Editor", agency: FOAM, venue: "Lifetime Fitness", year: "2025",
    description: "A pickleball event.",
    collaborators: [{ name: "", role: "Filmed by", ig: "hizeynepdilara" }, FOAM_CREDIT],
    bunny: "fa1dcc7c-1030-4f92-a105-604926605fe1" },
  { slug: "gucci-miley-cyrus", industry: ["Fashion", "Beauty"], title: "Gucci Flora x Miley Cyrus Summer Party", client: "Gucci", category: "Event", venue: "Chateau Marmont", place: "Los Angeles", year: "2024",
    description: "Gucci's summer party with Miley Cyrus for the Flora Gorgeous Orchid perfume, at the Chateau Marmont pool in West Hollywood.",
    collaborators: [{ name: "Gucci", role: "Brand", ig: "gucci" }, { name: "Miley Cyrus", role: "Talent", ig: "mileycyrus" }],
    links: [{ label: "Press: Vogue Philippines", url: "https://vogue.ph/gallery/gucci-miley-cyrus-floral-festooned-summer-party-los-angeles/" }],
    bunny: "8e7f135b-3417-4f1e-a947-5535245286ad" },
  { slug: "othership-dove", industry: ["Beauty"], title: "Dove x Othership Activation", client: "Dove", category: "Activation", agency: DLP, venue: "Othership Flatiron", year: "2026",
    description: "An activation for Dove at the Othership sauna.",
    collaborators: [DLP_CREDIT, { name: "Dove Men+Care", role: "Brand", ig: "dovemencare" }],
    links: [{ label: "Instagram reel", url: "https://www.instagram.com/reel/Dgen1p4KlZu/" }],
    bunny: "6ea82c4e-9f5c-408d-ae07-1f8dc2f781cf" },
  { slug: "f1-academy-sephora", industry: ["Beauty"], title: "Sephora x F1 Academy Brand Collab", client: "Sephora, F1 Academy", category: "Brand collab", agency: FOAM, venue: "Hall des Lumières", year: "2026",
    description: "A brand collab between Sephora and F1 Academy: the end-of-year awards and season finale party for F1 Academy.",
    collaborators: [FOAM_CREDIT, { name: "F1 Academy", role: "Brand", ig: "f1academy" }, { name: "Sephora", role: "Brand", ig: "sephora" }],
    links: [{ label: "Press: Victory Lap Awards, RetailBoss", url: "https://retailboss.co/sephora-and-f1-academy-host-first-victory-lap-awards-in-new-york/" }],
    bunny: "f19d3a27-917f-4e37-82c5-cf28d6a6d504" },
  { slug: "mj-nyc", industry: ["Beauty"], title: "Marc Jacobs x COTY", client: "COTY for Marc Jacobs", category: "Event", agency: FOAM, year: "2026",
    description: "The Marc Jacobs Beauty brand season launch.",
    collaborators: [FOAM_CREDIT, { name: "Marc Jacobs Beauty", role: "Brand", ig: "marcjacobsbeauty" }],
    bunny: "ef53059c-efbd-4de3-9d89-f6da36b6b4b1" },
  { slug: "doja-cat", industry: ["Music"], title: "YouTube Artist Series: Doja Cat", client: "YouTube", category: "YouTube series", agency: FOAM, venue: "Mercer Labs", year: "2025",
    description: "Part of a YouTube series on its popular artists.",
    collaborators: [FOAM_CREDIT],
    links: [{ label: "Press: YouTube Blog", url: "https://blog.youtube/creator-and-artist-stories/doja-cat-album-celebration-and-stranger-premiere/" }],
    bunny: "3fcddfec-4908-4511-b64e-0be54ab7c1a5" },
  { slug: "olay-skinsurance", industry: ["Beauty"], title: "Olay Skinsurance Office x Corporate Natalie", client: "Olay", category: "Activation", agency: DLP, year: "2026",
    description: "An activation and brand collab with Corporate Natalie.",
    collaborators: [DLP_CREDIT],
    links: [{ label: "Press: The PR Net", url: "https://theprnet.com/journals/experiential-spotlight-olay-skinsurance-office-dlp" }],
    bunny: "61efc22a-7180-41b2-b6ba-cd7de74acd6a",
    cuts: [{ bunny: "61efc22a-7180-41b2-b6ba-cd7de74acd6a" }, { bunny: "04dbf563-9a4d-4e50-8553-12d8bf71c3e2" }] },
  { slug: "kiko-event", industry: ["Beauty"], title: "KIKO US Brand Launch", client: "KIKO", category: "Brand launch", agency: FOAM, venue: "KIKO Milano store, SoHo", year: "2026",
    description: "KIKO's US brand launch.",
    collaborators: [FOAM_CREDIT, { name: "KIKO Milano", role: "Brand", ig: "kikomilano" }],
    links: [{ label: "Press: Cosmetics Business", url: "https://cosmeticsbusiness.com/kiko-milano-opens-new-york-city-store" }],
    bunny: "04071177-12da-40b5-83cb-728e6ae0cda0" },
  { slug: "future-at-sephora", industry: ["Beauty"], title: "Sephora: The Future Activation", client: "Sephora", category: "Activation", agency: FOAM, year: "2026",
    description: "An activation for Sephora.",
    collaborators: [FOAM_CREDIT],
    bunny: "71b1b844-0e3d-4e5c-890b-eb88edddfca2" },
  { slug: "lactaid-taste-buds-cafe", industry: ["Food & drink"], title: "Lactaid Creamers Activation: Taste Buds Café", client: "Lactaid", category: "Activation", agency: DLP, year: "2026",
    description: "An activation for Lactaid's creamers.",
    collaborators: [DLP_CREDIT],
    bunny: "2fc28714-c69f-476b-9d04-5f61d53cc6d9",
    cuts: [{ bunny: "2fc28714-c69f-476b-9d04-5f61d53cc6d9" }, { bunny: "0bdabd8c-3150-4684-bb1a-58f3463744ad" }] },
  { slug: "pres-protein-coffee", industry: ["Food & drink"], title: "PRÉS Protein Coffee Brand Launch", client: "PRÉS", category: "Brand launch", agency: "Direct", year: "2026",
    description: "A brand launch, made directly with PRÉS.",
    collaborators: [{ name: "PRÉS", role: "Brand", ig: "drinkpres" }],
    bunny: "da07a455-7ee7-40aa-8d92-890465b643b3",
    cuts: [{ bunny: "da07a455-7ee7-40aa-8d92-890465b643b3" }, { bunny: "3590bbb1-0f2a-4998-b03d-faeae16cdd73" }, { bunny: "b29aee75-eb7b-407e-b142-c2774b45fbb9" }, { bunny: "40afa186-2f92-4554-92a6-6a45eea585ee" }] },
  { slug: "gstq", industry: ["Fashion"], title: "GSTQ Fashion Runway Show", client: "GSTQ", category: "Event", agency: FOAM, year: "2025",
    description: "A fashion runway event, plus e-commerce store assets.",
    collaborators: [FOAM_CREDIT, { name: "GSTQ", role: "Brand", ig: "gstq" }],
    links: [{ label: "Instagram reel 1", url: "https://www.instagram.com/reel/CytRJH5xwNC/" }, { label: "Instagram reel 2", url: "https://www.instagram.com/reel/CyOGqBCOVyz/" }, { label: "Instagram reel 3", url: "https://www.instagram.com/reel/CxgHTCwRCA6/" }],
    bunny: "bc42dd8c-cb74-459a-9d22-650371e275bf" },
  { slug: "sephora-studio", industry: ["Beauty"], title: "Sephora: Live from Sephora", client: "Sephora", category: "Activation", agency: FOAM, year: "2026",
    description: "An activation for Sephora.",
    collaborators: [FOAM_CREDIT, { name: "Sephora", role: "Brand", ig: "sephora" }],
    bunny: "fa4f4e3e-b937-4d0f-91cf-b3dfaec3d0a7" },
  { slug: "flecha-tequila", industry: ["Food & drink"], title: "Flecha Tequila Activation", client: "Flecha Tequila", category: "Event", agency: FOAM, venue: "Soho House", year: "2023",
    description: "An activation at Soho House for Flecha Azul, Mark Wahlberg's tequila company.",
    result: "15.3K likes, 111 comments on Instagram",
    collaborators: [FOAM_CREDIT, { name: "Mark Wahlberg", role: "Founder", ig: "markwahlberg" }],
    links: [{ label: "Instagram post", url: "https://www.instagram.com/p/CryKNYdOCAW/" }],
    bunny: "1b1ea0be-330a-482e-9d1e-7e9c1cdacf6b" }

  // From the old site, waiting for videos in Bunny. Move one up into the list above once its video is uploaded.
  // Junaux 02, Gucci Beauty,
  // Foam Creative Celebrating 2 Years, June Cashmere Brand Launch, Junaux 00 Brand Launch, Nike NYvNY
].map(function (p) {
  return Object.assign({
    role: "Videographer, Producer and Editor", agency: "[AGENCY]", place: "NYC", year: "",
    brief: "",
    result: "[RESULT]", bunny: "", poster: "", preview: "", video: "", cuts: []
  }, p);
});

window.SITE = {
  name: "James Gocke",
  tagline: "Videographer, Producer, Editor",
  headline: "Brand moments, cut for the feed.",
  subline: "Event video for experiential agencies and brands in New York. Coverage, a polished recap and every format you need, with the price up front.",
  about: "Videographer, producer and editor based in New York City. I film and cut brand activations, launches and events for agencies and brands, usually working solo from first shot to final export.",
  // Brand names for the line under the headline. Leave out to use the project clients.
  trustBrands: ["Gucci", "Sephora", "YouTube", "Marc Jacobs", "Dove", "Olay", "F1 Academy", "Halara", "Flecha Tequila", "KIKO", "Lactaid"],
  // Clients without a video on the site yet, added to the About list.
  extraClients: ["Gucci", "Halara", "Flecha Tequila"],
  // Short proof line, shown first under the headline buttons.
  trackRecord: "100+ experiential projects.",
  // One line in About, above the estimate button. Leave "" to hide.
  agencyLine: "Planning an activation or launch? See your price before you email.",
  email: "jaygocke@live.com",
  // Your usual kit, shown once in About. Leave "" to hide.
  gear: "Fujifilm X-H2S, S35 lens kit, 7-inch monitor, optional monopod and a run-and-gun audio kit.",
  // Your Bunny Stream library's CDN hostname, like "vz-1a2b3c4d-5e6.b-cdn.net".
  // Find it in Bunny: Stream > your library > API (CDN Hostname).
  bunnyHost: "vz-0354d11a-be6.b-cdn.net",
  instagram: "james_gocke"
};
