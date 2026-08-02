//Bài 1:
function createCharacters(){
    const characters = [
        {
            name: "hanh",
            level: 1,
            health: 1000
        },
        {
            name: "tu",
            level: 3,
            health: 3000
        },
        {
            name: "hung",
            level: 7,
            health: 7000
        }
    ];
    //Use map
    const charactersPowerUp = characters.map(character =>
    ({
        name: character.name.toUpperCase(),
        level: character.level*2,
        health: character.health*3
    }))
    console.log(charactersPowerUp);

    //Use filter
    const possibleWinners = characters.filter(character => character.health > 1000);
    console.log("Possible winner(s) is: ", possibleWinners)
};

createCharacters();


//Bài 2:
function printLeaderboard(){
    let players = [
    { name: "Mario", score: 1000 },
    { name: "Luigi", score: 900 },
    { name: "Peach", score: 850 },
    { name: "Yoshi", score: 800 },
    { name: "Phong", score: 500 },
];
    const medals = ["🥇", "🥈", "🥉"];

    players.sort((a,b) => b.score - a.score);
    for (let i = 0; i < players.length; i++){
        const player = players[i];
        const rank = i +1;
        const medal = medals[i] || "";
        console.log(`${medal} ${rank}. ${player.name} - ${player.score}` + " pts");
    }
}
printLeaderboard();

