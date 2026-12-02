const repositories = document.querySelector("[data-github-repositories]");
const cards = Array.from(repositories.children);

const counts = await Promise.all(cards.map(async (card) => {
  const count = card.querySelector("[data-github-stars]");

  try {
    const response = await fetch(`https://api.github.com/repos/${card.dataset.githubRepo}`, {
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const { stargazers_count: stars } = await response.json();
      if (Number.isSafeInteger(stars) && stars >= 0) {
        count.textContent = stars;
      }
    }
  } catch {
    // Keep the count rendered by Jekyll when GitHub is unavailable.
  }

  return { card, stars: Number(count.textContent) };
}));

const focused = document.activeElement;
counts.sort((first, second) => second.stars - first.stars);
counts.forEach(({ card }, index) => {
  if (repositories.children[index] !== card) {
    repositories.insertBefore(card, repositories.children[index]);
  }
});

if (repositories.contains(focused) && document.activeElement !== focused) {
  focused.focus({ preventScroll: true });
}
