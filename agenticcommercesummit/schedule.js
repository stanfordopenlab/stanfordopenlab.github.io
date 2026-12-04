const SCHEDULE = [
  {
    time: "9:00",
    kind: "Welcome",
    title: "Opening Remarks",
    speakers: [
      { name: "Ashish Goel", title: "Professor and Department Chair, Management Science and Engineering, and Professor (by courtesy), Computer Science", affiliation: "Stanford University" },
    ]
  },
  {
    time: "9:15",
    kind: "Keynote",
    title: "TBD",
    speakers: []
  },
  
  {
    time: "9:45",
    kind: "Panel",
    title: "Agentic Commerce Trust Layers",
    moderator: { name: "", title: "", affiliation: "" },
    speakers: [
      { name: "Cherian Joseph", title: "Global Head of Product, Design and Trust", affiliation: "Amazon" },
      { name: "Will Papper", title: "Director of Product (Agentic Payments)", affiliation: "Cloudflare" },
      { name: "To Be Announced", title: "", affiliation: "Skyfire" },
    ]
  },

  { time: "10:45", title: "Break", break: true },
  {
    time: "11:00",
    kind: "Research Talk",
    title: "TBD",
    speakers: [
      { name: "", title: "Professor", affiliation: "Stanford University" },
    ]
  },
  {
    time: "11:15",
    kind: "Panel",
    title: "Payment Infrastructure",
    moderator: { name: "Debo Dutta", title: "Chief AI Office", affiliation: "Nutanix" },
    speakers: [
      { name: "To Be Announced", title: "", affiliation: "Visa" },
      { name: "Dilip Asbe", title: "", affiliation: "NPCI" },
      { name: "To Be Announced", title: "", affiliation: "Circle" },
    ]
  },
  { time: "12:15", title: "Lunch", break: true },
  {
    time: "13:30",
    kind: "Lightning Talks",
    title: "Student Research",
    moderator: { name: "Ashish Goel", title: "", affiliation: "Stanford University" },
    speakers: [
      { name: "Karthikeya Battepati", title: "Contract Engine", affiliation: "Stanford CS" },
      { name: "Bill Han", title: "Shopping Agent Alignment", affiliation: "Stanford CS" },
    ]
  },
  {
    time: "13:45",
    kind: "Fireside Chat",
    title: "TBD",
    speakers: [
      { name: "", title: "", affiliation: "" },
    ]
  },
  {
    time: "14:30",
    kind: "Technical Talk",
    title: "Privacy-Preserving Agentic Commerce",
    speakers: [
      { name: "", title: "", affiliation: "" },
    ]
  },
  { time: "14:45", title: "Break", break: true },
  {
    time: "15:00",
    kind: "Research Talk",
    title: "TBD",
    speakers: [
      { name: "Amin Saberi", title: "", affiliation: "Stanford University" },
    ]
  },
  {
    time: "15:15",
    kind: "Panel",
    title: "Agentic Commerce",
    moderator: { name: "Ruizhe Jia", title: "Assistant Professor", affiliation: "Stanford MS&E" },
    speakers: [
      { name: "Reena Patil", title: "Senior Vice President: Marketplace, Loyalty, & Ads", affiliation: "Expedia" },
      { name: "To Be Announced", title: "", affiliation: "Stripe" },
      { name: "To Be Announced", title: "", affiliation: "Coinbase" },
    ]
  },
  { time: "16:15", title: "Reception & Networking", break: true },
];