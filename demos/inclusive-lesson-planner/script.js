const form = document.querySelector("#lessonForm");
const output = document.querySelector("#planOutput");

const strategies = {
  visual: [
    "Use picture cards for each step of the activity.",
    "Show one example before asking learners to try.",
    "Keep the counting objects visible and grouped clearly."
  ],
  sensory: [
    "Offer a quiet corner or short regulation break before the activity.",
    "Use soft objects or familiar classroom items where possible.",
    "Reduce background noise during instructions."
  ],
  communication: [
    "Use short instructions with one action at a time.",
    "Allow learners to point, gesture, or choose from pictures.",
    "Repeat key words in both classroom languages where useful."
  ],
  routine: [
    "Start with a predictable first-then sequence.",
    "Give a two-minute transition warning before changing activities.",
    "End with the same closing routine each time."
  ]
};

function selectedNeeds(formData) {
  return formData.getAll("needs");
}

function buildPlan(data) {
  const needs = selectedNeeds(data);
  const topic = data.get("topic");
  const age = data.get("age");
  const language = data.get("language");

  const cards = [
    {
      title: "Lesson Goal",
      points: [
        `Introduce "${topic}" for ${age} learners.`,
        `Use ${language} to support understanding and classroom participation.`,
        "Keep the lesson short, visual, and predictable."
      ]
    },
    {
      title: "Adapted Activity Flow",
      points: [
        "Begin with a visual cue and a simple demonstration.",
        "Let learners practise with concrete objects before answering verbally.",
        "Close with praise, recap, and a predictable transition."
      ]
    }
  ];

  needs.forEach((need) => {
    cards.push({
      title: `${need[0].toUpperCase()}${need.slice(1)} Support`,
      points: strategies[need]
    });
  });

  return cards;
}

function renderPlan(cards) {
  output.innerHTML = cards.map((card) => `
    <article class="output-card">
      <h3>${card.title}</h3>
      <ul>
        ${card.points.map((point) => `<li>${point}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderPlan(buildPlan(new FormData(form)));
});

renderPlan(buildPlan(new FormData(form)));
