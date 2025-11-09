// ---------------- Constructor Functions ----------------
function Team(name, fixtures) {
  this.name = name;
  this.fixtures = fixtures || [];
}

function Fixture(opponent, date, venue) {
  this.opponent = opponent;
  this.date = date;
  this.venue = venue;
}

// ---------------- Ashes Series Data ----------------
const ashesSeries = [
  new Team('Australia', [
    new Fixture('England', '2025-12-01', "Lord's"),
    new Fixture('England', '2025-12-05', "Lord's"),
    new Fixture('England', '2025-12-10', "Lord's"),
    new Fixture('England', '2025-12-15', "Lord's"),
    new Fixture('England', '2025-12-20', "Lord's")
  ]),
  new Team('England', [
    new Fixture('Australia', '2025-12-01', "Lord's"),
    new Fixture('Australia', '2025-12-05', "Lord's"),
    new Fixture('Australia', '2025-12-10', "Lord's"),
    new Fixture('Australia', '2025-12-15', "Lord's"),
    new Fixture('Australia', '2025-12-20', "Lord's")
  ])
];

// ---------------- Get Elements ----------------
const teamsEl = document.getElementById('teams');
const fixturesArea = document.getElementById('fixturesArea');
const fixturesList = document.getElementById('fixturesList');
const backBtn = document.getElementById('backBtn');
const fixturesTitle = document.getElementById('fixturesTitle'); // ✅ added this line

// ---------------- Show Teams ----------------
function Teams() {
  teamsEl.innerHTML = '';

  for (let index = 0; index < ashesSeries.length; index++) {
    const team = ashesSeries[index];

    const div = document.createElement('div');
    div.className = 'team';
    div.textContent = team.name;

    div.addEventListener('click', function() {
      showFixtures(index);
    });

    teamsEl.appendChild(div);
  }
}

// ---------------- Show Fixtures ----------------
function showFixtures(teamIndex) {
  const team = ashesSeries[teamIndex];

  // Set title
  fixturesTitle.textContent = team.name + " vs " + team.fixtures[0].opponent + " - Test Series at Lord's";

  // Clear old fixtures
  fixturesList.innerHTML = '';

  // Add fixtures one by one
  for (let i = 0; i < team.fixtures.length; i++) {
    const f = team.fixtures[i];

    const div = document.createElement('div');
    div.className = 'fixture';
    div.innerHTML = "<strong>" + f.opponent + "</strong> - " + f.date + " @ " + f.venue;

    fixturesList.appendChild(div);
  }

  // Hide team list and show fixtures
  teamsEl.style.display = 'none';
  fixturesArea.style.display = 'block';
}

// ---------------- Back Button ----------------
backBtn.addEventListener('click', function() {
  fixturesArea.style.display = 'none';
  teamsEl.style.display = 'flex';
});

// ---------------- Initialize ----------------
Teams();
