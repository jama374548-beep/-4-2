const API = "https://6a59d5fd68601fc330ea2b43.mockapi.io/api/v1/teams";

const teams = document.getElementById("teams");
const form = document.getElementById("teamForm");

async function getTeams() {
    teams.innerHTML = "";

    const res = await fetch(API);
    const data = await res.json();

    data.forEach(team => {
        teams.innerHTML += `
        <div class="card">
            <img src="${team.captain.photo_cutout_url}" alt="${team.team}">
            <h2>${team.flag} ${team.team}</h2>
            <p><b>Конфедерация:</b> ${team.confederation}</p>
            <p><b>Капитан:</b> ${team.captain.name}</p>
            <button onclick="deleteTeam('${team.id}')">Удалить</button>
        </div>
        `;
    });
}
getTeams();

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newTeam = {
    previous_rank: 5,
    rank_change: 5,
    team: document.getElementById("team").value,
    team_code: document.getElementById("teamCode").value,
    confederation: document.getElementById("confederation").value,
    points: Number(document.getElementById("points").value),
    points_change: 0,
    coach: document.getElementById("coach").value,
    captain: {
        name: document.getElementById("captain").value,
        photo_cutout_url: document.getElementById("logo").value
    }
};


    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newTeam)
    });

    form.reset();
    getTeams();
});

async function deleteTeam(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    getTeams();
}