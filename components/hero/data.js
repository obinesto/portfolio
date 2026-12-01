import { images } from "@/assets/generated/media.mjs";

const photoOne = images["about/about-1"];
const photoTwo = images["about/about-2"];
const photoThree = images["about/about-3"];
const photoFour = images["about/about-4"];
const photoFive = images["about/about-5"];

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
