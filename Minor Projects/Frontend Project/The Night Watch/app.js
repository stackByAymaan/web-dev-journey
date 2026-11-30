const games = [
    {
        title: "God of War Ragnarök",
        platform: "PS5",
        rating: 9.5,
        hours: 48,
        finished: true,
        summary() {
            console.log(`"${this.title} (${this.platform}) - ${this.hours} hrs"`);
        }
    },
    {
        title: "Cyberpunk 2077",
        platform: "PC",
        rating: 8.9,
        hours: 74,
        finished: false
    },
    {
        title: "Red Dead Redemption 2",
        platform: "PC",
        rating: 9.7,
        hours: 120,
        finished: true
    },
    {
        title: "Spider-Man 2",
        platform: "PS5",
        rating: 9.1,
        hours: 32,
        finished: false
    }
    
];


games.push({
        title: "The Last of Us",
        platform: "PS5",
        rating: 9.9,
        hours: 75,
        finished: true
});

games[1].hours = 85;
games[1].finished = true;


console.log(games);

let keyName = "rating";
console.log(games[0][keyName]);

console.log(Object.keys(games[0]));


games[0].summary();


const hoursArray = [];
let totalHours = 0;

for (let game of games) {
    if(game.finished ) {
        console.log(`${game.title} - Finished`);
    } else {
        console.log(`${game.title} - Not Finished`);
    }

    totalHours += game.hours;
    hoursArray.push(game.hours);
};

console.log(`Total Hours : ${totalHours}`);
console.log(hoursArray);
console.log(Math.max(...hoursArray));



const randomIndex = Math.floor(Math.random() * games.length);
const randomGame = games[randomIndex];

console.log(`${randomGame.title} (${randomGame.platform})`);
