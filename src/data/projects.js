// Data projects portfolio
// Edit data ini sesuai dengan project Anda
import picture1 from "../assets/Picture1.png";
import picture2 from "../assets/Picture2.png";
import picture3 from "../assets/Picture3.png";
import picture4 from "../assets/Picture4.png";

export const projects = [
  {
    id: 1,
    title: "Point of Sales Toko Rizqi",
    description: "Website Point of Sales untuk memudahkan usaha ritel dalam melakukan transaksi penjualan dan pembelian.",
    image: picture1, // Ganti dengan path gambar project Anda
    techStack: ["Laravel", "TailwindCSS", "Figma", "UML"],
    demoLink: "#",
    githubLink: "#",
    featured: true,
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description: "Website E-Commerce menggunakan wordpress dengan integrasi payment gateway, shipping, dan live chat.",
    image: picture2,
    techStack: ["Wordpress", "SEO"],
    demoLink: "https://satria.warunk.biz.id/",
    githubLink: "#",
    featured: true,
  },
  {
    id: 3,
    title: "First ReactJS Project",
    description: "Project pertama saya dengan ReactJS.",
    image: picture3,
    techStack: ["React", "HTML5","CSS3"],
    demoLink: "https://vite-project-three-gules.vercel.app/",
    githubLink: "https://github.com/vadchil/vite-project",
    featured: false,
  },
  {
    id: 4,
    title: "Roblox Scripting",
    description: "Lua scripting untuk exploit Roblox game bernama Gunung Akhirat.",
    image: picture4,
    techStack: ["Lua"],
    demoLink: "#",
    githubLink: "https://github.com/vadchil/gunungakhirat-robloxscript",
    featured: false,
  },
];

