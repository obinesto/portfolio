import photoOne from "@/assets/images/about/about-1.jpg";
import photoTwo from "@/assets/images/about/about-2.jpg";
import photoThree from "@/assets/images/about/about-3.jpg";
import photoFour from "@/assets/images/about/about-4.jpg";
import photoFive from "@/assets/images/about/about-5.jpg";

export const photos = [
  { image: photoOne, alt: "Cyprian Obi", position: "50% 45%" },
  {
    image: photoTwo,
    alt: "Cyprian listening during a working session",
    position: "65% 45%",
  },
  {
    image: photoThree,
    alt: "Cyprian working on his laptop",
    position: "38% 45%",
  },
  {
    image: photoFour,
    alt: "Cyprian discussing work with a fellow developer",
    position: "65% 45%",
  },
  {
    image: photoFive,
    alt: "Cyprian working on his laptop",
    position: "33% 45%",
  },
];

export const heroData = {
  firstName: "Cyprian",
  lastName: "Obi",
  role: "Full Stack Engineer / Nigeria",
  intro: "A curious mind. A practical approach.",
  headline: [
    { text: "I transform", accent: false },
    { text: "ideas into", accent: false },
    { text: "useful products.", accent: true },
  ],
  description: "I’m Cyprian, a Full Stack Engineer. I turn complex requirements into useful products and keep improving them afterwards.",
  resume: "/resume/download",
  principles: ["New ideas, made real", "Existing products, made better", "Thoughtful engineering"],
};
