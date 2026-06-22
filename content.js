/**
 * ─────────────────────────────────────────────
 *  PORTFOLIO CONTENT - edit everything here
 *  No need to touch index.html for copy changes
 * ─────────────────────────────────────────────
 */

const CONTENT = {

  /* ── NAV / IDENTITY ── */
  name: "Diya Kaveramma",
  initials: "DK",

  /* ── HERO ── */
  hero: {
    eyebrow: "Marketing Manager · Bangalore",
    headline: ["I build", "brands", "people", "remember -", "and campaigns", "that move numbers."],
    bio: "I’m Diya, a marketing manager based in Bangalore who’s spent nearly six years building Fam from the inside out - across brand, GTM, creator campaigns, partnerships, performance creative, and product launches. Most of my work starts with figuring out what only this brand can do, then making sure it shows up with the right voice, reference, and result.",
  },

  /* ── STATS (hero grid) ── */
  stats: [
    { num: "7K → 1.2M", label: "Fam Instagram growth", accent: false },
    { num: "50M+",      label: "Influencer impressions", accent: false },
    { num: "39K+",      label: "Users acquired through a single partnership", accent: false },
    { num: "6 YRS",     label: "Across brand, GTM & performance", accent: true },
  ],

  /* ── WORK - SIDE A (the hits) ── */
  sideA: [
    {
      n: "A1",
      title: "Win-Win Weekend",
      time: "4:32",
      tag: "Made Fam’s biggest cashback weekend feel like an event, not just a sale.",
      metrics: "+25% transaction value · +3% DAU",
      role: "",
      context: "Win-Win Weekend is Fam’s recurring cashback sale. The tricky part: every edition has to feel exciting without becoming just another discount weekend. It had to drive real incremental GMV, not just move normal activity into a sale window.",
      did: "I built the campaign like a countdown: hype, launch, and sustenance across social, in-app, push, WhatsApp, and email. The goal was simple: make the weekend feel like an event, and push both sides of GMV: more people transacting, and higher spend per visit.",
      results: [
        "+25% transaction value",
        "+16% transacting users",
        "+3% DAU",
      ],
      /* ── MEDIA ──────────────────────────────────────────────────────────
         To add a Vimeo video:   vimeoId: "123456789"
         To add a YouTube video: youtubeId: "dQw4w9WgXcQ"
         To add local images:    images: ["assets/win-win-weekend/WWW pre-launch hype story.PNG"]
         You can use images + a video embed together.
      ──────────────────────────────────────────────────────────────────── */
      images: [
        "assets/win-win-weekend/WWW pre-launch hype story.PNG",
        "assets/win-win-weekend/WWW pre-launch hype story 2.PNG",
      ],
      videos: [
        { youtubeId: "bDfgYmLdd2E", label: "April" },
        { youtubeId: "iB8kZt9EpP4", label: "May" },
        { youtubeId: "shbneCMUrVg", label: "June", isShort: true },
        { youtubeId: "W0eI7an4U8Q", label: "Winners Announcement" },
      ],
    },
    {
      n: "A2",
      title: "Uber × Fam",
      time: "3:18",
      tag: "Owned the entire partnership - from strategy to scripts to final rollout.",
      metrics: "39K+ users acquired · 7M+ social impressions",
      role: "",
      context: "Uber wanted sign-ups for their new Uber for Teens feature, and Fam wanted a strong partnership that was beneficial to its users.",
      did: "I owned Fam’s side of it - the relationship, strategy, and the creative. I led the work from idea to rollout: strategy, scripting, casting, direction, production, approvals, and launch planning. A big part of the job was keeping both brands aligned without sanding the idea down.",
      results: [
        "~19% of Uber for Teens’ India acquisition",
        "39K+ users acquired",
        "7M+ social impressions",
        "1M+ social engagement",
      ],
      images: [
        "assets/uber/Uber explainer carousel post/C1.jpg",
        "assets/uber/Uber explainer carousel post/C2.jpg",
        "assets/uber/Uber explainer carousel post/C3.jpg",
        "assets/uber/Uber explainer carousel post/C4.jpg",
        "assets/uber/Uber explainer carousel post/c5.jpg",
        "assets/uber/Uber explainer carousel post/C6.jpg",
      ],
      videos: [
        { youtubeId: "nW207ZxjFI8", label: "Launch Film", isShort: true },
        { youtubeId: "vVZJlYlLq6c", label: "BTS 1", isShort: true },
        { youtubeId: "0aThHy1vxNs", label: "BTS 2" },
        { youtubeId: "lYVcx9g7ad8", label: "BTS 3", isShort: true },
      ],
    },
    {
      n: "A3",
      title: "Creator Performance Ads",
      time: "2:55",
      tag: "Performance creatives with India’s biggest creators - Samay Raina, Tanmay Bhat, Tarini Shah, & more.",
      metrics: "Installs & awareness at scale",
      role: "",
      context: "Position FamApp, previously FamPay, as the most rewarding payments app available only for teens. Everybody wants to get in on it, but not everyone can. These had to work as paid ads - driving installs and awareness for FamApp and the FamCard.",
      did: "I owned the work end to end: ideation, scripting, and performance cuts. We treated hooks and formats like variables - testing what held attention and doubling down on what worked.",
      results: [
        "~25% bump in app installs",
      ],
      videos: [
        { youtubeId: "kJbIG5B-98c", label: "Aryan Kataria" },
        { youtubeId: "dW0V-bjyjZw", label: "Samay Raina" },
        { youtubeId: "Uzidq6lp9zk", label: "Saloni Gaur" },
        { youtubeId: "-Oaq6jtt7dY", label: "Tarini Shah", isShort: true },
        { youtubeId: "IGYuEbpO9Kw", label: "Saurabh Ghadge" },
      ],
    },
    {
      n: "A4",
      title: "UPI 2.0 - Full-Funnel GTM",
      time: "5:07",
      tag: "Made a technical UPI update feel like a full brand shift.",
      metrics: "16.5M+ impressions · 318K+ engagement",
      role: "",
      context: "UPI 2.0 meant Fam could move beyond being seen as a teen payments app. But bank-account linking is a technical feature, and technical features do not automatically feel exciting. The job was to turn it into a launch moment that made Fam feel like the payments app people could keep growing with.",
      did: "I led a full-funnel GTM across teasers, launch, and sustenance. We built intrigue first, used the launch film as the main reveal, and kept the follow-through clear across social and product touchpoints so the update landed as more than a feature announcement.",
      results: [
        "16.5M+ impressions",
        "318K+ engagement",
      ],
      images: [
        "assets/upi-2.0/Hype carousel/1.png",
        "assets/upi-2.0/Hype carousel/2.png",
        "assets/upi-2.0/Hype carousel/3.png",
        "assets/upi-2.0/Hype carousel/4 II.png",
      ],
      videos: [
        { youtubeId: "yh22oDkNM4A", label: "Launch Film", isShort: true },
        { youtubeId: "AecPn6iEO3g", label: "Explainer" },
        { youtubeId: "Ets6doknd4E", label: "Hype 1", isShort: true },
        { youtubeId: "JB-vBldRYw4", label: "Hype 2", isShort: true },
        { youtubeId: "kJvyTvN3AZo", label: "Hype 3", isShort: true },
      ],
    },
    {
      n: "A5",
      title: "Fam Recap",
      time: "3:33",
      tag: "Turned user data into a recap people actually wanted to share.",
      metrics: "51% share rate · 4,467 new users referred",
      role: "",
      context: "Fam Recap is Fam’s annual user wrapped. The brief was not just to show people their data, but to make it feel personal enough to share and useful enough to bring new users in.",
      did: "I shaped the narrative end to end: picked the data points, built the flow, set the theme and visual direction, and wrote the copy. The goal was to make the recap feel less like a dashboard and more like a little mirror of how people used Fam.",
      results: [
        "51% of viewers shared their Recap",
        "4,467 new users joined via referrals",
      ],
      images: [
        "assets/recap/story-1.png",
        "assets/recap/story-2.png",
        "assets/recap/story-6.png",
        "assets/recap/story-7.png",
        "assets/recap/story-12.png",
        "assets/recap/story-19.png",
      ],
    },
  ],

  /* ── WORK - SIDE B (bonus tracks) ── */
  sideB: [
    {
      n: "B1",
      title: "Fam 2.0 - Launch Film",
      time: "2:30",
      tag: "Co-led the idea and script for Fam 2.0’s launch film, turning an app redesign into a clear, energetic product story.",
      links: [{ label: "Watch the film", url: "https://www.instagram.com/reel/DT2sT4iEbjz/" }],
    },
    {
      n: "B2",
      title: "April Fools Campaigns",
      time: "2:00",
      tag: "Fake features that landed a little too well. Nearly 2M+ impressions, plus people asking us to make them real.",
      metrics: "~2M+ impressions",
      links: [
        { label: '"Only Fam"', url: "https://www.instagram.com/reel/DWlP44QkpUK/" },
        { label: '"Udhaar Pay"', url: "https://www.instagram.com/reel/C5OJQEitsnX/" },
      ],
    },
    {
      n: "B3",
      title: "Product Explainers - On Camera",
      time: "3:18",
      tag: "Product explainers I ideated, shaped, and narrated to dive deep into product features and updates.",
      links: [
        { label: "Explainer 1", url: "https://www.instagram.com/reel/DBlzEtFSXg6/" },
        { label: "Explainer 2", url: "https://www.instagram.com/reel/DMSppwASnTN/" },
        { label: "Explainer 3", url: "https://www.instagram.com/reel/DVYqiCMEfJq/" },
        { label: "Voiceover", url: "https://www.instagram.com/reel/DPlxlREknyP/" },
        { label: "Explainer 4", url: "https://www.instagram.com/reel/C3psC5sSLE0/" },
      ],
    },
    {
      n: "B4",
      title: "Diwali Kaju Katli Hunt",
      time: "3:33",
      tag: "A Diwali in-app hunt where we made users hunt for hidden kaju katlis across the app to claim daily rewards. Very silly, very seasonal, very Fam.",
      metrics: "4,000+ users found kaju katlis · Avg. time spent on the app rose from 1.1 to 1.3 min",
      results: [
        "4,000+ users found kaju katlis",
        "Avg. time spent rose from 1.1 to 1.3 min",
      ],
      images: [
        "assets/diwali-kaju-katli/hidden-1.png",
        "assets/diwali-kaju-katli/hidden-2.png",
        "assets/diwali-kaju-katli/found.png",
      ],
    },
    {
      n: "B5",
      title: "FamTV YouTube",
      time: "5:07",
      tag: "Built FamTV YouTube from a blank page into a real entertainment channel - IPs, casting, production coordination, publishing, and analysis.",
      metrics: "7M+ impressions in the first week of launch",
      videos: [
        { youtubeId: "2gIeOilZRSM", label: "HawwTakes IP", isShort: true },
        { youtubeId: "e6H3zp5QeDw", label: "Challenges IP", isShort: true },
        { youtubeId: "gA4YtCdPRm4", label: "Fake Podcast IP", isShort: true },
      ],
    },
  ],

  /* ── OFF THE RECORD ── */
  offRecord: {
    heading: "Off the Record",
    bio: "When I’m not building campaigns, I’m usually making music, baking, cooking for people, or watching horror movies like they are research. Different instruments, same instinct.",
    polaroidCaption: "me, off the record",
    polaroids: [
      { src: "assets/offrecord/polaroid-reach.jpg", caption: "This is real" },
      { src: "assets/offrecord/polaroid-donut.jpg", caption: "This is me" },
    ],

    /* PINBOARD PHOTOS (index-v2.html) — add 5 personal photos here.
       Drop image files into assets/offrecord/ then fill in the src paths. */
    photos: [
      { src: "assets/offrecord/photo-reach.jpg",   caption: "fam era"         },
      { src: "assets/offrecord/photo-flowers.jpg",  caption: "flowers for me"  },
      { src: "assets/offrecord/photo-retro.jpg",    caption: "retro mode"      },
      { src: "assets/offrecord/photo-blazer.jpg",   caption: "the serious one" },
      { src: "assets/offrecord/photo-donut.jpg",    caption: "very important"  },
    ],

    womsical: {
      title: "Womsical",
      label: "Singer-songwriters · acoustic duo",
      body: "I’m one half of Womsical, a two-piece acoustic duo with my best friend. We write songs and gig around Bangalore - honing a dream we’ve both shared since we were 11.",
      instagramUrl: "https://www.instagram.com/womsical?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      bullets: [],
      tags: [],
      /* PHOTOS: { src, orient: "portrait"|"landscape", slot: "left-tall"|"top-wide"|"mid-left"|"mid-right" } */
      photos: [
        { src: "assets/womsical/field-guitar.jpg", orient: "landscape", slot: "top-wide" },
        { src: "Womsical assets/Womsical pictures/DSC08866__DSC08866 copy.JPG", orient: "portrait" },
        { src: "assets/womsical/grass-laugh.jpg", orient: "portrait" },
        { src: "assets/womsical/bed-monopoly.jpg", orient: "portrait" },
      ],
      videos: [
        { src: "Womsical assets/Womsical videos/website 2 .mp4",  label: "Womsical 01" },
        { src: "Womsical assets/Womsical videos/website 4.mp4",   label: "Womsical 02" },
        { src: "Womsical assets/Womsical videos/website 5.mp4",   label: "Womsical 03" },
        { src: "Womsical assets/Womsical videos/website 12.mp4",  label: "Womsical 04" },
        { src: "Womsical assets/Womsical videos/website 6.mp4",   label: "Womsical 05" },
      ],
    },

    music: {
      title: "In the Kitchen",
      body: "Baking scratches the precision part of my brain, cooking scratches the chaos part, and both usually end with me trying to explain complex culinary terms to the friends I get to share it with.",
      tags: [],
    },

    reading: {
      title: "Horror Buff",
      body: "Slashers, ghosts, found footage, psychological dread? Count me in! I love how horror can do so much with timing, restraint, and sound. It’s all fun and games until I’m home alone though...",
      tags: [],
    },
  },

  /* ── CONTACT ── */
  contact: {
    heading: "Hop on the next track?",
    bio: "Open to marketing manager roles and interesting collaborations!",
    email: "diyakaver@gmail.com",
    phone: "94828 94858",
    location: "Bangalore, Karnataka",
    /* RESUME: set to "assets/diya-resume.pdf" when ready */
    resumeUrl: "https://drive.google.com/file/d/1TwJgffu3PAXcLb0awUCnMvLbLnjpoC9q/view?usp=sharing",
  },

  /* ── SPOTIFY PLAYLIST ── */
  /* To enable: paste the Spotify embed src URL below.
     Steps: Spotify → playlist → ··· → Share → Embed playlist → copy src URL
     Example: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO?utm_source=generator"
  */
  spotifyEmbedUrl: "",

  /* ── HEADSHOT (vinyl label) ── */
  /* Set to e.g. "assets/headshot.jpg" */
  headshot: "",

};
