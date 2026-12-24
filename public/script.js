fetch("games.json").then(r => r.json()).then(games => {
  for (const g of games) {
    const li = document.createElement("li");
    li.textContent = `${g.date} vs ${g.opponent} ${g.result || "(upcoming)"}`;
    document.querySelector("#games").append(li);
  }
});
