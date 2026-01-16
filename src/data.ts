import { Product } from './types';

export const products: Product[] = [
  {
    id: 1,
    title: "CMF by Nothing",
    price: "17,999",
    colors: [
      {
        code: "black",
        img: "/img/air.png",
      },
      {
        code: "darkblue",
        img: "/img/air2.png",
      },
    ],
  },
  {
    id: 2,
    title: "Phone (2)",
    price: "149",
    colors: [
      {
        code: "lightgray",
        img: "/img/jordan.png",
      },
      {
        code: "green",
        img: "/img/jordan2.png",
      },
    ],
  },
  {
    id: 3,
    title: "Ear (2)",
    price: "109",
    colors: [
      {
        code: "lightgray",
        img: "/img/blazer.png",
      },
      {
        code: "green",
        img: "/img/blazer2.png",
      },
    ],
  },
  {
    id: 4,
    title: "Power (45W)",
    price: "129",
    colors: [
      {
        code: "black",
        img: "/img/crater.png",
      },
      {
        code: "lightgray",
        img: "/img/crater2.png",
      },
    ],
  },
  {
    id: 5,
    title: "Cable (c-c)",
    price: "99",
    colors: [
      {
        code: "gray",
        img: "/img/hippie.png",
      },
      {
        code: "black",
        img: "/img/hippie2.png",
      },
    ],
  },
];

export const navItems = [
  { title: "CMF by Nothing" },
  { title: "Phone (2)" },
  { title: "Ear (2)" },
  { title: "Power (45W)" },
  { title: "Cable (c-c)" },
];

export const features = [
  {
    icon: "/img/shipping.png",
    title: "FREE SHIPPING",
    description: "Free worldwide shipping on all orders."
  },
  {
    icon: "/img/return.png",
    title: "7 DAYS RETURN",
    description: "7 days return policy."
  },
  {
    icon: "/img/gift.png",
    title: "GIFT CARDS",
    description: "Buy gift cards and use coupons for instant discounts"
  },
  {
    icon: "/img/contact.png",
    title: "CONTACT US!",
    description: "24/7 available."
  }
];

export const galleryItems = [
  {
    image: "https://www.lowyat.net/wp-content/uploads/2024/03/nothing_CMF-Buds-Neckband-Pro-launch-8-1024x1024.jpg",
    title: "Adaptive Brilliance in every beat"
  },
  {
    image: "https://www.thephonetalks.com/wp-content/uploads/2023/07/Nothing-Phone-2.jpg",
    title: "The Nothing Phone: Where innovation meets elegance"
  },
  {
    image: "https://cdn.shopify.com/s/files/1/0094/2252/files/1_f7c66f29-bcc1-48c6-b8be-31c43642b3e3.jpg?v=1679495480",
    title: "Noise out, Music in"
  }
];

export const newSeasonItems = [
  {
    image: "https://unboxedmagazine.com/wp-content/uploads/2022/07/1_b97f030e-d21d-40cd-918c-1fb45d801ece_1901x-1.jpg",
    title: "",
    buttonText: ""
  },
  {
    image: "",
    title: "The CMF Phone 1",
    buttonText: "CHOOSE YOUR STYLE"
  },
  {
    image: "http://intl.cmf.tech/cdn/shop/articles/CMF_Product_Group_Shot_33609486-ecb9-45ef-9053-0f631c02694f.jpg?v=1697790401",
    title: "",
    buttonText: ""
  }
];

export const footerSections = [
  {
    title: "About Us",
    items: ["Company", "Contact", "Careers", "Affiliates", "Stores"]
  },
  {
    title: "Useful Links",
    items: ["Support", "Refund", "FAQ", "Feedback", "Stories"]
  },
  {
    title: "Products",
    items: ["CMF by Nothing", "Phone (2)", "Ear (2)", "Power (45W)", "Cable (c-c)"]
  }
];

export const paymentMethods = [
  "/img/visa.png",
  "/img/master.png"
];

export const socialIcons = [
  "/img/facebook.png",
  "/img/twitter.png", 
  "/img/instagram.png",
  "/img/whatsapp.png"
];