export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Summit 2025",
    image: "/images/event1.png",
    slug: "react-summit-2025",
    location: "Amsterdam, Netherlands",
    date: "2025-06-12",
    time: "09:00",
  },
  {
    title: "JSConf Asia",
    image: "/images/event2.png",
    slug: "jsconf-asia-2025",
    location: "Singapore",
    date: "2025-08-20",
    time: "10:00",
  },
  {
    title: "HackMIT",
    image: "/images/event3.png",
    slug: "hackmit-2025",
    location: "Cambridge, MA, USA",
    date: "2025-09-14",
    time: "08:00",
  },
  {
    title: "PyCon US",
    image: "/images/event4.png",
    slug: "pycon-us-2025",
    location: "Pittsburgh, PA, USA",
    date: "2025-05-01",
    time: "09:30",
  },
  {
    title: "Google I/O",
    image: "/images/event5.png",
    slug: "google-io-2025",
    location: "Mountain View, CA, USA",
    date: "2025-05-15",
    time: "10:00",
  },
  {
    title: "DEF CON 33",
    image: "/images/event6.png",
    slug: "defcon-33",
    location: "Las Vegas, NV, USA",
    date: "2025-08-07",
    time: "11:00",
  },
];