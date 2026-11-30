export type Typology = "Architettura" | "Interior Design" | "Residenziale" | "Commerciale" | "Altro" | "Opere Pubbliche";
export type ProjectStatus = "In corso" | "Progetti" | "Realizzato";
export type TeamMemberType = "Studio" | "Designer" | "Partner";

export interface SanityImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  alt?: string;
  caption?: string;
}

export interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  location: string;
  year: number;
  area?: number;
  typology: Typology[];
  status: ProjectStatus;
  concept?: string;
  projectTeam?: string;
  photographer?: string;
  rendering?: string;
  description?: unknown; // PortableText
  heroImage?: SanityImage;
  gallery?: SanityImage[];
  featured?: boolean;
  coverImage?: SanityImage;
  coverImageUrl?: string;
  hoverImage?: SanityImage;
  hoverImageUrl?: string;
  teamMembers?: TeamMember[];
  subtitle?: string;
}

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  photo?: SanityImage;
  bio?: unknown; // PortableText
  type: TeamMemberType;
}

export type EventType = "News" | "Evento";

export interface Event {
  _id: string;
  title: string;
  slug: { current: string };
  type?: EventType;
  date?: string;
  coverImage?: SanityImage;
  coverImageUrl?: string;
  location?: string;
  area?: string;
  timeline?: string;
  typology?: string;
  description?: unknown; // PortableText (intro)
  body?: unknown;        // PortableText (body)
  gallery?: (SanityImage & { url?: string })[];
}

export interface HomeNavLink {
  href: string;
  label: string;
  image: SanityImage & { url?: string };
  flexGrow?: number;
  mobileHeight?: number;
}

export interface Home {
  // Hero section
  heroTitleMain?:     string;  // "yas-arc"
  heroSubtitleLeft?:  unknown; // PortableText "Studio architettura e design"
  heroSubtitleRight?: string;  // "Apulian inspiration guide"
  heroAddress?:       unknown; // PortableText (Via Dè Gracchi, 47, ecc.)
  // Descrizione section
  introDescription?:  unknown; // PortableText
  bodyLeft?:          unknown; // PortableText
  bodyRight?:         unknown; // PortableText
  // Progetti section
  progettiDescription?: unknown; // PortableText
  // Studio section
  studioDescription?: unknown; // PortableText
  studioImage?:       SanityImage & { url?: string };
  // Slider & Nav Links
  sliderImages?:      (SanityImage & { url?: string })[];
  navLinks?:          HomeNavLink[];
}

export interface Studio {
  description?:         unknown; // PortableText
  spaziDescription?:    unknown; // PortableText
  teamDescription?:     unknown; // PortableText
  progettiDescription?: unknown; // PortableText
  heroImage?:           SanityImage;
  teamPortrait?:        SanityImage;
  spaziImages?:         SanityImage[];
}

export interface TeamIntro {
  _id: string;
  text?: unknown; // PortableText
}

export interface ProgettiIntro {
  _id: string;
  text?: unknown; // PortableText
}
