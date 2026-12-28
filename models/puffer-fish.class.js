/**
 * Represents a puffer fish enemy that swims across the game world.
 *
 * @extends MovableObject
 */
class PufferFish extends MovableObject {
    /** Vertical position of the puffer fish. */
    y = 360;

    /** Height of the puffer fish sprite. */
    height = 90;

    /** Width of the puffer fish sprite. */
    width = 110;

    /** Collision box: a bit smaller than the image, so only the body hits. */
    collisionOffsetX = 12;
    collisionOffsetY = 14;
    collisionWidth = 82;
    collisionHeight = 62;

    /** Whether the puffer fish has been defeated. */
    dead = false;

    /** Folder that contains the images of all three colors. */
    IMAGE_FOLDER = './images/Grafiken-Sharkie/2.Enemy/1.Puffer fish (3 color options)';

    /** Death image of each color. */
    DEAD_IMAGES = {
        1: '1.Dead 1 (can animate by going up).png',
        2: '2.png',
        3: '3.png'
    };

    /**
     * Creates a puffer fish at the given horizontal position.
     * If no position is provided, a random starting position is chosen.
     *
     * @param {number} [x] - Horizontal starting position.
     * @param {number} [y] - Vertical starting position.
     * @param {number} [color] - Color of the fish: 1, 2, or 3.
     */
    constructor(x = 200 + Math.random() * 500, y = 360, color = 1) {
        super();
        this.color = color;
        this.IMAGES_WALKING = this.getSwimImages();
        this.loadImage(this.IMAGES_WALKING[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.x = x;
        this.y = y;
        this.speed = 0.4 + Math.random() * 0.5;
        this.animate();
    }

    /**
     * Builds the paths of the swimming images in the fish's color.
     *
     * @returns {string[]} The image paths.
     */
    getSwimImages() {
        return [1, 2, 3, 4, 5].map(frame =>
            `${this.IMAGE_FOLDER}/1.Swim/${this.color}.swim${frame}.png`
        );
    }

    /**
     * Starts the puffer fish's movement and swimming animation loops.
     * The fish moves left continuously, and its swimming frames play while alive.
     */
    animate() {
        setInterval(() => {
            this.moveLeft();
        }, 1000 / 60);

        setInterval(() => {
            if (this.dead) return;
            this.playAnimation(this.IMAGES_WALKING);
        }, 200);
    }

    /**
     * Marks the puffer fish as defeated, stops its movement,
     * and displays its death image.
     */
    die() {
        this.dead = true;
        this.speed = 0;
        this.loadImage(`${this.IMAGE_FOLDER}/4.DIE/${this.DEAD_IMAGES[this.color]}`);
    }
}