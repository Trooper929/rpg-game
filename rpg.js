const readline = require("readline-sync")
   
// Player & World setup
const name = readline.question("Welcome to the Adventurers guild! I see your bronze plate, since this is your first ever quest please write your name here. ");
   console.log("\nThat horse and wagon will take you to the outskirts of the woods so please be careful " + name + "! ");
   console.log("This is the land of Bofanatum. Strange monsters roam the woods close to the town and your quest is to slay the ones you find. Bring proof of 3 kills to complete this quest. \n");

   // player stats
   let player = {
    name: name,
    hp: 100,
    inventory: [],
    kills: 0,
   };
// game over
let gameOver = false;

// Walking system 
const ENCOUNTER_CHANCE = 1 / 3;
const ENEMIES = ["Adorable Slime", "Goblin", "Drunken Bandit"];
const ITEMS = ["Minor potion", "Bronze shard", "Wolf Pelt", "Bandit Patch", "Forest Herb"];

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function printStatus() {
    console.log("\n- Adventurer Card -");
    console.log(`Name: ${player.name}`);
    console.log(`HP:   ${player.hp}`);
    console.log(`Bag:  ${player.inventory.length ? player.inventory.join(", ") :"(empty)"}`
    );
    console.log(`Kills: ${player.kills}\n`);
}

function randomEnemy() {
    const name = ENEMIES[Math.floor(Math.random() * ENEMIES.length)];
// Placeholder
    return {
        name,
        hp: Math.floor(Math.random() * 31) + 50,
        minDmg: 5,
        maxDmg: 15,
    };
}



function startFight(enemy) {
  console.log(`\n⚠️ A ${enemy.name} emerges from the brush!`);
  while (enemy.hp > 0 && player.hp > 0) {
    const choice = readline
      .question("Choose (a)ttack or (r)un: ")
      .trim()
      .toLowerCase();

    if (choice === "a" || choice === "attack") {
      const playerDmg = randInt(10, 20);
      enemy.hp -= playerDmg;
      console.log(`You strike the ${enemy.name} for ${playerDmg} damage. (${Math.max(enemy.hp, 0)} HP left)`);

      if (enemy.hp <= 0) break;

      const enemyDmg = randInt(enemy.minDmg, enemy.maxDmg);
      player.hp -= enemyDmg;
      console.log(`The ${enemy.name} hits back for ${enemyDmg}. (You: ${Math.max(player.hp, 0)} HP)\n`);
    }

    else if (choice === "r" || choice === "run") {
      if (Math.random() < 0.5) {
        console.log("You slip into the brush and escape!\n");
        return;
      } else {
        console.log("Oh no! You stumble—no escape! The enemy attacks while you're open.");
        const enemyDmg = randInt(enemy.minDmg, enemy.maxDmg);
        player.hp -= enemyDmg;
        console.log(`The ${enemy.name} clips you for ${enemyDmg}. (You: ${Math.max(player.hp, 0)} HP) \n`);
      }
    }

    else {
      console.log("I don't understand that. Try `a` or `r`.");
    }
  }

  if (player.hp <= 0) {
    return;
  }
  if (enemy.hp <= 0) {
    console.log(`\nThe ${enemy.name} collapses!`);
    const heal = randInt(10, 20);
    player.hp = Math.min(player.hp + heal, 100);
    const loot = ITEMS[randInt(0, ITEMS.length - 1)];
    player.inventory.push(loot);
    player.kills += 1;
    console.log(`You catch your breath and recover +${heal} HP (now ${player.hp}).`);
    console.log(`You collect: ${loot}. Kills: ${player.kills}\n`);
  }
}


function walk() {
    console.log("\nYou follow the wagon ruts along the forest path...");
    //roll
    if (Math.random() < ENCOUNTER_CHANCE) {
        const enemy = randomEnemy();
        startFight(enemy);
    }   else {
        console.log("...there's many critters that rustle the bushes. No monsters... yet.\n")
    }
}

while (!gameOver && player.hp > 0 && player.kills < 3) {
    const input = readline
        .question("Press (w) to walk, (p) to view your card, or (q) to quit: ")
        .trim()
        .toLowerCase();

        if (input ==="w") {
            walk();
        } else if (input === "p" || input === "print") {
            printStatus();
         } else if (input ==="q") {
            console.log("\nYou return to the guild for now. Quest paused.");
            gameOver = true;
          } else {
            console.log("I don't understand that. Try `w`, `p`, or `q`.");
          }
          }


        //end 
        if (player.hp <= 0) {
            console.log("\n💀 You collapse on the mossy trail.. The quest ends here.");
        } else if (player.kills >= 3) {
            console.log("\n🏆 You've felled three foes! Return to the guild for your reward!");
        }