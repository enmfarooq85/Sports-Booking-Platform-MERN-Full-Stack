import {
  Dumbbell,
  CircleDot,
  Trophy,
  Waves,
  Volleyball,
  Bike,
  Search,
  CalendarCheck,
} from "lucide-react";

export const navbarlinks = [
  { label: "Home", href: "/" },
  { label: "Venues", href: "/venues" },
];

export const sportsCategories = [
  {
    title: "Football",
    description: "Premium grounds for matches, training, and casual play.",
    icon: Trophy,
  },
  {
    title: "Cricket",
    description: "Grounds, nets, and practice facilities for every level.",
    icon: CircleDot,
  },
  {
    title: "Tennis",
    description: "Find courts for casual games and serious training.",
    icon: Dumbbell,
  },
  {
    title: "Swimming",
    description: "Discover pools and swimming facilities near you.",
    icon: Waves,
  },
  {
    title: "Volleyball",
    description: "Find a court and bring your team together.",
    icon: Volleyball,
  },
  {
    title: "Cycling",
    description: "Explore spaces and routes for your next ride.",
    icon: Bike,
  },
];

export const platfromSteps = [
  {
    number: "01",
    title: "Find a venue",
    description: "Search for a sports venue that fits your game and location.",
    icon: Search,
  },
  {
    number: "02",
    title: "Pick your time",
    description: "Choose an available time slot that works for you.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Book & play",
    description: "Confirm your booking and show up ready to play.",
    icon: Trophy,
  },
];

export const testimonials = [
  {
    quote:
      "I used to call three different clubs just to find one free court on a Saturday. Now I check availability, book, and I'm on the court in under two minutes.",
    name: "Ayesha Raza",
    role: "Weekend Player",
    location: "Islamabad",
  },
  {
    quote:
      "Our five-a-side group used to fight over who'd remember to book. Now one person locks in the slot and everyone gets a reminder automatically.",
    name: "Marcus Webb",
    role: "5-a-side Captain",
    location: "Lahore",
  },
  {
    quote:
      "The real-time availability is what sold me. No more showing up to a confirmed booking that got double-booked.",
    name: "Junaid Sheikh",
    role: "Badminton Regular",
    location: "Karachi",
  },
];

export const footerLinks = {
  Platform: [
    { title: "Home", href: "/" },
    { title: "Venues", href: "/venues" },
    { title: "Sports", href: "/sports" },
    { title: "Pricing", href: "/pricing" },
  ],

  Sports: [
    { title: "Football", href: "/sports/football" },
    { title: "Cricket", href: "/sports/cricket" },
    { title: "Badminton", href: "/sports/badminton" },
    { title: "Tennis", href: "/sports/tennis" },
  ],

  Company: [
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
    { title: "Careers", href: "/careers" },
    { title: "Blog", href: "/blog" },
  ],
};

export const socialMediaLinks = [
  { title: "Instagram", href: "#" },
  { title: "Facebook", href: "#" },
  { title: "LinkedIn", href: "#" },
];
