/* Your projects. Edit this list to change the site.
   Fields:
     slug     - used in the link, like jgocke.com/#live-from-sephora
     title    - shown in the grid and the titles list
     client, category ("Activation" | "Brand launch" | "Brand collab" | "Event" | "YouTube series"), role, agency, place, year
     brief    - one line on what the brand wanted
     result   - one number people remember, like "2.1M views" (leave "" to hide)
     poster   - a still image (jpg/webp, 9:16) shown before the video loads
     preview  - a short, silent 9:16 loop for the grid (mp4 or .m3u8 from your video host)
     video    - the main 9:16 cut with sound (mp4 or .m3u8)
     cuts     - optional extra 9:16 cuts: [{ poster: "...", video: "..." }]
   With Bunny Stream (easiest): set SITE.bunnyHost below, then give a project
     bunny: "VIDEO-ID"        and the site fills in poster, preview and video for you.
     cuts: [{ bunny: "VIDEO-ID" }, { bunny: "VIDEO-ID" }]
   The video ID is the long code Bunny shows for each upload.
   Anything in [BRACKETS] is a placeholder to fill in. */
window.PROJECTS = [
  // The showreel opens from the button under the headline, not the grid.
  { slug: "showreel", title: "Showreel", client: "[CLIENT]", category: "Reel", featured: true, bunny: "5f6b608d-e540-48b1-9ab6-13e96d42b1c0" },
  // Order matters: this is the order on the site.
  { slug: "youtube-tyla", title: "YouTube Artist Series: Tyla Album Release", client: "YouTube", category: "YouTube series", brief: "Part of a YouTube series on its popular artists.", bunny: "0b6ae968-47a8-48c0-bdbf-9bf0ffaf5be8" },
  { slug: "guggenheim-roze-traore", title: "Guggenheim Curated Dinner: Chef Roze Traore", client: "Guggenheim", category: "Event", brief: "A curated dinner with Chef Roze Traore for the Guggenheim's chef exhibition series.", bunny: "b2455384-5c47-42b8-a3b2-b437ad13ee8d" },
  // Halara goes here, at #3, once its video is in Bunny.
  { slug: "othership-dove", title: "Dove x Othership Activation", client: "Dove", category: "Activation", brief: "An activation for Dove at Othership.", bunny: "6ea82c4e-9f5c-408d-ae07-1f8dc2f781cf" },
  { slug: "f1-academy-sephora", title: "Sephora x F1 Academy Brand Collab", client: "Sephora", category: "Brand collab", brief: "A brand collab between Sephora and F1 Academy.", bunny: "f19d3a27-917f-4e37-82c5-cf28d6a6d504" },
  { slug: "mj-nyc", title: "Marc Jacobs x COTY", client: "COTY for Marc Jacobs", agency: "Foam Creative", category: "Event", bunny: "ef53059c-efbd-4de3-9d89-f6da36b6b4b1" },
  { slug: "doja-cat", title: "YouTube Artist Series: Doja Cat", client: "YouTube", agency: "Foam Creative", category: "YouTube series", brief: "Part of a YouTube series on its popular artists.", bunny: "3fcddfec-4908-4511-b64e-0be54ab7c1a5" },
  { slug: "olay-skinsurance", title: "Olay Skinsurance Office x Corporate Natalie", client: "Olay", agency: "Dera Lee Productions", category: "Activation", brief: "An activation and brand collab with Corporate Natalie.", bunny: "61efc22a-7180-41b2-b6ba-cd7de74acd6a",
    cuts: [{ bunny: "61efc22a-7180-41b2-b6ba-cd7de74acd6a" }, { bunny: "04dbf563-9a4d-4e50-8553-12d8bf71c3e2" }] },
  { slug: "kiko-event", title: "KIKO US Brand Launch", client: "KIKO", category: "Brand launch", brief: "KIKO's US brand launch.", bunny: "04071177-12da-40b5-83cb-728e6ae0cda0" },
  { slug: "future-at-sephora", title: "Sephora: The Future Activation", client: "Sephora", category: "Activation", brief: "An activation for Sephora.", bunny: "71b1b844-0e3d-4e5c-890b-eb88edddfca2" },
  { slug: "lactaid-taste-buds-cafe", title: "Lactaid Creamers Activation: Taste Buds Café", client: "Lactaid", agency: "Dera Lee Productions", category: "Activation", brief: "An activation for Lactaid's creamers.", bunny: "2fc28714-c69f-476b-9d04-5f61d53cc6d9",
    cuts: [{ bunny: "2fc28714-c69f-476b-9d04-5f61d53cc6d9" }, { bunny: "0bdabd8c-3150-4684-bb1a-58f3463744ad" }] },
  { slug: "pres-protein-coffee", title: "PRÉS Protein Coffee Brand Launch", client: "PRÉS", agency: "", category: "Brand launch", brief: "A brand launch, made directly with PRÉS.", bunny: "da07a455-7ee7-40aa-8d92-890465b643b3",
    cuts: [{ bunny: "da07a455-7ee7-40aa-8d92-890465b643b3" }, { bunny: "3590bbb1-0f2a-4998-b03d-faeae16cdd73" }, { bunny: "b29aee75-eb7b-407e-b142-c2774b45fbb9" }, { bunny: "40afa186-2f92-4554-92a6-6a45eea585ee" }] },
  { slug: "gstq", title: "GSTQ Fashion Runway Show", client: "GSTQ", agency: "Foam Creative", category: "Event", brief: "A fashion runway event.", bunny: "bc42dd8c-cb74-459a-9d22-650371e275bf" },
  { slug: "sephora-studio", title: "Sephora Studio Activation", client: "Sephora", category: "Activation", brief: "An activation for Sephora.", bunny: "fa4f4e3e-b937-4d0f-91cf-b3dfaec3d0a7" }

  // From the old site, waiting for videos in Bunny. Move one up into the list above once its video is uploaded.
  // Halara Pickleball Activation (goes at #3), Junaux 02, Gucci Beauty, Flecha Tequila,
  // Foam Creative Celebrating 2 Years, June Cashmere Brand Launch, Junaux 00 Brand Launch, Nike NYvNY
].map(function (p) {
  return Object.assign({
    role: "Videographer, Producer and Editor", agency: "[AGENCY]", place: "NYC", year: "",
    brief: "[One line on the brief: what the brand wanted from the moment.]",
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
  trustBrands: ["Gucci", "Sephora", "YouTube", "Marc Jacobs", "Dove", "Olay", "Guggenheim", "Halara", "Flecha Tequila", "KIKO", "Lactaid"],
  // Clients without a video on the site yet, added to the About list.
  extraClients: ["Gucci", "Halara", "Flecha Tequila"],
  // Short proof line, shown first under the headline buttons.
  trackRecord: "100+ experiential projects.",
  // One line in About, above the estimate button. Leave "" to hide.
  agencyLine: "Planning an activation or launch? See your price before you email.",
  email: "jaygocke@live.com",
  // Your Bunny Stream library's CDN hostname, like "vz-1a2b3c4d-5e6.b-cdn.net".
  // Find it in Bunny: Stream > your library > API (CDN Hostname).
  bunnyHost: "vz-0354d11a-be6.b-cdn.net",
  instagram: "james_gocke"
};
