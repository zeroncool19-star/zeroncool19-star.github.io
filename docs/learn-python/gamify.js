/* Makes the early modules game-focused:
 *  - an "In games" note at the top of every early lesson
 *  - game-themed versions of the early challenges
 *  - a playable "Game Lab" at the end of each module from 1 to 11, where learners
 *    improve a real game using only the skill they've just learned
 * Loaded after lessons.js / more.js / games.js, before app.js. */
(function () {
  const lessons = Object.fromEntries(COURSE.flatMap(m => m.lessons).map(l => [l.id, l]));
  const mod = id => COURSE.find(m => m.id === id);
  const pre = t => `<pre class="static" style="background:var(--surface-2);padding:10px 14px;border-radius:8px">${t}</pre>`;

  /* ---------------- "In games" notes ---------------- */
  const NOTES = {
    hello: 'Every game starts with code like this. Title screens, "GAME OVER" messages and scores are all text that a program puts on the screen.',
    'print-more': 'Game developers use <code>print()</code> all the time to check what\'s happening inside their game while they build it. You\'ll do the same later.',
    errors: 'Game studios have whole teams whose job is finding bugs. Reading error messages calmly is one of the most useful skills a game developer can have.',
    variables: 'A game is mostly variables: <code>score</code>, <code>lives</code>, <code>player_x</code>, <code>speed</code>, <code>level</code>... Whenever something changes on screen, a variable changed first.',
    numbers: 'Maths moves everything in a game. Adding to x moves a character right, and <code>//</code> and <code>%</code> power grids, timers and things that happen "every few seconds".',
    strings: 'Player names, dialogue, item names and every message on screen are strings.',
    types: 'Games convert between types constantly. A score loaded from a save file is text, but you need a number to add points to it.',
    input: 'The very first adventure games worked entirely with typed commands like "go north", using exactly this.',
    fstrings: 'Every score display, like <code>f"Score: {score}"</code> or <code>f"Lives: {lives}"</code>, is an f-string. You\'ll write hundreds of them.',
    'string-methods': 'When players type commands, <code>.strip()</code> and <code>.lower()</code> make sure " GO North" and "go north" both work.',
    'input-numbers': 'Damage, prices and level numbers typed by a player must be turned into numbers with <code>int()</code> before you can do maths with them.',
    booleans: 'Is the player on the ground? Is the game over? Has the key been found? Games are full of True/False questions.',
    'if-else': 'Every rule in a game is an if: if the player touches lava, lose a life; if they reach the flag, they win.',
    elif: 'Ranks, trophies, difficulty levels and which animation to show are all chosen with if / elif / else.',
    'and-or-not': '"If the player has the key AND is at the door", "if out of time OR out of lives": game rules usually combine conditions.',
    while: 'Every game runs inside a loop that keeps going until the player quits. The game loop you\'ll build later is a loop like this at heart.',
    'for-range': 'for loops draw rows of bricks, spawn waves of enemies and check every bullet on the screen.',
    accumulate: 'Adding up points, counting enemies left, totalling coins: the total and counter patterns are everywhere in games.',
    'break-continue': 'Game menus run in a <code>while True</code> loop and <code>break</code> out when the player chooses Quit.',
    'nested-loops': 'Loops inside loops draw grids: tile maps, chessboards, and rows of space invaders (you\'ll draw some in this module\'s Game Lab!).',
    lists: 'Inventories, enemies, bullets, levels and high-score tables are all lists.',
    'list-methods': 'Picking up an item is <code>append()</code>, dropping one is <code>remove()</code>, and <code>sort()</code> puts a leaderboard in order.',
    'list-loops': 'Every frame, a game loops through its list of enemies to move and draw each one.',
    'list-tricks': 'Text adventures split what the player types into words, so "pick up key" becomes ["pick", "up", "key"].',
    grids: 'Board games, puzzle games and tile-based level maps are all grids.',
    def: 'Games are built from functions like <code>move_player()</code>, <code>spawn_enemy()</code> and <code>draw_score()</code>, each doing one job.',
    params: 'Parameters let one function work for every character: <code>draw_enemy(x, y)</code> can draw an enemy anywhere.',
    return: 'Functions that return answers, like <code>is_touching(a, b)</code> or <code>damage(attack, defence)</code>, are the building blocks of game rules.',
    scope: 'Small, self-contained functions are how big games with thousands of lines stay manageable.',
    dicts: 'Game data is often stored in dictionaries: a monster\'s name, health, speed and how many points it\'s worth.',
    'dict-loops': 'Counting loot, totalling stats and showing an inventory all use loops over dictionaries.',
    'tuples-sets': 'Positions like <code>(x, y)</code> are tuples, and sets are perfect for tracking which levels or items have been unlocked.',
    'list-of-dicts': 'A list of dictionaries is how many games store their enemies, items and high scores.',
    'try-except': 'A game shouldn\'t crash just because a player typed a letter instead of a number.',
    debugging: 'Every game has bugs while it\'s being made. Printing values and testing small pieces is how developers track them down.',
    modules: '<code>random</code> is a game developer\'s best friend: dice rolls, enemy spawns, loot drops and randomly generated maps.',
    files: 'Save games and high-score tables are written to files so they\'re still there next time you play.',
    'proj-todo': 'The same pattern (a list, a few functions and a command loop) is how game menus and quest logs work.',
    classes: 'Most games use classes: one for each kind of thing, like Player, Enemy, Bullet or Coin.',
    'objects-state': 'A player object that remembers its own score, coins and health is exactly what you\'ll build in your games.',
    inheritance: 'A Boss is a kind of Enemy; a Fireball is a kind of Projectile. Inheritance keeps game code tidy.',
  };
  for (const [id, html] of Object.entries(NOTES)) if (lessons[id]) lessons[id].blocks.splice(1, 0, ['game', html]);

  /* ---------------- Game-themed challenges ---------------- */
  const printsVars = names => c`
import re
for v in ${'[' + names.map(n => `'${n}'`).join(', ') + ']'}:
    assert re.search(r'print\(.*\b%s\b' % v, source), 'Print %s using the variable name, not by typing its value again.' % v`;
  const RETHEME = {
    hello: {
      task: `<p>Every game needs a title screen. Write a program that prints these <b>two lines</b>:</p>${pre('Welcome to Python Quest!\nPress START to begin')}<p>Then press <b>✓ Check my code</b>.</p>`,
      starter: c`# Write your code below this line. (Lines starting with # are notes for humans. Python ignores them.)
`,
      solution: c`print("Welcome to Python Quest!")
print("Press START to begin")`,
      hints: ['You need two separate <code>print()</code> lines.', 'The first one is <code>print("Welcome to Python Quest!")</code>. Now write the second one the same way.'],
      tests: [
        ['Prints "Welcome to Python Quest!"', c`assert 'Welcome to Python Quest!' in output, 'Check your spelling, capital letters and the ! exactly.'`],
        ['Prints "Press START to begin"', c`assert 'Press START to begin' in output, 'Check the second line exactly: Press START to begin'`],
        ['Uses two lines', c`assert len([l for l in lines if l]) >= 2, 'Use two print() instructions so the lines appear separately.'`],
      ],
    },
    'print-more': {
      task: `<p>Make a <b>character card</b> for a game hero. Your program must:</p><ol><li>Start with a <b>comment</b> saying what the program does.</li><li>Print at least <b>3 lines</b>: for example the hero's name, their class (like wizard or knight), and a line where Python <b>calculates</b> something, like <code>print("Attack power:", 12 * 3)</code>.</li></ol>`,
      starter: c`
`,
      solution: c`# Character card for my hero
print("Name: Aria")
print("Class: Wizard")
print("Attack power:", 12 * 3)`,
      hints: ['A comment starts with <code>#</code>, e.g. <code># My hero\'s character card</code>.', 'Write three <code>print()</code> lines. In the last one, put a calculation like <code>12 * 3</code> outside the quotes.'],
    },
    errors: {
      task: `<p>This game-over screen has <b>three bugs</b>. Fix them all so it prints three lines without any errors.</p><p>Use <b>▶ Run</b> to see each error, fix it, and run again. Then press <b>✓ Check my code</b>.</p>`,
      starter: c`print("GAME OVER)
prnt("Final score:", 120)
print("Play again?"`,
      solution: c`print("GAME OVER")
print("Final score:", 120)
print("Play again?")`,
      hints: ['Line 1 is missing a closing quote mark before the bracket.', 'Line 2: <code>prnt</code> should be <code>print</code>. Line 3 is missing a closing bracket <code>)</code>.'],
      tests: [
        ['Prints "GAME OVER"', c`assert 'GAME OVER' in output`],
        ['Prints "Final score: 120"', c`assert 'Final score: 120' in output`],
        ['Prints "Play again?"', c`assert 'Play again?' in output`],
      ],
    },
    variables: {
      task: `<p>Create three variables for a game hero:</p><ul><li><code>hero_name</code>: the hero's name (text)</li><li><code>lives</code>: how many lives they have (a whole number, <b>no quotes</b>)</li><li><code>weapon</code>: their weapon (text), like "bow" or "sword"</li></ul><p>Then <b>print all three</b> using the variables.</p>`,
      starter: c`# Create your variables here


# Print them here
`,
      solution: c`hero_name = "Aria"
lives = 3
weapon = "bow"
print(hero_name)
print(lives)
print(weapon)`,
      hints: ['Text needs quotes: <code>hero_name = "Aria"</code>. Numbers don\'t: <code>lives = 3</code>.', 'Print a variable by writing its name with no quotes: <code>print(hero_name)</code>.'],
      tests: [
        ['hero_name is text', c`assert isinstance(hero_name, str) and hero_name.strip(), 'hero_name should hold some text in quotes.'`],
        ['lives is a whole number', c`assert isinstance(lives, int) and not isinstance(lives, bool), 'lives should be a number without quotes, like 3.'`],
        ['weapon is text', c`assert isinstance(weapon, str) and weapon.strip(), 'weapon should hold some text in quotes.'`],
        ['All three are printed', c`assert hero_name in output and str(lives) in output and weapon in output, 'Print each variable, e.g. print(hero_name).'`],
        ['Uses the variables in print', printsVars(['hero_name', 'lives', 'weapon'])],
      ],
    },
    numbers: {
      task: `<p>You're designing a game arena made of square tiles:</p><ol><li>Create <code>width = 30</code> and <code>height = 20</code> (in tiles). Calculate how many tiles the arena has into a variable called <code>tiles</code> using the variables (not by typing 600!) and print it.</li><li>The game runs at 60 frames per second. Create <code>frames_per_minute</code> that calculates how many frames there are in one minute, and print it.</li></ol>`,
      starter: c`width = 30
height = 20
`,
      solution: c`width = 30
height = 20
tiles = width * height
print(tiles)

frames_per_minute = 60 * 60
print(frames_per_minute)`,
      hints: ['Tiles in a rectangle: width × height. In Python: <code>tiles = width * height</code>', '60 frames every second, and 60 seconds in a minute.'],
      tests: [
        ['tiles is 600', c`assert tiles == 600, 'tiles should be width * height.'`],
        ['tiles is calculated from the variables', c`assert 'width*height' in source.replace(' ', '') or 'height*width' in source.replace(' ', ''), 'Calculate tiles using width * height.'`],
        ['frames_per_minute is correct', c`assert frames_per_minute == 3600, 'Expected 3600. You have %s' % frames_per_minute`],
        ['Both answers are printed', c`assert '600' in output.replace('3600', '') and '3600' in output, 'Print both tiles and frames_per_minute.'`],
      ],
    },
    strings: {
      task: `<p>The variable <code>tag</code> holds a player's gamer tag. Using indexing, slicing and <code>len()</code>, print these four things, <b>each on its own line</b>:</p><ol><li>The first letter</li><li>The last letter</li><li>The length of the tag</li><li>The first six letters</li></ol><p>Get them all from <code>tag</code>. Don't type the letters yourself!</p>`,
      starter: c`tag = "DragonSlayer"
`,
      solution: c`tag = "DragonSlayer"
print(tag[0])
print(tag[-1])
print(len(tag))
print(tag[:6])`,
      hints: ['First letter: <code>tag[0]</code>. Last letter: <code>tag[-1]</code>.', 'Length: <code>len(tag)</code>. First six: <code>tag[0:6]</code> or <code>tag[:6]</code>.'],
      tests: [
        ['Prints the first letter', c`assert 'D' in lines, 'Print tag[0].'`],
        ['Prints the last letter', c`assert 'r' in lines, 'Print tag[-1].'`],
        ['Prints the length', c`assert '12' in lines, 'Print len(tag).'`],
        ['Prints the first six letters', c`assert 'Dragon' in lines, 'Print tag[0:6].'`],
        ['Uses len() and indexing', c`assert 'len(' in source and 'tag[' in source, 'Get the answers from tag using len() and [ ].'`],
      ],
    },
    types: {
      task: `<p>A saved game stored the score as text: <code>score_text = "150"</code>. The player just earned a bonus of 50.</p><ol><li>Convert the score to a number and add the bonus, storing the answer in <code>new_score</code>.</li><li>Print <code>New score: 200</code> using the <code>new_score</code> variable.</li></ol>`,
      starter: c`score_text = "150"
bonus = 50
`,
      solution: c`score_text = "150"
bonus = 50
new_score = int(score_text) + bonus
print("New score: " + str(new_score))`,
      hints: ['<code>int(score_text)</code> turns "150" into the number 150.', 'To join it into a sentence, use commas in print, or convert back with <code>str(new_score)</code>.'],
      tests: [
        ['new_score is the number 200', c`assert new_score == 200 and isinstance(new_score, int), 'new_score should be the number 200 (not the text "200"). Did you use int()?'`],
        ['Prints the message', c`assert 'New score: 200' in output, 'Print exactly: New score: 200'`],
        ['Converts score_text', c`assert 'int(score_text)' in source.replace(' ', ''), 'Convert score_text with int(score_text).'`],
      ],
    },
    input: {
      task: `<p>Start a role-playing game! Write a program that:</p><ol><li>Asks for the hero's <b>name</b>.</li><li>Asks for their <b>class</b> (like wizard, knight or archer).</li><li>Prints a welcome that includes both, like <code>Welcome, Sam the wizard!</code></li></ol><p>We'll test it by typing different names and classes automatically.</p>`,
      starter: c`
`,
      solution: c`name = input("What is your hero's name? ")
hero_class = input("What class are they? ")
print("Welcome, " + name + " the " + hero_class + "!")`,
      inputs: ['Sam', 'wizard'],
      hints: ['You need two <code>input()</code> lines, each stored in its own variable.', 'Then print a message using both variables, e.g. <code>print("Welcome,", name, "the", hero_class)</code>.'],
      tests: [
        ['Asks two questions', c`assert source.count('input(') >= 2, 'Use input() twice.'`],
        ['Uses the name and class (test: Sam, wizard)', c`assert 'Sam' in output and 'wizard' in output, 'Your message should include what the user typed.'`],
        ['Works with other answers (test: Priya, knight)', c`o = run_with(['Priya', 'knight'])
assert 'Priya' in o and 'knight' in o, 'Make sure you print the variables, not fixed text.'`],
      ],
    },
    fstrings: {
      task: `<p>The potion shop is open! Using the variables, calculate the cost and print exactly:</p>${pre('3 x health potion costs 7.50 gold')}<p>Use an <b>f-string</b>, and make the price show <b>2 decimal places</b>.</p>`,
      starter: c`item = "health potion"
price = 2.5
quantity = 3
`,
      solution: c`item = "health potion"
price = 2.5
quantity = 3
total = price * quantity
print(f"{quantity} x {item} costs {total:.2f} gold")`,
      hints: ['Work out the total first: <code>total = price * quantity</code>.', 'Then: <code>print(f"{quantity} x {item} costs {total:.2f} gold")</code>'],
      tests: [
        ['Prints the right message', c`assert '3 x health potion costs 7.50 gold' in output, 'Expected: 3 x health potion costs 7.50 gold'`],
        ['Uses an f-string', c`assert 'f"' in source or "f'" in source, 'Put f before the opening quote.'`],
        ['Uses 2 decimal places formatting', c`assert ':.2f' in source, 'Use :.2f inside the curly brackets.'`],
      ],
    },
    'string-methods': {
      task: `<p>In a text adventure, the player typed a messy command. Clean it up with string methods:</p><ol><li>Make <code>command</code> hold <code>messy</code> with the spaces removed from both ends and all in lower case. It should be <code>"go north"</code>.</li><li>Make <code>direction</code> hold just the direction (<code>"north"</code>) by replacing <code>"go "</code> with nothing.</li><li>Print both.</li></ol>`,
      starter: c`messy = "   gO NoRTh   "
`,
      solution: c`messy = "   gO NoRTh   "
command = messy.strip().lower()
direction = command.replace("go ", "")
print(command)
print(direction)`,
      hints: ['Chain two methods: <code>command = messy.strip().lower()</code>', '<code>direction = command.replace("go ", "")</code>'],
      tests: [
        ['command is "go north"', c`assert command == "go north", 'command is %r' % command`],
        ['direction is "north"', c`assert direction == "north", 'direction is %r' % direction`],
        ['Uses methods on messy', c`assert 'messy.' in source and '.replace(' in source, 'Use methods like .strip(), .lower() and .replace().'`],
      ],
    },
    'input-numbers': {
      task: `<p>Build a damage calculator. Ask the player for their <b>attack power</b> and their <b>weapon bonus</b> (both whole numbers), then print the total in the form:</p>${pre('You deal 12 damage!')}<p>(We'll test it with 5 and 7, and some other numbers.)</p>`,
      starter: c`
`,
      solution: c`attack = int(input("Attack power: "))
bonus = int(input("Weapon bonus: "))
print(f"You deal {attack + bonus} damage!")`,
      inputs: ['5', '7'],
      hints: ['Wrap each input in <code>int()</code>: <code>attack = int(input("Attack power: "))</code>', 'Then <code>print(f"You deal {attack + bonus} damage!")</code>'],
      tests: [
        ['5 + 7 deals 12', c`assert 'You deal 12 damage!' in output, 'With 5 and 7 we expected "You deal 12 damage!".'`],
        ['10 + -3 deals 7', c`assert 'You deal 7 damage!' in run_with(['10', '-3']), 'Check you add the numbers (did you convert with int()?).'`],
        ['100 + 250 deals 350', c`assert 'You deal 350 damage!' in run_with(['100', '250'])`],
      ],
    },
    booleans: {
      task: `<p>The player has <code>72</code> coins and a sword costs <code>50</code>.</p><ol><li>Create <code>can_buy</code>: True if <code>coins</code> is <b>at least</b> <code>SWORD_PRICE</code>. Use a comparison, don't just type True!</li><li>Create <code>jackpot</code>: True only if <code>coins</code> equals exactly <code>100</code>.</li><li>Print both.</li></ol>`,
      starter: c`coins = 72
SWORD_PRICE = 50
`,
      solution: c`coins = 72
SWORD_PRICE = 50
can_buy = coins >= SWORD_PRICE
jackpot = coins == 100
print(can_buy)
print(jackpot)`,
      hints: ['<code>can_buy = coins >= SWORD_PRICE</code>', '<code>jackpot = coins == 100</code> (two equals signs!)'],
      tests: [
        ['can_buy is True', c`assert can_buy is True, 'With 72 coins the player can afford a 50-coin sword.'`],
        ['jackpot is False', c`assert jackpot is False, 'jackpot should be False with 72 coins.'`],
        ['Uses comparisons', c`assert '>=' in source and '==' in source, 'Use >= and == to work out the answers.'`],
        ['Prints both', c`assert 'True' in lines and 'False' in lines`],
      ],
    },
    'if-else': {
      task: `<p>A shopkeeper sells a sword for <b>50 coins</b>. Ask how many coins the player has, then:</p><ul><li>If they have <b>50 or more</b>, print <code>You bought the sword!</code></li><li>Otherwise print <code>Not enough coins - you need X more</code>, where X is how many more coins they need.</li></ul>`,
      starter: c`coins = int(input("How many coins do you have? "))
`,
      solution: c`coins = int(input("How many coins do you have? "))
if coins >= 50:
    print("You bought the sword!")
else:
    print(f"Not enough coins - you need {50 - coins} more")`,
      inputs: ['70'],
      hints: ['Start with <code>if coins >= 50:</code> and an indented print on the next line.', 'In the <code>else:</code> block, calculate <code>50 - coins</code> and put it in an f-string.'],
      tests: [
        ['70 coins buys the sword', c`assert 'You bought the sword!' in output`],
        ['Exactly 50 is enough', c`assert 'You bought the sword!' in run_with(['50']), 'Exactly 50 coins should be enough. Use >= not >.'`],
        ['35 coins needs 15 more', c`o = run_with(['35'])
assert 'bought' not in o, 'With 35 coins the player can\'t buy it.'
assert '15 more' in o, 'Expected "Not enough coins - you need 15 more".'`],
        ['10 coins needs 40 more', c`assert '40 more' in run_with(['10'])`],
      ],
    },
    elif: {
      task: `<p>Award a trophy for the player's final score:</p><ul><li><b>1000 or more</b>: <code>Gold trophy</code></li><li><b>500 to 999</b>: <code>Silver trophy</code></li><li><b>100 to 499</b>: <code>Bronze trophy</code></li><li><b>below 100</b>: <code>No trophy</code></li></ul>`,
      starter: c`score = int(input("Final score: "))
`,
      solution: c`score = int(input("Final score: "))
if score >= 1000:
    print("Gold trophy")
elif score >= 500:
    print("Silver trophy")
elif score >= 100:
    print("Bronze trophy")
else:
    print("No trophy")`,
      inputs: ['1500'],
      hints: ['Start with the best trophy: <code>if score >= 1000:</code>', 'Then <code>elif score >= 500:</code>, <code>elif score >= 100:</code> and finally <code>else:</code>'],
      tests: [
        ['1500 is Gold', c`assert 'Gold trophy' in output`],
        ['1000 is Gold', c`assert 'Gold trophy' in run_with(['1000'])`],
        ['750 is Silver', c`o = run_with(['750']); assert 'Silver trophy' in o and 'Gold' not in o`],
        ['100 is Bronze', c`assert 'Bronze trophy' in run_with(['100']), 'Exactly 100 should get Bronze.'`],
        ['99 gets no trophy', c`o = run_with(['99']); assert 'No trophy' in o and 'Bronze' not in o`],
        ['Uses elif', c`assert 'elif' in source, 'Use elif for the middle trophies.'`],
      ],
    },
    'and-or-not': {
      task: `<p>The boss door only opens for heroes who are <b>level 5 or higher</b> <i>and</i> have the <b>key</b>.</p><p>Ask for the player's level, then ask whether they have the key (they'll type <code>yes</code> or <code>no</code>). If both rules are met, print <code>The boss door opens!</code>, otherwise print <code>The door stays shut.</code></p>`,
      starter: c`level = int(input("What level are you? "))
key = input("Do you have the key? (yes/no) ")
`,
      solution: c`level = int(input("What level are you? "))
key = input("Do you have the key? (yes/no) ")
if level >= 5 and key == "yes":
    print("The boss door opens!")
else:
    print("The door stays shut.")`,
      inputs: ['7', 'yes'],
      hints: ['You need one <code>if</code> that checks two things joined with <code>and</code>.', '<code>if level >= 5 and key == "yes":</code>'],
      tests: [
        ['Level 7 with the key opens it', c`assert 'The boss door opens!' in output`],
        ['Level 5 with the key opens it', c`assert 'The boss door opens!' in run_with(['5', 'yes']), 'Exactly level 5 should be enough.'`],
        ['Level 3 with the key: shut', c`o = run_with(['3', 'yes']); assert 'stays shut' in o and 'opens' not in o`],
        ['Level 9 without the key: shut', c`o = run_with(['9', 'no']); assert 'stays shut' in o and 'opens' not in o`],
        ['Uses and', c`assert ' and ' in source`],
      ],
    },
    'for-range': {
      task: `<p>Use a <code>for</code> loop to print an <b>XP table</b> for levels 1 to 10, where each level needs 100 × the level number of XP:</p>${pre('Level 1: 100 XP\nLevel 2: 200 XP\n...\nLevel 10: 1000 XP')}`,
      starter: c`
`,
      solution: c`for level in range(1, 11):
    print(f"Level {level}: {level * 100} XP")`,
      hints: ['You want level to go from 1 to 10, so use <code>range(1, 11)</code>.', 'Inside the loop: <code>print(f"Level {level}: {level * 100} XP")</code>'],
      tests: [
        ['Starts with Level 1: 100 XP', c`assert 'Level 1: 100 XP' in lines`],
        ['Ends with Level 10: 1000 XP', c`assert 'Level 10: 1000 XP' in lines, 'Make sure your range goes up to 10 (the stop number is not included).'`],
        ['Prints all 10 levels', c`assert len([l for l in lines if l.endswith(' XP')]) == 10, 'Expected exactly 10 lines.'`],
        ['Uses a for loop', c`assert 'for ' in source and 'range(' in source`],
      ],
    },
    accumulate: {
      task: `<p>Using loops:</p><ol><li>A game has 100 levels. Clearing level <i>n</i> gives <i>n</i> coins (level 1 gives 1 coin, level 2 gives 2...). Add up the coins for clearing <b>all 100 levels</b> into <code>total</code>.</li><li>Every <b>even</b> level from 1 to 50 has a bonus chest. Count them into <code>chests</code>. (A number is even if <code>n % 2 == 0</code>.)</li></ol><p>Print both answers.</p>`,
      starter: c`total = 0

chests = 0
`,
      solution: c`total = 0
for n in range(1, 101):
    total += n

chests = 0
for n in range(1, 51):
    if n % 2 == 0:
        chests += 1

print(total)
print(chests)`,
      hints: ['For the total: <code>for n in range(1, 101):</code> then <code>total += n</code> inside.', 'For chests: loop over <code>range(1, 51)</code>, and inside, <code>if n % 2 == 0:</code> add 1 to chests.'],
      tests: [
        ['total is 5050', c`assert total == 5050, 'total is %s, expected 5050. Check your range includes 100.' % total`],
        ['chests is 25', c`assert chests == 25, 'chests is %s, expected 25.' % chests`],
        ['Uses loops', c`assert source.count('for ') + source.count('while ') >= 2, 'Use a loop for each part.'`],
        ['Prints both', c`assert '5050' in lines and '25' in lines`],
      ],
    },
    'break-continue': {
      task: `<p>Add a secret cheat code to a game! Keep asking <code>Enter cheat code: </code> until the player types <code>UPUPDOWN</code>.</p><ul><li>For each wrong code print <code>Nothing happens...</code></li><li>When they get it right, print <code>Cheat unlocked after N attempts</code>, where N is how many tries it took (including the correct one).</li></ul>`,
      starter: c`attempts = 0
`,
      solution: c`attempts = 0
while True:
    code = input("Enter cheat code: ")
    attempts += 1
    if code == "UPUPDOWN":
        print(f"Cheat unlocked after {attempts} attempts")
        break
    print("Nothing happens...")`,
      inputs: ['abc', 'hello', 'UPUPDOWN'],
      hints: ['Use <code>while True:</code>, ask for input inside it, and add 1 to attempts each time.', 'If the code is correct, print the message and <code>break</code>. Otherwise print "Nothing happens...".'],
      tests: [
        ['Unlocks on the 3rd try', c`assert 'Cheat unlocked after 3 attempts' in output, 'With abc, hello, UPUPDOWN we expected "Cheat unlocked after 3 attempts".'`],
        ['Says "Nothing happens..." twice', c`assert output.count('Nothing happens') == 2, 'There were 2 wrong codes.'`],
        ['Works first time', c`o = run_with(['UPUPDOWN']); assert 'Cheat unlocked after 1 attempts' in o and 'Nothing' not in o`],
      ],
    },
    lists: {
      task: `<ol><li>Create a list called <code>inventory</code> containing exactly <b>4</b> items your hero is carrying.</li><li>Print the <b>first</b> and the <b>last</b> item using indexing.</li><li>Your hero upgrades: change the <b>second</b> item to <code>"golden sword"</code> and print the whole list.</li></ol>`,
      starter: c`
`,
      solution: c`inventory = ["map", "rope", "torch", "apple"]
print(inventory[0])
print(inventory[-1])
inventory[1] = "golden sword"
print(inventory)`,
      hints: ['<code>inventory = ["map", "rope", "torch", "apple"]</code>', 'The second item has index 1: <code>inventory[1] = "golden sword"</code>'],
      tests: [
        ['inventory is a list of 4', c`assert isinstance(inventory, list) and len(inventory) == 4, 'inventory should be a list of exactly 4 items.'`],
        ['Second item is the golden sword', c`assert inventory[1] == 'golden sword', 'Set inventory[1] = "golden sword" (index 1 is the second item).'`],
        ['Prints first and last', c`assert 'inventory[0]' in source and ('inventory[-1]' in source or 'inventory[3]' in source), 'Print inventory[0] and inventory[-1].'`],
        ['Prints the list', c`assert str(inventory) in output, 'Print the whole list at the end with print(inventory).'`],
      ],
    },
    'list-methods': {
      task: `<p>Your hero's <code>backpack</code> starts empty. Use list methods to:</p><ol><li>Append <code>"rope"</code>, <code>"torch"</code> and <code>"map"</code> as they're found.</li><li>Remove <code>"torch"</code> (it burned out).</li><li>Insert <code>"shield"</code> at the very start.</li><li>Sort the backpack and print it.</li></ol><p>The final list should be <code>['map', 'rope', 'shield']</code>.</p>`,
      starter: c`backpack = []
`,
      solution: c`backpack = []
backpack.append("rope")
backpack.append("torch")
backpack.append("map")
backpack.remove("torch")
backpack.insert(0, "shield")
backpack.sort()
print(backpack)`,
      hints: ['<code>backpack.append("rope")</code> and so on for each item.', 'Then <code>backpack.remove("torch")</code>, <code>backpack.insert(0, "shield")</code>, <code>backpack.sort()</code>.'],
      tests: [
        ['Final backpack is correct', c`assert backpack == ['map', 'rope', 'shield'], 'backpack is %s' % backpack`],
        ['Uses append, remove, insert and sort', c`for m in ['.append(', '.remove(', '.insert(', '.sort(']:
    assert m in source, 'Use the %s) method.' % m[:-1]`],
        ['Prints the backpack', c`assert "['map', 'rope', 'shield']" in output`],
      ],
    },
    'list-loops': {
      task: `<p>A wave of enemies has these health points (<code>enemy_hp</code>). Write code that:</p><ol><li>Prints each enemy with its number, like <code>Enemy 1: 45 HP</code>.</li><li>Stores the <b>average</b> health in <code>average</code> and prints it.</li><li>Creates a list called <code>strong</code> containing only the health values that are <b>50 or more</b>.</li></ol>`,
      starter: c`enemy_hp = [45, 78, 92, 33, 67, 50]
`,
      solution: c`enemy_hp = [45, 78, 92, 33, 67, 50]
for i, hp in enumerate(enemy_hp, start=1):
    print(f"Enemy {i}: {hp} HP")

average = sum(enemy_hp) / len(enemy_hp)
print("Average:", average)

strong = []
for hp in enemy_hp:
    if hp >= 50:
        strong.append(hp)
print(strong)`,
      hints: ['Use <code>for i, hp in enumerate(enemy_hp, start=1):</code> and print <code>f"Enemy {i}: {hp} HP"</code>.', 'Average is <code>sum(enemy_hp) / len(enemy_hp)</code>. For strong, start with an empty list and append values that are <code>>= 50</code>.'],
      tests: [
        ['Prints numbered enemies', c`assert 'Enemy 1: 45 HP' in lines and 'Enemy 6: 50 HP' in lines, 'Expected lines like "Enemy 1: 45 HP" up to "Enemy 6: 50 HP".'`],
        ['average is correct', c`assert approx(average, sum(enemy_hp) / len(enemy_hp)), 'average should be sum(enemy_hp) / len(enemy_hp).'`],
        ['strong has health of 50+', c`assert strong == [78, 92, 67, 50], 'strong is %s, expected [78, 92, 67, 50]. Is 50 included?' % strong`],
      ],
    },
    'list-tricks': {
      task: `<p>A text adventure needs to understand the player's <code>command</code>:</p><ol><li>Split it into a list called <code>words</code>.</li><li>Print how many words there are.</li><li>Make <code>long_words</code>: only the words with <b>more than 4 letters</b>.</li><li>Join <code>long_words</code> with <code>" "</code> between them and print the result.</li></ol>`,
      starter: c`command = "pick up the shiny golden key from the chest"
`,
      solution: c`command = "pick up the shiny golden key from the chest"
words = command.split()
print(len(words))
long_words = [w for w in words if len(w) > 4]
print(" ".join(long_words))`,
      hints: ['<code>words = command.split()</code>, then <code>print(len(words))</code>.', '<code>long_words = [w for w in words if len(w) > 4]</code>, then <code>print(" ".join(long_words))</code>.'],
      tests: [
        ['words is the list of words', c`assert words == command.split()`],
        ['Prints the word count', c`assert '9' in lines`],
        ['long_words is correct', c`assert long_words == ['shiny', 'golden', 'chest'], 'long_words is %s' % long_words`],
        ['Prints the joined words', c`assert 'shiny golden chest' in output, 'Use " ".join(long_words).'`],
      ],
    },
    def: {
      task: `<p>Define a function called <code>game_over</code> that prints two lines: <code>GAME OVER</code> and <code>Better luck next time!</code></p><p>Then <b>call it three times</b> (the player wasn't very lucky).</p>`,
      starter: c`
`,
      solution: c`def game_over():
    print("GAME OVER")
    print("Better luck next time!")

game_over()
game_over()
game_over()`,
      hints: ['<code>def game_over():</code> then two indented print lines.', 'Call it with <code>game_over()</code> on three separate, non-indented lines.'],
      tests: [
        ['game_over is a function', c`assert callable(game_over), 'Define it with def game_over():'`],
        ['game_over prints both lines', c`o = capture(game_over); assert 'GAME OVER' in o and 'Better luck next time!' in o`],
        ['Called three times', c`assert output.count('GAME OVER') == 3, 'Expected "GAME OVER" 3 times, got %d.' % output.count('GAME OVER')`],
        ['Uses def', c`assert 'def game_over' in source`],
      ],
    },
    params: {
      task: `<p>Define a function <code>describe_monster(name, kind="goblin")</code> that prints a sentence like:</p>${pre('Grub is a goblin.')}<p>Then call it twice: once with just a name, and once with a name and a different kind of monster (e.g. <code>describe_monster("Zog", "troll")</code>).</p>`,
      starter: c`
`,
      solution: c`def describe_monster(name, kind="goblin"):
    print(f"{name} is a {kind}.")

describe_monster("Grub")
describe_monster("Zog", "troll")`,
      hints: ['<code>def describe_monster(name, kind="goblin"):</code>', 'Inside: <code>print(f"{name} is a {kind}.")</code>'],
      tests: [
        ['Default kind is goblin', c`assert 'Grub is a goblin.' in capture(describe_monster, 'Grub'), 'describe_monster("Grub") should print "Grub is a goblin."'`],
        ['Uses the kind given', c`assert 'Zog is a troll.' in capture(describe_monster, 'Zog', 'troll')`],
        ['Works with other values', c`assert 'Fizz is a fairy.' in capture(describe_monster, 'Fizz', 'fairy')`],
        ['Called at least twice', c`assert output.count(' is a ') >= 2, 'Call your function twice.'`],
      ],
    },
    return: {
      task: `<p>Write two game-rule functions that <b>return</b> (not print) their answers:</p><ol><li><code>damage(attack, defence)</code> returns attack minus defence, but <b>never less than 0</b> (a strong shield can block everything, but can't heal you!).</li><li><code>is_boss_level(level)</code> returns <code>True</code> on every 5th level (5, 10, 15...), otherwise <code>False</code>.</li></ol>`,
      starter: c`def damage(attack, defence):
    # replace this line with your code
    pass


def is_boss_level(level):
    pass


print(damage(10, 3))
print(is_boss_level(10))
`,
      solution: c`def damage(attack, defence):
    result = attack - defence
    if result < 0:
        return 0
    return result


def is_boss_level(level):
    return level % 5 == 0


print(damage(10, 3))
print(is_boss_level(10))`,
      hints: ['Work out <code>result = attack - defence</code>. If it\'s less than 0, return 0; otherwise return result.', 'A level is a boss level if <code>level % 5 == 0</code>. You can return that comparison directly.'],
      tests: [
        ['damage(10, 3) is 7', c`assert damage(10, 3) == 7, 'damage(10, 3) returned %r. Did you use return (not print)?' % damage(10, 3)`],
        ['Damage never goes below 0', c`assert damage(3, 10) == 0 and damage(5, 5) == 0, 'damage(3, 10) returned %r' % damage(3, 10)`],
        ['Levels 5 and 10 are boss levels', c`assert is_boss_level(5) is True and is_boss_level(10) is True`],
        ['Level 7 is not', c`assert is_boss_level(7) is False, 'is_boss_level(7) returned %r' % is_boss_level(7)`],
      ],
    },
    scope: {
      task: `<p>In the game's shop, <b>100 coins = 1 gem</b>. Write two converter functions, each with a docstring, that <b>return</b> the answer:</p><ul><li><code>coins_to_gems(coins)</code>: <code>coins / 100</code></li><li><code>gems_to_coins(gems)</code>: <code>gems * 100</code></li></ul><p>Print <code>gems_to_coins(3)</code> to test (it should be 300).</p>`,
      starter: c`
`,
      solution: c`def coins_to_gems(coins):
    """Convert coins into gems (100 coins = 1 gem)."""
    return coins / 100


def gems_to_coins(gems):
    """Convert gems into coins (1 gem = 100 coins)."""
    return gems * 100


print(gems_to_coins(3))`,
      hints: ['<code>def coins_to_gems(coins):</code> followed by an indented docstring and <code>return coins / 100</code>.', 'A docstring is text in triple quotes on the first line of a function: <code>"""Convert coins into gems."""</code>'],
      tests: [
        ['250 coins is 2.5 gems', c`assert approx(coins_to_gems(250), 2.5), 'Got %r' % coins_to_gems(250)`],
        ['3 gems is 300 coins', c`assert approx(gems_to_coins(3), 300)`],
        ['Converting there and back gives the same number', c`assert approx(gems_to_coins(coins_to_gems(450)), 450)`],
        ['Functions have docstrings', c`assert coins_to_gems.__doc__ and gems_to_coins.__doc__, 'Add a """docstring""" as the first line of each function.'`],
      ],
    },
    dicts: {
      task: `<p>Create a dictionary called <code>player</code> for a game save, with these keys:</p><ul><li><code>"name"</code>: the player's name (text)</li><li><code>"level"</code>: a number</li><li><code>"inventory"</code>: a <b>list</b> of at least 2 items</li></ul><p>The player just found treasure: <b>add</b> a new key <code>"gold"</code> with the value <code>100</code>. Then print the player's name using the dictionary.</p>`,
      starter: c`
`,
      solution: c`player = {
    "name": "Aria",
    "level": 4,
    "inventory": ["sword", "potion"],
}
player["gold"] = 100
print(player["name"])`,
      hints: ['<code>player = {"name": "Aria", "level": 4, "inventory": ["sword", "potion"]}</code>', 'Add the gold with <code>player["gold"] = 100</code>, then <code>print(player["name"])</code>.'],
      tests: [
        ['player is a dictionary', c`assert isinstance(player, dict)`],
        ['Has name, level and inventory', c`for k in ['name', 'level', 'inventory']:
    assert k in player, 'Missing the key "%s".' % k
assert isinstance(player['inventory'], list) and len(player['inventory']) >= 2, 'inventory should be a list with at least 2 items.'`],
        ['gold is 100', c`assert player.get('gold') == 100, 'Add player["gold"] = 100.'`],
        ['Prints the name', c`assert str(player['name']) in output and 'player[' in source.replace('player["gold"]', '').replace("player['gold']", ''), 'Print it from the dictionary with print(player["name"]).'`],
      ],
    },
    'dict-loops': {
      task: `<p>After a dungeon run, count the loot! Count how many times each item appears in <code>loot</code>, storing the result in a dictionary called <code>counts</code> (e.g. <code>counts["coin"]</code> should be 3). Then loop through <code>counts</code> and print each item and its count like <code>coin: 3</code>.</p>`,
      starter: c`loot = ["coin", "gem", "coin", "potion", "coin", "gem"]
counts = {}
`,
      solution: c`loot = ["coin", "gem", "coin", "potion", "coin", "gem"]
counts = {}
for item in loot:
    counts[item] = counts.get(item, 0) + 1

for item, n in counts.items():
    print(f"{item}: {n}")`,
      hints: ['Loop with <code>for item in loot:</code>, then inside: <code>counts[item] = counts.get(item, 0) + 1</code>', 'To print: <code>for item, n in counts.items():</code> then <code>print(f"{item}: {n}")</code>'],
      tests: [
        ['counts is correct', c`assert counts == {'coin': 3, 'gem': 2, 'potion': 1}, 'counts is %s' % counts`],
        ['Uses a loop', c`assert 'for ' in source`],
        ['Prints each count', c`for t in ['coin: 3', 'gem: 2', 'potion: 1']:
    assert t in lines, 'Expected a line "%s".' % t`],
      ],
    },
    'tuples-sets': {
      task: `<ol><li>The list <code>collected</code> has duplicates. Create <code>unique_items</code>: a <b>sorted list</b> with each item only once.</li><li>The player's spawn point is the tuple <code>spawn</code>. Unpack it into two variables called <code>x</code> and <code>y</code>.</li></ol>`,
      starter: c`collected = ["gem", "key", "gem", "coin", "key", "gem", "map"]
spawn = (120, 340)
`,
      solution: c`collected = ["gem", "key", "gem", "coin", "key", "gem", "map"]
spawn = (120, 340)
unique_items = sorted(set(collected))
print(unique_items)
x, y = spawn
print(x, y)`,
      hints: ['<code>set(collected)</code> removes duplicates, and <code>sorted(...)</code> turns it into a sorted list.', 'Unpack with <code>x, y = spawn</code>.'],
      tests: [
        ['unique_items is correct', c`assert unique_items == ['coin', 'gem', 'key', 'map'], 'unique_items is %s' % (unique_items,)`],
        ['x and y are unpacked', c`assert x == 120 and y == 340`],
        ['Uses a set', c`assert 'set(' in source`],
      ],
    },
    'try-except': {
      task: `<p>A level-select screen asks <code>Choose a level: </code>.</p><ul><li>If the player types a whole number, print <code>Loading level X...</code></li><li>If they type something that isn't a number, print <code>That's not a level number!</code> instead of crashing.</li></ul>`,
      starter: c`
`,
      solution: c`try:
    level = int(input("Choose a level: "))
    print(f"Loading level {level}...")
except ValueError:
    print("That's not a level number!")`,
      inputs: ['3'],
      hints: ['Put the <code>int(input(...))</code> and the print inside a <code>try:</code> block.', 'Add <code>except ValueError:</code> with the friendly message.'],
      tests: [
        ['3 loads level 3', c`assert 'Loading level 3...' in output`],
        ['"abc" does not crash', c`o = run_with(['abc']); assert "That's not a level number!" in o, 'Typing abc should print: That\'s not a level number!'`],
        ['12 loads level 12', c`assert 'Loading level 12...' in run_with(['12'])`],
        ['Uses try/except', c`assert 'try:' in source and 'except' in source`],
      ],
    },
    debugging: {
      task: `<p>This <code>average_score</code> function is supposed to return the average of a list of scores, but it has <b>two bugs</b>. Find and fix them!</p><p>Tip: run it first and read the error, then use print debugging to check the total.</p>`,
      starter: c`def average_score(scores):
    total = 0
    for s in scores:
        total = s
    return total / len(score)


print(average_score([1, 2, 3]))      # should print 2.0
print(average_score([10, 20]))       # should print 15.0`,
      solution: c`def average_score(scores):
    total = 0
    for s in scores:
        total += s
    return total / len(scores)


print(average_score([1, 2, 3]))
print(average_score([10, 20]))`,
      hints: ['One bug causes a NameError. Look closely at the spelling of the variable on the return line.', 'The other bug: <code>total = s</code> replaces the total each time. It should <i>add</i> to it.'],
      tests: [
        ['average_score([1, 2, 3]) is 2', c`assert approx(average_score([1, 2, 3]), 2), 'Got %r' % average_score([1, 2, 3])`],
        ['average_score([10, 20]) is 15', c`assert approx(average_score([10, 20]), 15)`],
        ['average_score([7]) is 7', c`assert approx(average_score([7]), 7)`],
        ['average_score([2, 4, 6, 8]) is 5', c`assert approx(average_score([2, 4, 6, 8]), 5)`],
      ],
    },
    files: {
      task: `<ol><li>Save the high-score table: write the <code>scores</code> list to a file called <code>scores.txt</code>, <b>one score per line</b>.</li><li>Then open the file again, read it back, and store the number of lines in a variable called <code>line_count</code>.</li><li>Print <code>line_count</code>.</li></ol>`,
      starter: c`scores = ["Ava 120", "Ben 340", "Cal 90"]
`,
      solution: c`scores = ["Ava 120", "Ben 340", "Cal 90"]

with open("scores.txt", "w") as f:
    for entry in scores:
        f.write(entry + "\n")

with open("scores.txt") as f:
    lines = f.readlines()

line_count = len(lines)
print(line_count)`,
      hints: ['Open with <code>"w"</code> and loop over scores, writing <code>entry + "\\n"</code> each time.', 'Read back with <code>f.readlines()</code> (gives a list of lines) and use <code>len()</code>.'],
      tests: [
        ['scores.txt has the right lines', c`import os
assert os.path.exists('scores.txt'), 'scores.txt was not created.'
got = [l.strip() for l in open('scores.txt').read().strip().splitlines()]
assert got == scores, 'The file contains %s' % got`],
        ['line_count is 3', c`assert line_count == 3, 'line_count is %r' % line_count`],
        ['Reads the file back', c`assert source.count('open(') >= 2, 'Open the file a second time to read it.'`],
      ],
    },
    classes: {
      task: `<p>Create a class called <code>Monster</code>:</p><ul><li><code>__init__(self, name, level)</code> stores <code>name</code> and <code>level</code> as attributes.</li><li>A method <code>roar(self)</code> that <b>returns</b> the text <code>"Grub roars!"</code> (using the monster's own name).</li><li>A method <code>xp_reward(self)</code> that <b>returns</b> the XP for defeating it: level × 10.</li></ul><p>Create a monster and print the results of both methods.</p>`,
      starter: c`class Monster:
    def __init__(self, name, level):
        pass
`,
      solution: c`class Monster:
    def __init__(self, name, level):
        self.name = name
        self.level = level

    def roar(self):
        return f"{self.name} roars!"

    def xp_reward(self):
        return self.level * 10


grub = Monster("Grub", 2)
print(grub.roar())
print(grub.xp_reward())`,
      hints: ['In <code>__init__</code>: <code>self.name = name</code> and <code>self.level = level</code>.', 'Methods need <code>self</code>: <code>def roar(self):</code> then <code>return f"{self.name} roars!"</code>'],
      tests: [
        ['Monster stores name and level', c`m = Monster("Fang", 4)
assert m.name == "Fang" and m.level == 4, 'Store them with self.name = name and self.level = level.'`],
        ['roar() returns the right text', c`assert Monster("Grub", 2).roar() == "Grub roars!", 'Monster("Grub", 2).roar() returned %r' % Monster("Grub", 2).roar()`],
        ['roar() uses the monster\'s own name', c`assert Monster("Zog", 1).roar() == "Zog roars!"`],
        ['xp_reward() is level x 10', c`assert Monster("Grub", 2).xp_reward() == 20 and Monster("Boss", 10).xp_reward() == 100`],
      ],
    },
    'objects-state': {
      task: `<p>Create a <code>Wallet</code> class for a game's shop:</p><ul><li><code>__init__(self, owner)</code> stores the owner and sets <code>self.coins = 0</code>.</li><li><code>earn(self, amount)</code> adds coins.</li><li><code>spend(self, amount)</code>: if there are enough coins, take them away and return <code>True</code>. If not, leave the coins alone and return <code>False</code>.</li></ul>`,
      starter: c`class Wallet:
    def __init__(self, owner):
        pass
`,
      solution: c`class Wallet:
    def __init__(self, owner):
        self.owner = owner
        self.coins = 0

    def earn(self, amount):
        self.coins += amount

    def spend(self, amount):
        if amount > self.coins:
            return False
        self.coins -= amount
        return True


w = Wallet("Aria")
w.earn(100)
print(w.spend(30), w.coins)
print(w.spend(500), w.coins)`,
      hints: ['In <code>__init__</code>: <code>self.owner = owner</code> and <code>self.coins = 0</code>. earn is <code>self.coins += amount</code>.', 'In spend: <code>if amount > self.coins: return False</code>. Otherwise subtract and <code>return True</code>.'],
      tests: [
        ['A new wallet has 0 coins', c`w = Wallet("T"); assert w.coins == 0 and w.owner == "T"`],
        ['earn adds coins', c`w = Wallet("T"); w.earn(50); w.earn(25); assert w.coins == 75, 'coins is %r' % w.coins`],
        ['spend works when there is enough', c`w = Wallet("T"); w.earn(100)
assert w.spend(40) is True, 'spend should return True when it succeeds.'
assert w.coins == 60`],
        ['spend refuses when there is not enough', c`w = Wallet("T"); w.earn(20)
assert w.spend(50) is False, 'spend should return False when there are not enough coins.'
assert w.coins == 20, 'The coins should not change when spending fails.'`],
      ],
    },
  };
  for (const [id, ch] of Object.entries(RETHEME)) if (lessons[id]) Object.assign(lessons[id].challenge, ch);

  /* ---------------- Game Labs ---------------- */
  // A lab's code is a working game with one or more "@@" lines. The learner's starter
  // fills those lines with a placeholder; the solution fills them with the real code.
  const fill = (base, parts) => { let i = 0; return base.replace(/^( *)@@$/gm, (m, ind) => (parts[i++] || '').split('\n').map(l => (l ? ind + l : l)).join('\n')); };
  const MARK = '# ✏️ ---------- YOUR CODE STARTS HERE ----------';
  const END = '# ✏️ ---------- YOUR CODE ENDS HERE ------------';
  const HEAD = (title, extra) => `# ============ GAME LAB: ${title} ============\n${extra ? extra + '\n' : ''}# Most of this code uses things you haven't learned yet. Don't worry:\n# you'll learn every part of it during the course.\n# For now, only change the lines between the ✏️ markers.\n`;
  const LAB_TIP = ['tip', `<b>How Game Labs work:</b> press <b>▶ Run</b> to play the game, then improve it by changing <b>only the lines between the ✏️ markers</b>. Changing an existing game like this is called <b>modding</b>, and it's how lots of professional game developers got started.`];

  function makeLab({ id, title, intro, base, mine, theirs, task, hints, tests, inputs }) {
    return {
      id, title: '🎮 Game Lab: ' + title, minutes: 15, lab: true,
      blocks: [['p', intro], LAB_TIP], quiz: [],
      challenge: { game: true, task, hints, tests, inputs, solution: fill(base, mine), starter: fill(base, theirs) },
    };
  }

  const LABS = {
    m1: makeLab({
      id: 'lab-starfield', title: 'Your First Game Screen',
      intro: 'Time for your first <b>Game Lab</b>! 🚀 Below is a real, working game: a spaceship flying through the stars. You\'ll make it your own using <code>print()</code> and text in quotes, the things you\'ve just learned.',
      base: HEAD('Starfield') + c`
import random

stars = []
for i in range(80):
    stars.append((random.randint(0, 600), random.randint(0, 400)))
ship_x = 300

${MARK}
@@
${END}


def update():
    global ship_x
    if keyboard.left:
        ship_x -= 5
    if keyboard.right:
        ship_x += 5
    ship_x = max(30, min(ship_x, 570))


def draw():
    screen.fill("black")
    for x, y in stars:
        screen.circle(x, y, 2, "white")
    screen.text(TITLE, 300, 70, 44, "gold", center=True)
    screen.text(MESSAGE, 300, 120, 22, "white", center=True)
    screen.emoji("🚀", ship_x, 320, 60)`,
      theirs: [c`TITLE = "MY GAME"
MESSAGE = "Use the arrow keys to fly"
print("Change me!")`],
      mine: [c`TITLE = "STAR RUNNER"
MESSAGE = "Fly through the stars!"
print("Game started!")
print("Good luck, pilot!")`],
      task: `<ol><li>Press <b>▶ Run</b>, click the game and fly with the arrow keys.</li><li>Change the text in quotes after <code>TITLE =</code> to your own game's name, and the text after <code>MESSAGE =</code> to a new message.</li><li>Replace <code>print("Change me!")</code> with two prints: <code>Game started!</code> and <code>Good luck, pilot!</code></li></ol><p>Run it again to see your changes, then press <b>✓ Check my code</b>.</p>`,
      hints: ['Keep the quotes: <code>TITLE = "SPACE DASH"</code>.', 'Two separate lines: <code>print("Game started!")</code> and <code>print("Good luck, pilot!")</code>.'],
      tests: [
        ['New title', c`assert isinstance(TITLE, str) and TITLE.strip() and TITLE != "MY GAME", 'Change TITLE to your own game name.'`],
        ['New message', c`assert isinstance(MESSAGE, str) and MESSAGE.strip() and MESSAGE != "Use the arrow keys to fly", 'Change MESSAGE to something new.'`],
        ['The title appears on screen', c`assert TITLE in texts()`],
        ['Prints "Game started!"', c`assert 'Game started!' in output and 'Change me!' not in output`],
        ['Prints "Good luck, pilot!"', c`assert 'Good luck, pilot!' in output`],
      ],
    }),
    m2: makeLab({
      id: 'lab-tune', title: 'Tune the Game',
      intro: 'Dodge the falling rocks! 🪨 Every game is controlled by <b>variables</b>: how fast things move, how many lives you get, what colours are used. Game designers spend ages "tuning" these numbers until a game feels just right. Now it\'s your turn.',
      base: HEAD('Rock Dodge') + c`
import random

${MARK}
@@
${END}

player_x = 300
lives = LIVES
score = 0
rocks = []
timer = 0


def update():
    global player_x, lives, score, rocks, timer
    if lives <= 0:
        return
    if keyboard.left:
        player_x -= PLAYER_SPEED
    if keyboard.right:
        player_x += PLAYER_SPEED
    player_x = max(20, min(player_x, WIDTH - 20))
    timer += 1
    if timer % 40 == 0:
        rocks.append([random.randint(20, WIDTH - 20), -20])
    for r in rocks:
        r[1] += ROCK_SPEED
        if abs(r[0] - player_x) < 30 and abs(r[1] - 350) < 30:
            lives -= 1
            r[1] = HEIGHT + 100
    score += 1
    rocks = [r for r in rocks if r[1] < HEIGHT + 50]


def draw():
    screen.fill(BACKGROUND)
    for x, y in rocks:
        screen.emoji("🪨", x, y, 36)
    screen.emoji(PLAYER, player_x, 350, 44)
    screen.text(f"Time: {score // 60}s   Lives: {lives}", 10, 10, 22, "white")
    if lives <= 0:
        screen.text("GAME OVER", WIDTH / 2, 180, 56, "red", center=True)`,
      theirs: [c`PLAYER = "🐱"
PLAYER_SPEED = 3
ROCK_SPEED = 2
LIVES = 3
BACKGROUND = "darkslategray"`],
      mine: [c`PLAYER = "🐶"
PLAYER_SPEED = 8
ROCK_SPEED = PLAYER_SPEED / 2
LIVES = 5
BACKGROUND = "midnightblue"`],
      task: `<p>Play it first: it's quite hard! Then tune the variables:</p><ol><li>Change <code>PLAYER</code> to any other emoji.</li><li>Make <code>PLAYER_SPEED</code> <b>8</b> and <code>LIVES</code> <b>5</b>.</li><li>Change <code>BACKGROUND</code> to <code>"midnightblue"</code>.</li><li>Make <code>ROCK_SPEED</code> <b>calculated</b> as half of <code>PLAYER_SPEED</code> (use the variable and <code>/</code>, don't just type 4).</li></ol><p>Play again. Feel the difference?</p>`,
      hints: ['Emoji go in quotes like text: <code>PLAYER = "🐶"</code>. On Windows press Windows key + . to open the emoji picker.', '<code>ROCK_SPEED = PLAYER_SPEED / 2</code>'],
      tests: [
        ['New player emoji', c`assert isinstance(PLAYER, str) and PLAYER.strip() and PLAYER != "🐱", 'Pick a different emoji for PLAYER.'`],
        ['PLAYER_SPEED is 8', c`assert PLAYER_SPEED == 8`],
        ['LIVES is 5', c`assert LIVES == 5 and g['lives'] == 5`],
        ['BACKGROUND is midnightblue', c`assert BACKGROUND == "midnightblue"`],
        ['ROCK_SPEED is half PLAYER_SPEED', c`assert ROCK_SPEED == 4, 'ROCK_SPEED should be 4.'
assert 'PLAYER_SPEED/2' in source.replace(' ', ''), 'Calculate it with PLAYER_SPEED / 2.'`],
      ],
    }),
    m3: makeLab({
      id: 'lab-hero', title: 'Name Your Hero',
      intro: 'A wizard collecting gems 💎, but this wizard needs a name! You\'ll use <code>input()</code>, string methods and an f-string to personalise the game. When you press Run, a box will pop up asking for your hero\'s name before the game starts.',
      base: HEAD('Gem Wizard') + c`
import random

${MARK}
@@
${END}

hero_x, hero_y = 300, 220
gem_x, gem_y = 150, 150
gems = 0


def update():
    global hero_x, hero_y, gem_x, gem_y, gems
    if keyboard.left:
        hero_x -= 4
    if keyboard.right:
        hero_x += 4
    if keyboard.up:
        hero_y -= 4
    if keyboard.down:
        hero_y += 4
    if abs(hero_x - gem_x) < 35 and abs(hero_y - gem_y) < 35:
        gems += 1
        gem_x = random.randint(30, 570)
        gem_y = random.randint(100, 360)


def draw():
    screen.fill("darkgreen")
    screen.text(hero_upper, 300, 30, 32, "gold", center=True)
    screen.text(greeting, 300, 65, 20, "white", center=True)
    screen.emoji("💎", gem_x, gem_y, 34)
    screen.emoji("🧙", hero_x, hero_y, 50)
    screen.text(f"Gems: {gems}", 10, 370, 22, "white")`,
      theirs: [c`hero = "Hero"
hero_upper = hero
greeting = "Hello"`],
      mine: [c`hero = input("What is your hero called? ")
hero_upper = hero.upper()
greeting = f"Go, {hero}! Collect the gems!"`],
      task: `<ol><li>Make <code>hero</code> ask the player <code>What is your hero called? </code> using <code>input()</code>.</li><li>Make <code>hero_upper</code> the hero's name in CAPITALS, using a string method.</li><li>Make <code>greeting</code> an <b>f-string</b> that says <code>Go, NAME! Collect the gems!</code> with the hero's name in it.</li></ol><p>Run it and type a name to see it on screen.</p>`,
      inputs: ['Zed'],
      hints: ['<code>hero = input("What is your hero called? ")</code> and <code>hero_upper = hero.upper()</code>', '<code>greeting = f"Go, {hero}! Collect the gems!"</code>'],
      tests: [
        ['Asks for the name', c`assert 'input(' in source and hero == 'Zed', 'Use input() to ask for the hero\'s name.'`],
        ['Name in capitals', c`assert hero_upper == 'ZED', 'hero_upper should be %r but is %r' % ('ZED', hero_upper)`],
        ['Greeting uses an f-string', c`assert greeting == 'Go, Zed! Collect the gems!', 'greeting is %r' % greeting
assert 'f"' in source or "f'" in source`],
        ['The name appears on screen', c`assert 'ZED' in texts()`],
      ],
    }),
    m4: makeLab({
      id: 'lab-rules', title: 'Rules of the Game',
      intro: 'Collect coins 🪙 and avoid bombs 💣. There\'s just one problem: this game has <b>no rules</b>. You can\'t win, you can\'t lose, and nothing changes when you\'re in danger. Use <code>if</code>, <code>elif</code> and <code>else</code> to write the rules.',
      base: HEAD('Coin Rush') + c`
import random

player_x, player_y = 300, 200
coin = [100, 100]
bomb = [450, 300]
score = 0
lives = 3
state = "playing"
colour = "lime"


def update():
    global player_x, player_y, score, lives, state, colour
    ${MARK}
    @@
    ${END}
    if state != "playing":
        return
    if keyboard.left:
        player_x -= 4
    if keyboard.right:
        player_x += 4
    if keyboard.up:
        player_y -= 4
    if keyboard.down:
        player_y += 4
    if abs(player_x - coin[0]) < 30 and abs(player_y - coin[1]) < 30:
        score += 1
        coin[0], coin[1] = random.randint(30, 570), random.randint(30, 370)
    if abs(player_x - bomb[0]) < 30 and abs(player_y - bomb[1]) < 30:
        lives -= 1
        bomb[0], bomb[1] = random.randint(30, 570), random.randint(30, 370)


def draw():
    screen.fill("black")
    screen.emoji("🪙", coin[0], coin[1], 34)
    screen.emoji("💣", bomb[0], bomb[1], 34)
    screen.circle(player_x, player_y, 20, colour)
    screen.text(f"Coins: {score}/10   Lives: {lives}", 10, 10, 22, "white")
    if state == "win":
        screen.text("YOU WIN!", 300, 200, 64, "gold", center=True)
    elif state == "lose":
        screen.text("GAME OVER", 300, 200, 64, "red", center=True)`,
      theirs: [c`# Rule 1: 10 or more coins: change state to "win"
# Rule 2: otherwise, if there are no lives left: change state to "lose"
# Rule 3: if there is exactly 1 life left, colour is "red", otherwise "lime"
pass`],
      mine: [c`if score >= 10:
    state = "win"
elif lives <= 0:
    state = "lose"
if lives == 1:
    colour = "red"
else:
    colour = "lime"`],
      task: `<p>Write three rules between the markers (keep them indented like the comments are):</p><ol><li>If <code>score</code> is <b>10 or more</b>, set <code>state</code> to <code>"win"</code>.</li><li><b>Otherwise</b>, if <code>lives</code> is <b>0 or less</b>, set <code>state</code> to <code>"lose"</code>.</li><li>If there is <b>exactly 1</b> life left, set <code>colour</code> to <code>"red"</code> (a danger warning!), otherwise <code>"lime"</code>.</li></ol>`,
      hints: ['Rules 1 and 2 are one if/elif: <code>if score >= 10:</code> ... <code>elif lives &lt;= 0:</code> ...', 'Rule 3 is a separate if/else: <code>if lives == 1:</code> (two equals signs to compare!)'],
      tests: [
        ['10 coins wins', c`hold(); g.update(player_x=300, player_y=200, coin=[50, 50], bomb=[550, 350], score=10, lives=3, state='playing'); frames(1)
assert g['state'] == 'win', 'With 10 coins the state should become "win".'`],
        ['No lives loses', c`hold(); g.update(player_x=300, player_y=200, coin=[50, 50], bomb=[550, 350], score=2, lives=0, state='playing'); frames(1)
assert g['state'] == 'lose', 'With 0 lives the state should become "lose".'`],
        ['Otherwise keep playing', c`hold(); g.update(player_x=300, player_y=200, coin=[50, 50], bomb=[550, 350], score=3, lives=2, state='playing'); frames(1)
assert g['state'] == 'playing'`],
        ['Red when on the last life', c`hold(); g.update(player_x=300, player_y=200, coin=[50, 50], bomb=[550, 350], score=0, lives=1, state='playing'); frames(1)
assert g['colour'] == 'red'
g.update(lives=3); frames(1); assert g['colour'] == 'lime', 'With more lives the colour should go back to "lime".'`],
      ],
    }),
    m5: makeLab({
      id: 'lab-invaders', title: 'Invader Wave',
      intro: 'Space invaders are coming! 👾 Right now there\'s only one. Real arcade games draw whole waves of enemies with <b>loops</b>, and you\'re about to do the same, with just a few lines of code.',
      base: HEAD('Invader Wave') + c`
wave_x = 0
direction = 1
ship_x = 300


def update():
    global wave_x, direction, ship_x
    wave_x += direction
    if wave_x > 60 or wave_x < -40:
        direction = -direction
    if keyboard.left:
        ship_x -= 5
    if keyboard.right:
        ship_x += 5


def draw():
    screen.fill("black")
    ${MARK}
    @@
    ${END}
    screen.emoji("🚀", ship_x, 360, 44)`,
      theirs: [c`# Draw 3 rows of 8 invaders. Here's just one, at column 0 in row 0:
screen.emoji("👾", 60 + wave_x, 60, 40)`],
      mine: [c`for row in range(3):
    for col in range(8):
        screen.emoji("👾", 60 + col * 65 + wave_x, 60 + row * 50, 40)`],
      task: `<p>Use <b>nested loops</b> to draw <b>3 rows of 8 invaders</b>:</p><ul><li>An outer loop for the row (0 to 2) and an inner loop for the column (0 to 7).</li><li>Each invader's x is <code>60 + col * 65 + wave_x</code> (so the wave still moves).</li><li>Each invader's y is <code>60 + row * 50</code>.</li></ul>`,
      hints: ['<code>for row in range(3):</code> with <code>for col in range(8):</code> indented inside it.', 'Inside the inner loop: <code>screen.emoji("👾", 60 + col * 65 + wave_x, 60 + row * 50, 40)</code>'],
      tests: [
        ['Draws 24 invaders', c`inv = [k for k in drawn() if k[0] == 'emoji' and k[1] == '👾']
assert len(inv) >= 24, 'Found %d invaders, expected 24.' % len(inv)`],
        ['3 rows and 8 columns', c`inv = [k for k in drawn() if k[0] == 'emoji' and k[1] == '👾']
assert len(set(k[3] for k in inv)) >= 3, 'The invaders should be on 3 different rows (different y).'
assert len(set(k[2] for k in inv)) >= 8, 'Each row should have 8 invaders at different x positions.'`],
        ['The wave still moves', c`g['wave_x'] = 0; a = [k[2] for k in drawn() if k[0] == 'emoji' and k[1] == '👾']
g['wave_x'] = 30; b = [k[2] for k in drawn() if k[0] == 'emoji' and k[1] == '👾']
assert a != b, 'Add wave_x to each invader\'s x.'`],
        ['Uses nested loops', c`assert source.count('for ') >= 2`],
      ],
    }),
    m6: makeLab({
      id: 'lab-inventory', title: 'Treasure Hunter',
      intro: 'Explore the cave and grab the treasure 💎🗡️🧪. But the treasure goes nowhere, because the game has no <b>inventory</b> yet. Build one with a list!',
      base: HEAD('Treasure Hunter', '# Walk over treasure to pick it up. Your bag holds 5 things.') + c`
import random

ITEMS = ["💎", "🗡️", "🧪", "🔑", "🪙", "🍎", "📜"]
player_x, player_y = 300, 180
treasures = []
for i in range(4):
    treasures.append({"x": random.randint(40, 560), "y": random.randint(40, 300), "item": random.choice(ITEMS)})
inventory = []
found = None


def update():
    global player_x, player_y, found
    if keyboard.left:
        player_x -= 4
    if keyboard.right:
        player_x += 4
    if keyboard.up:
        player_y -= 4
    if keyboard.down:
        player_y += 4
    found = None
    for t in treasures:
        if abs(player_x - t["x"]) < 30 and abs(player_y - t["y"]) < 30:
            found = t["item"]
            t["x"], t["y"] = random.randint(40, 560), random.randint(40, 300)
            t["item"] = random.choice(ITEMS)
    if found is not None:
        ${MARK}
        @@
        ${END}


def draw():
    screen.fill("saddlebrown")
    for t in treasures:
        screen.emoji(t["item"], t["x"], t["y"], 34)
    screen.emoji("🧝", player_x, player_y, 46)
    screen.rect(0, 340, 600, 60, "black")
    ${MARK}
    @@
    ${END}`,
      theirs: [c`# Add found to the inventory. If there are more than 5 things in it,
# remove the oldest one (the first): inventory.pop(0)
pass`, c`# Draw each item in the inventory along the black bar, 50 pixels apart
screen.text("Your bag is empty...", 20, 360, 20, "white")`],
      mine: [c`inventory.append(found)
if len(inventory) > 5:
    inventory.pop(0)`, c`for i in range(len(inventory)):
    screen.emoji(inventory[i], 40 + i * 50, 370, 36)`],
      task: `<p>There are two places to write code:</p><ol><li><b>In update():</b> when treasure is <code>found</code>, append it to <code>inventory</code>. If the inventory then has <b>more than 5</b> things, remove the oldest one with <code>inventory.pop(0)</code> (pop with a 0 removes the <i>first</i> item).</li><li><b>In draw():</b> replace the "empty" message with a loop that draws every item in the inventory as an emoji along the black bar: item number <code>i</code> at x = <code>40 + i * 50</code>, y = <code>370</code>, size 36.</li></ol>`,
      hints: ['First part: <code>inventory.append(found)</code>, then <code>if len(inventory) > 5:</code> and <code>inventory.pop(0)</code>.', 'Second part: <code>for i in range(len(inventory)):</code> then <code>screen.emoji(inventory[i], 40 + i * 50, 370, 36)</code>.'],
      tests: [
        ['Picks up treasure', c`hold(); g.update(player_x=300, player_y=200, inventory=[]); g['treasures'] = [{'x': 300, 'y': 200, 'item': '💎'}]
frames(1); assert g['inventory'] == ['💎'], 'inventory is %r' % (g['inventory'],)`],
        ['The bag holds 5 things', c`hold(); g.update(player_x=300, player_y=200, inventory=['a', 'b', 'c', 'd', 'e']); g['treasures'] = [{'x': 300, 'y': 200, 'item': '🔑'}]
frames(1); assert g['inventory'] == ['b', 'c', 'd', 'e', '🔑'], 'inventory is %r. The oldest (first) item should be removed.' % (g['inventory'],)`],
        ['Draws the inventory', c`g['inventory'] = ['🗡️', '🧪', '🔑']
em = [k for k in drawn() if k[0] == 'emoji' and k[1] in ('🗡️', '🧪', '🔑') and k[3] == 370]
assert len(em) >= 3 and len(set(k[2] for k in em)) >= 3, 'Draw each inventory item at y = 370, 50 pixels apart.'`],
      ],
    }),
    m7: makeLab({
      id: 'lab-powerups', title: 'Power-Up Functions',
      intro: 'A squirrel 🐿️ collecting power-ups: ⚡ doubles your speed, 🐌 halves it, and 🍀 is worth 5 points. The game calls two functions that you need to write. Without them, nothing works!',
      base: HEAD('Power-Ups') + c`
import random

${MARK}
@@
${END}

POWER_UPS = ["⚡", "🐌", "🍀"]
player_x, player_y = 300, 200
speed = 4
score = 0
pickups = [{"x": random.randint(30, 570), "y": random.randint(30, 370), "kind": random.choice(POWER_UPS)} for i in range(3)]


def update():
    global player_x, player_y, speed, score
    if keyboard.left:
        player_x -= speed
    if keyboard.right:
        player_x += speed
    if keyboard.up:
        player_y -= speed
    if keyboard.down:
        player_y += speed
    player_x = max(20, min(player_x, 580))
    player_y = max(20, min(player_y, 380))
    for p in pickups:
        if distance(player_x, player_y, p["x"], p["y"]) < 35:
            speed = apply_power_up(p["kind"], speed)
            if p["kind"] == "🍀":
                score += 5
            p["x"], p["y"] = random.randint(30, 570), random.randint(30, 370)
            p["kind"] = random.choice(POWER_UPS)
    speed = max(1, min(speed, 16))


def draw():
    screen.fill("teal")
    for p in pickups:
        screen.emoji(p["kind"], p["x"], p["y"], 34)
    screen.emoji("🐿️", player_x, player_y, 46)
    screen.text(f"Speed: {speed}   Score: {score}", 10, 10, 22, "white")`,
      theirs: [c`def distance(x1, y1, x2, y2):
    # return the distance between (x1, y1) and (x2, y2)
    return 1000


def apply_power_up(kind, speed):
    # return the new speed
    return speed`],
      mine: [c`def distance(x1, y1, x2, y2):
    return ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5


def apply_power_up(kind, speed):
    if kind == "⚡":
        return speed * 2
    elif kind == "🐌":
        return speed / 2
    return speed`],
      task: `<p>Write the two functions the game needs:</p><ol><li><code>distance(x1, y1, x2, y2)</code> returns how far apart two points are. Use Pythagoras: the distance is <code>((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5</code> (<code>** 0.5</code> means square root).</li><li><code>apply_power_up(kind, speed)</code> returns the new speed: double it for <code>"⚡"</code>, halve it for <code>"🐌"</code>, and keep it the same for anything else.</li></ol>`,
      hints: ['<code>return ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5</code>', 'Use <code>if kind == "⚡": return speed * 2</code>, then <code>elif</code> for the snail, and finally <code>return speed</code>.'],
      tests: [
        ['distance works', c`assert approx(distance(0, 0, 3, 4), 5), 'distance(0, 0, 3, 4) should be 5, got %r' % distance(0, 0, 3, 4)
assert approx(distance(10, 10, 10, 10), 0) and approx(distance(1, 2, 7, 10), 10)`],
        ['⚡ doubles speed', c`assert apply_power_up("⚡", 4) == 8`],
        ['🐌 halves speed', c`assert apply_power_up("🐌", 4) == 2`],
        ['Anything else keeps it the same', c`assert apply_power_up("🍀", 4) == 4`],
      ],
    }),
    m8: makeLab({
      id: 'lab-monsters', title: 'Monster Maker',
      intro: 'Monsters drift across the screen and you <b>click</b> them to catch them. Each kind of monster is described by a <b>dictionary</b> of stats, and the game picks randomly from all the kinds you create. Time to design some monsters!',
      base: HEAD('Monster Catcher', '# Click the monsters to catch them!') + c`
import random

${MARK}
@@
${END}

print("Monster types:", len(MONSTERS))
monsters = []
timer = 0
score = 0


def update():
    global timer, monsters
    timer += 1
    if timer % 45 == 0:
        kind = random.choice(list(MONSTERS))
        info = MONSTERS[kind]
        monsters.append({"x": -30, "y": random.randint(70, 370), "emoji": info["emoji"],
                         "speed": info["speed"], "points": info["points"]})
    for m in monsters:
        m["x"] += m["speed"]
    monsters = [m for m in monsters if m["x"] < WIDTH + 40]


def on_mouse_down(x, y):
    global score
    for m in monsters:
        if abs(m["x"] - x) < 30 and abs(m["y"] - y) < 30:
            score += m["points"]
            m["x"] = WIDTH + 100


def draw():
    screen.fill("darkolivegreen")
    for m in monsters:
        screen.emoji(m["emoji"], m["x"], m["y"], 44)
    screen.text(f"Score: {score}", 10, 10, 24, "white")
    screen.text("Click the monsters!", 10, 40, 18, "white")`,
      theirs: [c`MONSTERS = {
    "ghost": {"emoji": "👻", "speed": 1, "points": 10},
}`],
      mine: [c`MONSTERS = {
    "ghost": {"emoji": "👻", "speed": 1, "points": 10},
    "bat": {"emoji": "🦇", "speed": 4, "points": 30},
    "dragon": {"emoji": "🐉", "speed": 2, "points": 50},
}`],
      task: `<p>Add <b>at least 2 new kinds of monster</b> to the <code>MONSTERS</code> dictionary. Each one needs its own name as the key, and a dictionary with:</p><ul><li><code>"emoji"</code>: how it looks</li><li><code>"speed"</code>: how fast it moves (a number above 0)</li><li><code>"points"</code>: how many points it's worth (a whole number above 0)</li></ul><p>At least one monster must be <b>fast</b> (speed 4 or more). Fast monsters are harder to catch, so give it more points!</p>`,
      hints: ['Add a comma after the ghost\'s line, then a new line like <code>"bat": {"emoji": "🦇", "speed": 4, "points": 30},</code>', 'Copy the ghost\'s line as a pattern and change the name, emoji and numbers.'],
      tests: [
        ['At least 3 kinds of monster', c`assert isinstance(MONSTERS, dict) and len(MONSTERS) >= 3, 'You have %d kind(s) of monster.' % len(MONSTERS)`],
        ['Every monster has emoji, speed and points', c`for name, info in MONSTERS.items():
    assert isinstance(info, dict), '%s should be a dictionary of stats.' % name
    assert isinstance(info.get('emoji'), str) and info['emoji'].strip(), '%s needs an "emoji".' % name
    assert isinstance(info.get('speed'), (int, float)) and info['speed'] > 0, '%s needs a "speed" above 0.' % name
    assert isinstance(info.get('points'), int) and info['points'] > 0, '%s needs whole-number "points" above 0.' % name`],
        ['A fast monster', c`assert any(info['speed'] >= 4 for info in MONSTERS.values()), 'Make at least one monster with speed 4 or more.'`],
      ],
    }),
    m9: makeLab({
      id: 'lab-bughunt', title: 'Bug Hunt 🐞',
      intro: 'Uh-oh. Someone wrote a hedgehog game 🦔 and it\'s full of bugs. There are <b>three</b>: two cause error messages, and one is a sneaky <b>logic bug</b> that gives no error at all. Real game developers spend a lot of time doing exactly this. Happy hunting!',
      base: c`# ============ GAME LAB: Bug Hunt ============
# This game has THREE bugs. Two of them show error messages when you press Run.
# The third is a logic bug: no error, but the game doesn't do what it should.
# (Hint for the logic bug: does GAME OVER ever appear?)
# You can change ANY line in this lab.
import random

player_x = 300
coin_x, coin_y = 150, 200
score = 0
lives = 3
timer = 0


def update():
@@
    if lives <= 0:
        return
    if keyboard.left:
        player_x -= 5
    if keyboard.right:
        player_x += 5
    if abs(player_x - coin_x) < 30 and abs(200 - coin_y) < 30:
        score += 1
        coin_x = random.randint(30, 570)
    timer += 1
    if timer % 300 == 0:
        lives -= 1


def draw():
    screen.fill("black")
    screen.emoji("🪙", coin_x, coin_y, 34)
    screen.emoji("🦔", player_x, 200, 46)
@@
@@
        screen.text("GAME OVER", 300, 300, 56, "red", center=True)`,
      theirs: ['    global coin_x, coin_y, score, lives, timer', '    screen.text(f"Score: {scroe}   Lives: {lives}", 10, 10, 22, "white")', '    if lives < 0:'],
      mine: ['    global player_x, coin_x, coin_y, score, lives, timer', '    screen.text(f"Score: {score}   Lives: {lives}", 10, 10, 22, "white")', '    if lives <= 0:'],
      task: `<p>Find and fix all <b>three bugs</b>:</p><ol><li>Press <b>▶ Run</b>, click the game and read the error message under it. Fix that bug and run again.</li><li>Another error will appear. Fix that one too.</li><li>Now the game runs, but wait until you lose all your lives (every 5 seconds you lose one). Does <b>GAME OVER</b> appear? Find out why not.</li></ol><p>💡 Use the <b>👣 Step</b> button or add <code>print()</code> lines if you get stuck.</p>`,
      hints: ['The first error is UnboundLocalError: update() changes <code>player_x</code>, so player_x needs to be in the <code>global</code> line.', 'The second is a NameError from a typo in draw(). For the logic bug, look at the <code>if</code> before GAME OVER: can lives ever be <i>less than</i> 0?'],
      tests: [
        ['The player can move', c`hold('right'); g.update(player_x=300, lives=3, timer=1); frames(1)
assert g['player_x'] == 305, 'Holding right should move the hedgehog.'`],
        ['The score is shown', c`g.update(score=4, lives=3); assert 'Score: 4' in texts()`],
        ['GAME OVER appears with no lives', c`g['lives'] = 0; assert 'GAME OVER' in texts(), 'When lives is 0, GAME OVER should appear.'`],
        ['But not while you still have lives', c`g['lives'] = 1; assert 'GAME OVER' not in texts()`],
      ],
    }),
    m10: makeLab({
      id: 'lab-random-world', title: 'Random Worlds',
      intro: 'Lots of games, from Minecraft to dungeon crawlers, build a <b>brand new world</b> every time you play. This is called <b>procedural generation</b>, and it\'s powered by the <code>random</code> module. Press <b>R</b> while playing to generate a new world.',
      base: HEAD('Random Worlds', '# Press R for a brand new world.') + c`
import random

SKIES = ["skyblue", "lightpink", "lavender", "lightyellow", "paleturquoise"]
trees = []
gems = []
sky = "skyblue"


def make_world():
    global trees, gems, sky
    ${MARK}
    @@
    ${END}


def on_key_down(key):
    if key == "r":
        make_world()


def draw():
    screen.fill(sky)
    screen.rect(0, 300, 600, 100, "forestgreen")
    for x, y in trees:
        screen.emoji("🌲", x, y, 40)
    for x, y in gems:
        screen.emoji("💎", x, y, 26)
    screen.text("Press R for a new world", 10, 10, 20, "black")


make_world()`,
      theirs: [c`# 1. sky: a random colour from SKIES
# 2. trees: a list of 30 random (x, y) positions: x from 20 to 580, y from 120 to 380
# 3. gems: a list of 5 random (x, y) positions: x from 20 to 580, y from 20 to 380
trees = [(100, 300)]
gems = []`],
      mine: [c`sky = random.choice(SKIES)
trees = []
for i in range(30):
    trees.append((random.randint(20, 580), random.randint(120, 380)))
gems = []
for i in range(5):
    gems.append((random.randint(20, 580), random.randint(20, 380)))`],
      task: `<p>Inside <code>make_world()</code>, generate a random world:</p><ol><li>Set <code>sky</code> to a random colour from the <code>SKIES</code> list.</li><li>Make <code>trees</code> a list of <b>30</b> random <code>(x, y)</code> tuples, with x from 20 to 580 and y from 120 to 380.</li><li>Make <code>gems</code> a list of <b>5</b> random <code>(x, y)</code> tuples, with x from 20 to 580 and y from 20 to 380.</li></ol><p>Then run it and press R a few times!</p>`,
      hints: ['<code>sky = random.choice(SKIES)</code>', 'Start with <code>trees = []</code>, then <code>for i in range(30):</code> and <code>trees.append((random.randint(20, 580), random.randint(120, 380)))</code> (note the double brackets: append takes one tuple).'],
      tests: [
        ['The sky is a random colour', c`seen = set()
for i in range(40):
    make_world(); seen.add(g['sky'])
assert seen <= set(SKIES), 'sky should be one of SKIES.'
assert len(seen) > 1, 'The sky should change between worlds. Use random.choice(SKIES).'`],
        ['30 trees in the right area', c`make_world(); t = g['trees']
assert len(t) == 30, 'There are %d trees.' % len(t)
assert all(20 <= x <= 580 and 120 <= y <= 380 for x, y in t), 'Keep trees between x 20-580 and y 120-380.'`],
        ['5 gems', c`make_world(); assert len(g['gems']) == 5 and all(20 <= x <= 580 and 20 <= y <= 380 for x, y in g['gems'])`],
        ['Every world is different', c`make_world(); a = list(g['trees']); press('r'); assert g['trees'] != a, 'Pressing R should make new random trees.'`],
      ],
    }),
    m11: makeLab({
      id: 'lab-boss', title: 'Build a Boss',
      intro: 'Minions are falling from the sky, and you zap them by clicking. Every good game needs a <b>boss</b>, though! 🐲 Use <b>inheritance</b> to make a Boss that\'s a special kind of Enemy: bigger, tougher, and with its own way of moving.',
      base: HEAD('Boss Battle', '# Click enemies to zap them!') + c`
import random


class Enemy:
    def __init__(self, x, y):
        self.x = x
        self.y = y
        self.hp = 3
        self.size = 40
        self.emoji = "👾"

    def update(self):
        self.y += 1

    def draw(self):
        screen.emoji(self.emoji, self.x, self.y, self.size)
        screen.text(str(self.hp), self.x - 6, self.y - self.size, 16, "white")


${MARK}
@@
${END}

enemies = [Enemy(random.randint(40, 560), random.randint(-200, 0)) for i in range(5)]
enemies.append(Boss(300, 80))


def on_mouse_down(x, y):
    for e in enemies:
        if abs(e.x - x) < e.size / 2 and abs(e.y - y) < e.size / 2:
            e.hp -= 1


def update():
    global enemies
    for e in enemies:
        e.update()
    enemies = [e for e in enemies if e.hp > 0 and e.y < HEIGHT + 50]


def draw():
    screen.fill("midnightblue")
    for e in enemies:
        e.draw()
    screen.text("Click enemies to zap them!", 10, 10, 20, "white")`,
      theirs: [c`class Boss(Enemy):
    pass`],
      mine: [c`class Boss(Enemy):
    def __init__(self, x, y):
        super().__init__(x, y)
        self.hp = 20
        self.size = 90
        self.emoji = "🐲"
        self.speed_x = 3

    def update(self):
        self.x += self.speed_x
        if self.x > WIDTH - 50 or self.x < 50:
            self.speed_x = -self.speed_x
        self.y += 0.2`],
      task: `<p>Make <code>Boss</code> a subclass of <code>Enemy</code>:</p><ol><li>Give it an <code>__init__(self, x, y)</code> that calls <code>super().__init__(x, y)</code>, then sets <code>hp</code> to <b>20</b>, <code>size</code> to something bigger than 40, and a different <code>emoji</code>. Also store a sideways speed, e.g. <code>self.speed_x = 3</code>.</li><li><b>Override</b> <code>update(self)</code> so the boss moves <b>sideways</b> and bounces off both edges of the screen (it can sink down slowly too).</li></ol><p>You don't need to write <code>draw()</code>: the Boss inherits it from Enemy!</p>`,
      hints: ['Start with <code>super().__init__(x, y)</code>, then set <code>self.hp = 20</code>, <code>self.size = 90</code>, <code>self.emoji = "🐲"</code> and <code>self.speed_x = 3</code>.', 'In update: <code>self.x += self.speed_x</code>, then if x is past <code>WIDTH - 50</code> or below 50, flip <code>self.speed_x</code>.'],
      tests: [
        ['Boss is a kind of Enemy', c`assert issubclass(Boss, Enemy), 'Write class Boss(Enemy):'`],
        ['The boss is tough and big', c`b = Boss(300, 80)
assert b.hp == 20, 'hp should be 20, got %r' % b.hp
assert b.size > 40 and b.emoji != '👾', 'Make the boss bigger with a different emoji.'
assert (b.x, b.y) == (300, 80), 'Use super().__init__(x, y) so x and y are stored.'`],
        ['The boss moves sideways', c`b = Boss(300, 80); x0 = b.x; b.update(); assert b.x != x0, 'Override update() so the boss moves sideways.'`],
        ['The boss bounces off the edges', c`b = Boss(300, 80); xs = []
for i in range(600):
    b.update(); xs.append(b.x)
assert all(0 <= x <= g['WIDTH'] for x in xs), 'The boss went off the screen. Bounce it off both edges.'
assert max(xs) > 450 and min(xs) < 150, 'The boss should travel across the screen from side to side.'`],
        ['The boss is drawn with its own emoji', c`b = Boss(300, 80); assert any(k[0] == 'emoji' and k[1] == b.emoji for k in draws_of(b.draw))`],
      ],
    }),
  };
  for (const [mid, lab] of Object.entries(LABS)) mod(mid).lessons.push(lab);
  window.GAME_LAB_IDS = Object.values(LABS).map(l => l.id);
})();
