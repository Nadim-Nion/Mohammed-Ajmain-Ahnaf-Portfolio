import tree from "./assets/videos/tree-plantation.mp4";
import treePoster from "./assets/videos/tree-plantation.webp";
import flood from "./assets/videos/flood-victim-relief.mp4";
import floodPoster from "./assets/videos/flood-victim-relief.webp";
import { photos } from "./data";
const media = import.meta.glob<string>("./assets/events/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});
const picture = (id: number, caption: string) => [
  media["./assets/events/" + id + ".jpg"],
  caption,
];
export const events = [
  {
    title: "Winter clothing distribution",
    category: "Relief",
    copy: "Warm clothing was collected and sorted for people who needed extra layers during winter.",
    images: [
      picture(8, "Clothing sorted for the winter drive"),
      picture(7, "Folded warm clothes ready for distribution"),
    ],
  },
  {
    title: "Tree planting in Dhaka and Gazipur",
    category: "Environment",
    copy: "Our tree planting work took place in Dhaka and Gazipur. In Kaliganj, Gazipur, we planted 15 neem trees.",
    clip: {
      src: tree,
      poster: treePoster,
      title: "15 neem trees in Kaliganj",
      location: "Gazipur",
      duration: "0:35",
    },
    images: [
      picture(42, "Planting a tree beside the road"),
      picture(21, "Saplings laid out for planting"),
      picture(16, "Watering a newly planted tree"),
      picture(22, "Young trees in an open field"),
      picture(9, "Protective mesh around saplings"),
      picture(39, "Students working beside the road"),
      picture(14, "Setting a support beside a tree"),
      picture(15, "Tending a young tree"),
      picture(17, "Watering a sapling"),
      picture(19, "A sapling with its roots wrapped"),
      picture(20, "A row of young trees"),
      picture(41, "Securing a support stake"),
      picture(44, "Preparing the planting site"),
      picture(11, "A young tree supported by a stake"),
      picture(12, "New leaves on a sapling"),
      picture(13, "A growing sapling"),
    ],
  },
  {
    title: "Flood relief distribution",
    category: "Relief",
    copy: "We delivered relief supplies for flood-affected families to the collection centre run by the Anti-Discrimination Student Movement (বৈষম্যবিরোধী ছাত্র আন্দোলন) at the University of Dhaka gymnasium.",
    clip: {
      src: flood,
      poster: floodPoster,
      title: "Flood relief drop-off",
      location: "University of Dhaka gymnasium",
      duration: "0:03",
    },
    images: [
      picture(27, "Loading supplies for transport"),
      picture(29, "Bottled water packed with relief supplies"),
      picture(28, "Volunteers with the packed supplies"),
    ],
  },
  {
    title: "Clothing donations at TSC",
    category: "Relief",
    copy: "Clothes for families affected by flooding were donated through the collection drive organized by বৈষম্যবিরোধী ছাত্র আন্দোলন at the University of Dhaka’s Teacher–Student Centre (TSC).",
    images: [
      picture(31, "Folded clothing collected for donation"),
      picture(25, "Collected supplies at the relief centre"),
      picture(26, "Volunteers at the collection point"),
      picture(24, "Students holding the Bangladesh flag"),
    ],
  },
  {
    title: "Environmental cleanup",
    category: "Environment",
    copy: "The environmental cleaning program focused on everyday litter, including plastic wrappers and discarded packaging. Volunteers gathered the waste in bags for disposal.",
    images: [
      picture(34, "Emptying a basket of litter into a collection bag"),
      picture(32, "A filled collection bag"),
      picture(33, "Discarded packaging collected during the cleanup"),
      picture(35, "Collecting small pieces of litter"),
    ],
  },
  {
    title: "Cleaning operation",
    category: "Environment",
    copy: "Volunteers worked together on a street cleanup, wearing gloves and collecting roadside litter by hand.",
    images: [
      picture(52, "Volunteers collecting waste at the roadside"),
      picture(54, "Picking up debris beside the pavement"),
      picture(51, "Volunteers working together with gloves"),
      picture(50, "The cleanup team on the street"),
      picture(53, "Team members during the cleaning operation"),
      picture(57, "Student volunteers after the cleanup"),
    ],
  },
  {
    title: "Ramadan iftar distribution",
    category: "Meals",
    copy: "On 5 March 2026, Aloron volunteers cooked, portioned and distributed homemade iftar meals for people breaking their fast.",
    images: photos,
  },
];
