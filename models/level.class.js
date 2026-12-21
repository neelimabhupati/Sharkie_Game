/**
 * Holds the objects and boundary data for a game level.
 */
class Level {
    enemies;
    backgroundObjects;
    coins;
    poisonBottles;
    /** The horizontal position where the level ends. */
    level_end_x = 2200;

    /**
     * Creates a level with its enemies, backgrounds, coins, and poison bottles.
     * @param {MovableObject[]} enemies - Enemies in the level.
     * @param {BackgroundObject[]} backgroundObjects - Background sections.
     * @param {Coin[]} coins - Collectible coins.
     * @param {PoisonBottle[]} poisonBottles - Collectible poison bottles.
     */
    constructor(enemies, backgroundObjects, coins, poisonBottles) {
        this.enemies = enemies;
       
        this.backgroundObjects = backgroundObjects;
        this.coins = coins;
        this.poisonBottles = poisonBottles;
    }
}