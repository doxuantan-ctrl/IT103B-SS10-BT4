const players = [
  { name: "Messi", year: 19, salary: 60 },
  { name: "Ronaldo", year: 22, salary: 95 },
  { name: "Neymar", year: 20, salary: 90 },
  { name: "Mbappe", year: 19, salary: 85 },
  { name: "Kante", year: 20, salary: 80 },
  { name: "Luka Modric", year: 24, salary: 70 },
  { name: "Benzema", year: 19, salary: 75 }
];

function analyzeSalary(minYears, teamPlayers) {
    let filterYear = teamPlayers.filter((value) => value.year >= minYears)

    let totalSalary = filterYear.reduce((acc,cur) =>{
        return acc + cur.salary
    }, 0)
   

      let max = players[0]

    for (const player of filterYear) {
        if(player.salary > max.salary){
            max = player 
        }

    }
    let min = players[0]
    for (const player of players) {
        if(player.salary < min.salary){
            min = player
        }
    }
     return {
            totalSalary,
            maxSalary: max,
            minSalary: min,
    }
}


console.log(analyzeSalary(5, players));




  