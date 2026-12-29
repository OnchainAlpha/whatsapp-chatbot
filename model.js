const faq = {
  home: {
    label: "Main menu",
    text: "Welcome to Paper Kite Studio. What would you like to know?",
    choices: ["visit", "materials"],
  },
  visit: {
    label: "Plan a visit",
    text: "Which part of your visit can I help with?",
    choices: ["entrance", "time"],
  },
  materials: {
    label: "Workshop materials",
    text: "What would you like to bring?",
    choices: ["supplies", "paper"],
  },
  entrance: {
    label: "Where is the entrance?",
    text: "Use the courtyard entrance beside the blue mural. The workshop is on the ground floor.",
    choices: [],
  },
  time: {
    label: "When should I arrive?",
    text: "Doors open 15 minutes before your session. Check your booking for the start time.",
    choices: [],
  },
  supplies: {
    label: "Are tools provided?",
    text: "The studio provides rollers, ink and a practice block. Bring an apron if you have one.",
    choices: [],
  },
  paper: {
    label: "Can I bring paper?",
    text: "Yes. Bring up to three A4 sheets. We include two sample sheets with each workshop.",
    choices: [],
  },
};
function faqView(path) {
  if (path === null) return { label: "Closed", text: "This chat has ended.", choices: [] };
  if (!Array.isArray(path)) throw new TypeError("Expected a menu path.");
  let node = faq.home;
  for (const id of path) {
    if (!node.choices.includes(id)) throw new Error("Option unavailable from this menu.");
    node = faq[id];
  }
  return {
    label: node.label,
    text: node.text,
    choices: node.choices.map((id) => ({ id, label: faq[id].label })),
  };
}
function faqStep(path, action) {
  if (action === "restart") return [];
  if (path === null) throw new Error("Restart the closed session.");
  const node = faqView(path);
  if (action === "exit") return null;
  if (action === "back") return path.slice(0, -1);
  if (!node.choices.some((item) => item.id === action))
    throw new Error("Choose an option from this menu.");
  return [...path, action];
}

if (typeof module !== "undefined") module.exports = { faqStep, faqView };
