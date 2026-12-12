// Each build is one entry. Set done: true when it's published.
// Each build lives in its own folder, so if one breaks, the hub and the others keep working.
const PROJECTS = [
  { day: 0,  title: "Builder's Lab hub", type: "Site", desc: "This page. The home for all 30 builds.", folder: "days/day-00", done: true },
  { day: 1,  title: "About-me page", type: "Site", desc: "Who I am and why I'm building for 30 days.", folder: "days/day-01", done: false },
  { day: 2,  title: "Tip & bill-split calculator", type: "Tool", desc: "Split a bill between friends.", folder: "days/day-02", done: false },
  { day: 3,  title: "To-do list", type: "Tool", desc: "A to-do list that remembers your tasks.", folder: "days/day-03", done: false },
  { day: 4,  title: "Pomodoro timer", type: "Tool", desc: "25 minutes of focus, 5 minutes of rest.", folder: "days/day-04", done: false },
  { day: 5,  title: "Currency converter", type: "Tool", desc: "NPR, USD and more with live rates.", folder: "days/day-05", done: false },
];
