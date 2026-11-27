// Business details used across the page. Edit here, not in components.
export const site = {
  name: "FAANG Tech Lab",
  legalName: "FAANG IT Solutions Pvt. Ltd.",
  url: "https://faangtechlab.com",
  tagline: "The Coding School",
  description:
    "FAANG Tech Lab, Guntur: live coding courses in Java, DSA, MERN, Python, AI and Cybersecurity with 100% placement assistance and a dedicated placement team.",
  phone: "+91 81794 23238",
  phoneHref: "tel:+918179423238",
  whatsapp: "918179423238",
  email: "contact@faangtechlab.com",
  address:
    "1st floor, Lakshmipuram main road, opposite Sri Patibandla Sitaramaiah High School, Guntur, Andhra Pradesh",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=FAANG+Tech+Lab+Lakshmipuram+Guntur",
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=FAANG+Tech+Lab+Guntur",
  hours: "Open every day",
  lmsUrl: "https://lms.faangtechlab.com",
  social: {
    linkedin: "",
    instagram: "",
    youtube: "",
  },
};

// Top strip. Set `show: false` when there is no batch to announce.
export const announcement = {
  show: true,
  text: "New Java Full Stack batch starts 1 December",
  highlight: "9 seats left",
  cta: "Reserve a free demo seat",
};

// Hero numbers. `sample: true` shows a small "sample" tag until you replace them with real figures.
export const stats = {
  sample: true,
  items: [
    { value: 500, suffix: "+", label: "students placed" },
    { value: 9, prefix: "₹", suffix: " LPA", label: "highest package" },
    { value: 80, suffix: "+", label: "hiring companies" },
    { value: 4.9, decimals: 1, suffix: "★", label: "Google rating" },
  ],
};

export const ceo = {
  name: "T. Naga Sai Bhavani Eswar",
  role: "CEO, FAANG Tech Lab",
  photo: "/team/naga-sai-bhavani-eswar.jpg",
  quote: "If you put in the work, we won't stop until you're placed.",
  // Vertical clip, self-hosted (540x960). Original: faangtechlab-site/CEO _ MESSAGE Video.MP4
  video: { title: "A message from our CEO", src: "/videos/ceo-message.mp4", poster: "/videos/ceo-message.jpg", vertical: true, length: "1:17" },
};

export const demoVideo = {
  title: "Java demo class",
  youtubeId: "",
  poster: "/img/f1.jpg",
  length: "12 min",
};

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
