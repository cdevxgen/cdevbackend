import { connectDB } from "../db/db.js";
import { Gallery } from "../models/gallery.model.js";

// ---------------------------------------------------------
// 1. Source Data
// ---------------------------------------------------------

const sliderHighlights = [
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899270/10_cxuflv.jpg",
    title: "Sulekere Lake",
    location: "Sulekere",
    date: "Dec 12, 2024",
    category: "Headline Event",
    desc: "Addressing over 10,000 supporters demanding change and development.",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899276/1_ncdgis.jpg",
    title: "Empowering Rural Communities",
    location: "Banasandra Village",
    date: "Dec 14, 2024",
    category: "Community",
    desc: "Listening to the voices of our farmers and elders.",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899271/5_d0agdi.jpg",
    title: "Youth for Change Rally",
    location: "Tiptur Road",
    date: "Dec 24, 2024",
    category: "Rally",
    desc: "The energy of the youth is the fuel for our future.",
  },
];

const gridGallery = [
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899274/3_vxfj2z.jpg",
    title: "Village Visit",
    location: "Doddaghatta",
    date: "Dec 15, 2024",
    category: "Visit",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899274/2_abhpat.jpg",
    title: "Press Conference",
    location: "Party Office",
    date: "Dec 16, 2024",
    category: "Media",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899273/4_labvls.jpg",
    title: "Youth Interaction",
    location: "College Grounds",
    date: "Dec 18, 2024",
    category: "Youth",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899272/papaer_dwkse3.jpg",
    title: "Newspaper Coverage",
    location: "Statewide",
    date: "Dec 20, 2024",
    category: "Press",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899271/12_o2livx.jpg",
    title: "Inauguration",
    location: "Turuvekere",
    date: "Dec 22, 2024",
    category: "Event",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899271/9_hlbxbp.jpg",
    title: "Temple Visit",
    location: "Mallaghatta",
    date: "Dec 25, 2024",
    category: "Devotional",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899270/7_yifh63.jpg",
    title: "Door-to-Door",
    location: "Ward 12",
    date: "Dec 26, 2024",
    category: "Campaign",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766899270/10_cxuflv.jpg",
    title: "Women's Meet",
    location: "Town Hall",
    date: "Dec 27, 2024",
    category: "Meeting",
  },
];

const galleryEvents = [
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861839/1_opgfpe.jpg",
    title: "Part Metting",
    location: "Turuvekere",
    date: "Dec 12, 2024",
    category: "Public Address",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861839/2_yvn51x.jpg",
    title: "KumarSwamy Sir Bday Event",
    location: "Turuvekere",
    date: "Nov , 2026",
    category: "Birthday",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861842/3_dnwiup.jpg",
    title: "Inauguration Event",
    location: "Turuvekere",
    date: "Oct 15, 2024",
    category: "Education",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861842/4_c0hagy.jpg",
    title: "Plantation with Salumaradha Thimakka",
    location: "Turuvekere",
    date: "Oct 15, 2024",
    category: "Plantation",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861839/5_w3eslo.jpg",
    title: "Event Metting",
    location: "Bangalore",
    date: "Oct 15, 2024",
    category: "Events",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861839/6_cubckt.jpg",
    title: "Eye Care free Services",
    location: "Turuvekere",
    date: "Oct 15, 2024",
    category: "EyeCare",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861840/7_vaqng3.jpg",
    title: "Event Inauguration",
    location: "Turuvekere",
    date: "Oct 15, 2024",
    category: "Events",
  },
  {
    src: "https://res.cloudinary.com/dcbmadhmo/image/upload/v1766861840/8_mwjnqi.jpg",
    title: "Free Ambulance Services",
    location: "Turuvekere",
    date: "Oct 15, 2024",
    category: "Services",
  },
];

// ---------------------------------------------------------
// 2. Transform Data
// ---------------------------------------------------------

const transformData = () => {
  return [
    ...sliderHighlights.map((item) => ({
      title: item.title,
      location: item.location,
      date: item.date,
      category: item.category,
      description: item.desc || "",
      images: [item.src],
    })),

    ...gridGallery.map((item) => ({
      title: item.title,
      location: item.location,
      date: item.date,
      category: item.category,
      description: "",
      images: [item.src],
    })),

    ...galleryEvents.map((item) => ({
      title: item.title,
      location: item.location,
      date: item.date,
      category: item.category,
      description: "",
      images: [item.src],
    })),
  ];
};

// ---------------------------------------------------------
// 3. Seed Function
// ---------------------------------------------------------

const seedGallery = async () => {
  try {
    await connectDB(); // ✅ Correct

    // Clear existing gallery
    await Gallery.deleteMany({});
    console.log("🗑️ Old Gallery Data Removed");

    const formattedData = transformData();

    await Gallery.insertMany(formattedData);

    console.log(
      `🚀 Successfully Seeded ${formattedData.length} Gallery Records`
    );

    process.exit();
  } catch (error) {
    console.error("❌ Seed Error:", error);
    process.exit(1);
  }
};

seedGallery();
