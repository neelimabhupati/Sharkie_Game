/**
 * A collectible poison bottle that gives Sharkie one poison bubble.
 * @extends DrawbleObject
 */
class PoisonBottle extends DrawbleObject {
    /** Bottle width in pixels. */
    width = 60;

    /** Bottle height in pixels. */
    height = 82;

    /**
     * Creates a poison bottle at the given position.
     * @param {number} x - Horizontal position in the game world.
     * @param {number} y - Vertical position in the game world.
     */
    constructor(x, y) {
        super();
        this.loadImage('./images/Grafiken-Sharkie/4. Marcadores/Posión/Animada/1.png');
        this.x = x;
        this.y = y;
    }
}
