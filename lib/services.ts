export type ServiceSection = {
  heading: string;
  body: string;
};

export type StudioService = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections: readonly ServiceSection[];
  features: readonly string[];
  relatedResourceSlugs: readonly string[];
};

export const studioServices = [
  {
    slug: "studio-hire",
    title: "Professional studio hire in Gqeberha | Port Elizabeth.",
    seoTitle: "Studio Hire Rates & Facilities in Gqeberha",
    description:
      "Compare R2,500 half-day and R4,500 full-day studio hire in Fairview, Gqeberha. See session times, facilities and what to include in your quote request.",
    eyebrow: "Studio hire",
    intro:
      "Hire our private studio in Fairview, Gqeberha (Port Elizabeth) for photography, film, interviews and podcasts. A four-hour session costs R2,500 and a ten-hour day costs R4,500. Gear and crew are quoted separately.",
    sections: [
      {
        heading: "120 m² across two floors",
        body: "Studio GQ has 60 m² downstairs and 60 m² upstairs. Send us your widest shot, crew size and equipment list so we can check how your setup will fit. Visits are by appointment.",
      },
      {
        heading: "Keep preparation close to set",
        body: "On-site hair, makeup and wardrobe facilities give talent a dedicated place to prepare while remaining close to the studio. This helps the day move between preparation and capture without separating the working team.",
      },
      {
        heading: "Choose your session",
        body: "Book a morning from 08:00 to 12:00 or an afternoon from 13:00 to 17:00. For several setups, ask about a ten-hour day. Allow time for loading in, lighting and packing up. We confirm your dates and inclusions in writing.",
      },
    ],
    features: [
      "Half day · 4 hours · R2,500",
      "Full day · 10 hours · R4,500",
      "On-site hair, makeup and wardrobe facilities",
      "120 m² in total · 60 m² downstairs and 60 m² upstairs",
      "Equipment and crew quoted separately",
      "Fairview, Gqeberha · visits by appointment",
    ],
    relatedResourceSlugs: [
      "half-day-vs-full-day-studio-hire",
      "studio-production-day-checklist",
      "infinity-curve-shooting-guide",
    ],
  },
  {
    slug: "photography-film",
    title: "Film, video and photography studio in Gqeberha | Port Elizabeth.",
    seoTitle: "Film & Photography Studio Hire in Gqeberha",
    description:
      "A purpose-built film studio, video studio and photography studio in Gqeberha | Port Elizabeth, Eastern Cape, with adaptable spaces and production support.",
    eyebrow: "Film & photography",
    intro:
      "Build stills and motion work in one purpose-built creative environment. Studio GQ supports film, video, videography, photography, interviews and digital content in Gqeberha | Port Elizabeth, with specialist facilities and support arranged around the needs of each Eastern Cape production.",
    sections: [
      {
        heading: "Plan the space around the image",
        body: "Portrait, product, interview and motion setups all place different demands on framing, lighting and movement. Flexible layouts allow the production to organise the studio around the intended result rather than force every shoot into the same format.",
      },
      {
        heading: "Shape a consistent lighting approach",
        body: "Professional lighting and grip equipment is available on-site, while stands, modifiers and production accessories can be considered around the working lighting plan. Availability can vary, so include the intended setup and equipment list with the enquiry.",
      },
      {
        heading: "Add support where the production needs it",
        body: "Experienced crew and production support can be discussed around the scale and requirements of the job. Note any roles or assistance you need so these can be considered before the shoot.",
      },
    ],
    features: [
      "Purpose-built space for film, photography and content production",
      "Flexible studio layouts",
      "Infinity curve and greenscreen studio facilities",
      "Professional lighting and grip equipment available on-site",
      "Working selection of stands for lights, modifiers and production accessories",
      "Experienced crew and production support available for discussion",
    ],
    relatedResourceSlugs: [
      "studio-lighting-basics",
      "stills-vs-video-lighting",
      "greenscreen-shoot-preparation",
    ],
  },
  {
    slug: "podcast-studio",
    title: "Podcast studio in Gqeberha | Port Elizabeth.",
    seoTitle: "Podcast & Interview Studio in Gqeberha",
    description:
      "Record podcasts, filmed interviews and spoken-word content in an acoustically treated studio in Gqeberha | Port Elizabeth, Eastern Cape.",
    eyebrow: "Podcast & audio",
    intro:
      "Record a podcast or film an interview in our acoustically treated space in Fairview, Gqeberha (Port Elizabeth). Share your speaker count and whether you need audio only or a filmed conversation so we can plan the setup and quote for equipment.",
    sections: [
      {
        heading: "Give the conversation a suitable space",
        body: "A podcast setup should keep speakers comfortable while protecting clear microphone positions and useful camera angles. Tell the team how many people will be recorded and whether the session is audio-only or filmed so the requirements can be discussed together.",
      },
      {
        heading: "Bring audio and picture into one plan",
        body: "For a filmed interview, tell us whether you want both guests in one frame or a separate angle for each speaker. Let us know if you are bringing your own cameras and microphones or need the studio team to quote for them.",
      },
      {
        heading: "Confirm what the recording needs",
        body: "Equipment and support can vary by production. Include the intended format, speaker count, recording approach and any crew assistance in the enquiry so the team can confirm the available package.",
      },
    ],
    features: [
      "Acoustically treated podcast space",
      "Suitable for podcasts, interviews and spoken-word formats",
      "Podcast equipment support",
      "Audio resources for interviews, dialogue and selected content formats",
      "Flexible layouts for creative production requirements",
      "Production support available for discussion",
    ],
    relatedResourceSlugs: [
      "podcast-studio-setup-guide",
      "clean-interview-sound",
      "studio-production-day-checklist",
    ],
  },
  {
    slug: "greenscreen-infinity-curve",
    title: "Greenscreen and infinity curve studio in Gqeberha | Port Elizabeth.",
    seoTitle: "Greenscreen & Infinity Curve Studio in Gqeberha",
    description:
      "Shoot film, video, photography and digital content in a greenscreen studio or on a seamless infinity curve in Gqeberha | Port Elizabeth, Eastern Cape.",
    eyebrow: "Specialist spaces",
    intro:
      "Create clean studio frames on a seamless infinity curve or prepare composited work in the Studio GQ greenscreen studio. Both facilities give film, video, photography and digital-content productions in Gqeberha | Port Elizabeth a controlled starting point for the final image.",
    sections: [
      {
        heading: "A seamless base for clean frames",
        body: "The infinity curve creates a continuous transition between the floor and background for portraits, motion and other studio work. Plan the intended background tone, widest frame and movement area before finalising the setup.",
      },
      {
        heading: "Prepare greenscreen work for the final composite",
        body: "The greenscreen setup supports film, video and digital content. Share the intended background, framing and subject movement early so wardrobe, lighting and practical production needs can be planned with the final result in mind.",
      },
      {
        heading: "Build the rest of the setup around the shot",
        body: "Lighting, grip, stands and production assistance can be discussed alongside the chosen studio facility. Send a working equipment list so Studio GQ can confirm what is available and identify any additional hire requirements.",
      },
    ],
    features: [
      "Seamless infinity curve",
      "Greenscreen studio setup",
      "Suitable for film, video, photography and digital content",
      "Flexible shooting layouts",
      "Lighting, grip and stands may be available",
      "Production assistance arranged around the needs of the brief",
    ],
    relatedResourceSlugs: [
      "greenscreen-shoot-preparation",
      "infinity-curve-shooting-guide",
      "studio-lighting-basics",
    ],
  },
  {
    slug: "equipment-production-support",
    title: "Studio equipment and production support in the Eastern Cape.",
    seoTitle: "Studio Equipment & Production Support Eastern Cape",
    description:
      "Plan lighting, grip, stands, backdrops, audio and production support for film, video and photography shoots in Gqeberha | Port Elizabeth, Eastern Cape.",
    eyebrow: "Equipment & support",
    intro:
      "Build the working package around the production rather than choosing equipment in isolation. Studio GQ can confirm available lighting, grip, stands, backdrops, audio and podcast equipment, then discuss additional hire or production support for work in Gqeberha | Port Elizabeth and across the Eastern Cape.",
    sections: [
      {
        heading: "Start with the shot and working list",
        body: "Portrait, product, interview and motion work each require a different combination of control, support and capture equipment. Share the intended result and a working equipment list early so availability can be checked before the production day.",
      },
      {
        heading: "Cover lighting, audio and the set",
        body: "Available categories may include lighting, grip, stands, backdrops, audio resources and podcast equipment. Final equipment and facilities are confirmed for each booking rather than assumed as standard inclusions.",
      },
      {
        heading: "Add people and support where needed",
        body: "Experienced crew and production support can be discussed around the scale of the job. Note the required roles, practical assistance and specialist requests in the enquiry so they can be planned and quoted separately where applicable.",
      },
    ],
    features: [
      "Flexible lighting options for portrait, product, interview and motion setups",
      "Grip equipment for shaping, controlling and supporting a lighting plan",
      "Working selection of stands for lights, modifiers and production accessories",
      "Backdrop options for different looks and capture requirements",
      "Audio and podcast equipment support",
      "Experienced crew and production support available for discussion",
    ],
    relatedResourceSlugs: [
      "studio-lighting-basics",
      "stills-vs-video-lighting",
      "studio-production-day-checklist",
    ],
  },
] as const satisfies readonly StudioService[];

export function getStudioService(slug: string): StudioService | undefined {
  return studioServices.find((service) => service.slug === slug);
}
