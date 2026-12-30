/* Your projects. Edit this list to change the site.
   Fields:
     slug     - used in the link, like jgocke.com/#/live-from-sephora
     title    - shown in the grid and the titles list
     client, category ("Activation" | "Event" | "Launch" | "Social"), role, agency, place, year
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
  { slug: "live-from-sephora", title: "Live from Sephora", client: "Sephora", category: "Activation" },
  { slug: "halara-pickleball", title: "Halara Pickleball Activation", client: "Halara", category: "Activation" },
  { slug: "guggenheim-roze-traore", title: "Guggenheim Exhibition: Roze Traore", client: "Guggenheim", category: "Event" },
  { slug: "youtube-tyla-album", title: "YouTube: Tyla Album Release Party", client: "YouTube", category: "Event" },
  { slug: "junaux-02", title: "Junaux 02", client: "Junaux", category: "Launch" },
  { slug: "f1-academy-sephora", title: "F1 Academy x Sephora", client: "Sephora", category: "Activation" },
  { slug: "gucci-beauty", title: "Gucci Beauty", client: "Gucci Beauty", category: "Activation" },
  { slug: "flecha-tequila", title: "Flecha Tequila", client: "Flecha Tequila", category: "Launch" },
  { slug: "future-at-sephora", title: "The Future at Sephora", client: "Sephora", category: "Activation" },
  { slug: "foam-creative-2-years", title: "Foam Creative Celebrating 2 Years", client: "Foam Creative", category: "Event" },
  { slug: "june-cashmere", title: "June Cashmere Brand Launch", client: "June Cashmere", category: "Launch" },
  { slug: "junaux-00", title: "Junaux 00 Brand Launch", client: "Junaux", category: "Launch" },
  { slug: "nike-nyvny", title: "Nike NYvNY", client: "Nike", category: "Social", role: "Editor" }
].map(function (p) {
  return Object.assign({
    role: "[ROLE]", agency: "[AGENCY]", place: "[CITY]", year: "[YEAR]",
    brief: "[One line on the brief: what the brand wanted from the moment.]",
    result: "[RESULT]", bunny: "", poster: "", preview: "", video: "", cuts: []
  }, p);
});

window.SITE = {
  name: "James Gocke",
  tagline: "DP // Editor",
  headline: "Brand moments, cut for the feed.",
  about: "[Two lines about you: where you're based, what you shoot, and who you shoot for.]",
  email: "jaygocke@live.com",
  // Your Bunny Stream library's CDN hostname, like "vz-1a2b3c4d-5e6.b-cdn.net".
  // Find it in Bunny: Stream > your library > API (CDN Hostname).
  bunnyHost: "",
  instagram: "james_gocke"
};
