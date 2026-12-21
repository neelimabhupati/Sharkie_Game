/**
 * Represents a thrown bubble: normal ones defeat small enemies,
 * poison ones damage the Endboss.
 *
 * @extends MovableObject
 */
class ThrowableObject extends MovableObject {

    /** Image used for the normal bubble. */
    IMAGE_BUBBLE = './images/Grafiken-Sharkie/1.Sharkie/4.Attack/Bubble trap/Bubble.png';

    /** Image used for the poison bubble. */
    IMAGE_POISON = './images/Grafiken-Sharkie/1.Sharkie/4.Attack/Bubble trap/Poisoned Bubble (for whale).png';

    /**
     * Creates a bubble at the given position and launches it
     * in the specified direction.
     *
     * @param {number} x - Horizontal starting position.
     * @param {number} y - Vertical starting position.
     * @param {number} direction - Direction of travel (positive or negative).
     * @param {boolean} isPoisoned - Whether the bubble is poisoned.
     */
    constructor(x, y, direction, isPoisoned) {
        super();
        this.isPoisoned = isPoisoned;
        this.loadImage(isPoisoned ? this.IMAGE_POISON : this.IMAGE_BUBBLE);
        this.x = x;
        this.y = y;
        this.height = 80;
        this.width = 90;
        this.direction = direction;
        this.throw();
    }

    /**
     * Moves the bubble horizontally in its launch direction.
     */
    throw() {
        setInterval(() => {
            this.x += 6 * this.direction;
        }, 1000 / 60);
    }
}