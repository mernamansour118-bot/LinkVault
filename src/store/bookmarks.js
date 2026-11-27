import reactImage from "../assets/bookmarks/react.png";
import tailwindImage from "../assets/bookmarks/tailwind.png";
export const bookmarks = [
  {
    id: 1,
    title: "React – The Library for Web and Native User Interfaces",
    domain: "react.dev",
    category: "Frontend & React",
    description:
      "React lets you build user interfaces out of individual pieces called components.",
    url: "https://react.dev",
    image: reactImage,
    isFavorite: true,
  },
  {
    id: 2,
    title: "Tailwind CSS - Rapidly build modern websites without ever leaving your HTML",
    domain: "tailwindcss.com",
    category: "Frontend & React",
    description:
      "A utility-first CSS framework packed with classes like flex, pt-4, text-center and rotate-90.",
    url: "https://tailwindcss.com",
    image: tailwindImage,
    isFavorite: true,
  },
  {
    id: 3,
    title: "Vite | Next Generation Frontend Tooling",
    domain: "vite.dev",
    category: "Frontend & React",
    description:
      "Instant server start, lightning fast HMR, and rich features for modern web projects.",
    url: "https://vite.dev",
    image: "",
    isFavorite: false,
  },
  {
    id: 4,
    title: "Lucide Icons",
    domain: "lucide.dev",
    category: "Frontend & React",
    description:
      "Beautiful & consistent icon toolkit made by the community. Open-source and lightweight.",
    url: "https://lucide.dev",
    image: "",
    isFavorite: false,
  },
  {
    id: 5,
    title: "OpenAI Platform Documentation",
    domain: "platform.openai.com",
    category: "AI & Tools",
    description:
      "Explore developer resources, tutorials, API docs, and dynamic examples to get the most out of OpenAI.",
    url: "https://platform.openai.com/docs",
    image: "",
    isFavorite: true,
  },
  {
    id: 6,
    title: "Hugging Face – Models",
    domain: "huggingface.co",
    category: "AI & Tools",
    description:
      "Discover, download, and test thousands of open-source machine learning models and datasets.",
    url: "https://huggingface.co",
    image: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
    isFavorite: false,
  },
  {
    id: 7,
    title: "Patterns of Distributed Systems",
    domain: "martinfowler.com",
    category: "Reading List",
    description:
      "A catalog of common architectural patterns for building reliable distributed systems.",
    url: "https://martinfowler.com/articles/patterns-of-distributed-systems/",
    image: "",
    isFavorite: false,
  },
];