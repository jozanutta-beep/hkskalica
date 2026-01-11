const data = [
  { order: 1, name: "Berzinec", goals: 0, assists: 0, points: 0, series: 0, sog: 0, mvps: 0 },
  { order: 2, name: "Destro", goals: -, assists: -, points: -, series: -, sog: -, mvps: - },
  { order: 3, name: "Visa", goals: 0, assists: 0, points: 0, series: 0, sog: 0, mvps: 0 },
  { order: 3, name: "Svensken", goals: 0, assists: 0, points: 0, series: 0, sog: 0, mvps: 0 },
  { order: 3, name: "Chroamiak", goals: 0, assists: 0, points: 0, series: 0, sog: 0, mvps: 0 },
  { order: 3, name: "weedmarine", saves: 0, assists: 0, points: 0, series: 0, mvps: 0 }
];

const tbody = document.querySelector("#statsTable tbody");

data.forEach(player => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${player.order}</td>
    <td>${player.name}</td>
    <td>${player.goals}</td>
    <td>${player.assists}</td>
    <td>${player.points}</td>
    <td>${player.series}</td>
    <td>${player.sog}</td>
    <td>${player.mvps}</td>
    <td>${player.saves}</td>
  `;
  tbody.appendChild(row);
});
