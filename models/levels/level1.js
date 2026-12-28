let level1;

/** Number of background sections; each one is 719 px wide. */
const BACKGROUND_COUNT = 8;

/** Number of coins in the level. */
const COIN_COUNT = 20;

/** Creates the first level with fresh enemies and collectibles. */
function initLevel() {
    level1 = new Level(
        createEnemies(),
        createBackgrounds(),
        createCoins(),
        createPoisonBottles()
    );
}

/**
 * Creates all enemies, spread over the whole way to the Endboss.
 * @returns {MovableObject[]} The enemies of the level.
 */
function createEnemies() {
    return [
        new PufferFish(700, 360, 1),
        new PufferFish(950, 120, 2),
        new PufferFish(1250, 360, 3),
        new PufferFish(1500, 200, 1),
        new PufferFish(1800, 360, 2),
        new PufferFish(2050, 90, 3),
        new PufferFish(2350, 360, 1),
        new PufferFish(2600, 240, 2),
        new PufferFish(2900, 360, 3),
        new PufferFish(3150, 120, 1),
        new PufferFish(3450, 360, 2),
        new PufferFish(3700, 200, 3),
        new PufferFish(4050, 360, 1),
        new PufferFish(4350, 150, 2),
        new Jellyfish(600, 220, 'Lila'),
        new Jellyfish(850, 260, 'Yellow'),
        new Jellyfish(1150, 80, 'Pink'),
        new Jellyfish(1400, 300, 'Green'),
        new Jellyfish(1700, 140, 'Lila'),
        new Jellyfish(1950, 280, 'Yellow'),
        new Jellyfish(2250, 180, 'Pink'),
        new Jellyfish(2500, 60, 'Green'),
        new Jellyfish(2800, 250, 'Lila'),
        new Jellyfish(3050, 300, 'Yellow'),
        new Jellyfish(3350, 130, 'Pink'),
        new Jellyfish(3600, 280, 'Green'),
        new Jellyfish(3900, 90, 'Lila'),
        new Jellyfish(4250, 260, 'Yellow'),
        new Endboss()
    ];
}

/**
 * Creates the background by alternating the two light images.
 * @returns {BackgroundObject[]} The background sections.
 */
function createBackgrounds() {
    return Array.from({ length: BACKGROUND_COUNT }, (_, i) =>
        new BackgroundObject(
            `./images/Grafiken-Sharkie/3. Background/Light/${i % 2 + 1}.png`,
            719 * i
        )
    );
}

/**
 * Creates the coins at slightly random positions.
 * @returns {Coin[]} The coins of the level.
 */
function createCoins() {
    return Array.from({ length: COIN_COUNT }, (_, i) =>
        new Coin(300 + i * 230 + Math.random() * 100, 150 + Math.random() * 200)
    );
}

/**
 * Creates the poison bottles.
 * @returns {PoisonBottle[]} The poison bottles of the level.
 */
function createPoisonBottles() {
    return [
        new PoisonBottle(450, 50),
        new PoisonBottle(1070, 130),
        new PoisonBottle(1690, 50),
        new PoisonBottle(2310, 130),
        new PoisonBottle(2930, 50),
        new PoisonBottle(3550, 130),
        new PoisonBottle(4170, 50),
        new PoisonBottle(4790, 130)
    ];
}
