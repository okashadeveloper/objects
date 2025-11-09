function Team(name, fixtures) {
  this.name = name;
  this.fixtures = fixtures || [];
}

function Fixture(opponent, date, venue) {
  this.opponent = opponent;
  this.date = date;
  this.venue = venue;
}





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





const teamsEl = document.getElementById('teams');
const fixturesArea = document.getElementById('fixturesArea');
const fixturesList = document.getElementById('fixturesList');
const backBtn = document.getElementById('backBtn');
const fixturesTitle = document.getElementById('fixturesTitle'); 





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




function showFixtures(teamIndex) {
  const team = ashesSeries[teamIndex];

  


  fixturesTitle.textContent = team.name + " vs " + team.fixtures[0].opponent + " - Test Series at Lord's";

  

  fixturesList.innerHTML = '';

  
  for (let i = 0; i < team.fixtures.length; i++) {
    const f = team.fixtures[i];

    const div = document.createElement('div');
    div.className = 'fixture';
    div.innerHTML = "<strong>" + f.opponent + "</strong> - " + f.date + " @ " + f.venue;

    fixturesList.appendChild(div);
  }



  teamsEl.style.display = 'none';
  fixturesArea.style.display = 'block';
}



backBtn.addEventListener('click', function() {
  fixturesArea.style.display = 'none';
  teamsEl.style.display = 'flex';
});


Teams();
