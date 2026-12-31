// YOUR PROJECTS. To add one, copy a whole { ... }, block, paste it inside the list and edit the text.
// image: a file you put in the assets folder, e.g. "assets/my-project.webp" (leave "" for none)
// link:  the live website or demo address, e.g. "https://example.com" (leave "" for none)
const PROJECTS = [
  {
    name: "TapKhata",
    type: "Finance",
    status: "In development",
    text: "A personal expense tracking experience focused on understanding spending and building better money habits.",
    image: "",
    link: ""
  },
  {
    name: "MNR Store Manager",
    type: "Retail",
    status: "In development",
    text: "A retail management project exploring simpler stock tracking, billing and store operations for clothing businesses.",
    image: "",
    link: ""
  },
];

// Builds the cards. You don't need to change anything below.
const grid = document.getElementById("projectGrid");
const add = (parent, tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  parent.append(el);
  return el;
};
PROJECTS.forEach(p => {
  const card = add(grid, "article", "product-card");
  const art = add(card, "div", "product-art retail-art");
  if (p.image) {
    const img = add(art, "img", "project-shot");
    img.src = p.image;
    img.alt = p.name + " screenshot";
  } else add(art, "div", "project-initial", p.name.charAt(0));
  const info = add(card, "div", "product-info");
  add(info, "div", "product-label", p.type.toUpperCase());
  add(info, "h3", "", p.name);
  add(info, "p", "", p.text);
  add(info, "span", "status status-progress", p.status);
  if (p.link) {
    const a = add(info, "a", "text-link project-link", "View project ↗");
    a.href = p.link;
    a.target = "_blank";
    a.rel = "noopener";
  }
});
