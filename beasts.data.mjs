const CLASSES = ["Brute", "Hunter", "Magic"];

const SAMPLE_NAMES = [
  // Brutes
  "Hand of Bekda", "Trogg", "Megatur", "Treasure Toad", "Bandit",
  // Hunter
  "Depths Queen", "Gargoyle", "Gigling", "Slime", "Moth",
  // Magical
  "Archon", "Castigator", "Fire Elemental", "Cultist", "Shroom",

];

function buildBeasts() {
  const beasts = [];
  for (let i = 0; i < SAMPLE_NAMES.length; i++) {
    const tier = i % 5 + 1;
    const cls = CLASSES[Math.trunc(i/5) % 3];
    const name = SAMPLE_NAMES[i];
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const finished = true;

    if (name === "Moth") {
      const MOTH_PATTERNS = ["0", "20", "30", "50", "60", "80", "100"];
      for (let j = 0; j < MOTH_PATTERNS.length; j++) {
        const mothSlug = `${slug}-${MOTH_PATTERNS[j]}`;
        beasts.push({
        name,
        slug: mothSlug,
        tier,
        class: cls,
        finished: true,
        level: 1,
        power: tier,
        heath: 100,
      });
    }
    continue;
  }

  if (name === "Gigling") {
      const HORNS = ["long", "short", "none"];
      const TAILS = ["long", "fluffy"];
      for (let h = 0; h < HORNS.length; h++) {
        for (let t = 0; t < TAILS.length; t++) {
          const giglingSlug = `${slug}-${HORNS[h]}-${TAILS[t]}`;
          beasts.push({
            name,
            slug: giglingSlug,
            tier,
            class: cls,
            finished: true,
            level: 1,
            power: tier,
            heath: 100,
          });
        }
    }
    continue;
  }

    beasts.push({
      name,
      slug,
      tier,
      class: cls,
      finished: true,
      level: 1,
      power: tier,
      heath: 100,
    });
  }

  console.log("beasts built", beasts);

  return beasts;
}

export const BEASTS = buildBeasts();
