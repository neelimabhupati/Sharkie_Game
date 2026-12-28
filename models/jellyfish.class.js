/**
 * Represents a jellyfish enemy that moves leftward across the screen.
 * It can be animated while alive and stopped when defeated.
 *
 * @extends MovableObject
 */
class Jellyfish extends MovableObject {
    /** Width of the jellyfish sprite. */
    width = 100;

    /** Height of the jellyfish sprite. */
    height = 100;

    /** Whether the jellyfish is dead and should stop moving. */
    dead = false;

    /** Folder that contains the images of each color. */
    COLOR_FOLDERS = {
        Lila: 'Regular damage',
        Yellow: 'Regular damage',
        Green: 'Súper dangerous',
        Pink: 'Súper dangerous'
    };

    /**
     * Creates a jellyfish at the specified position.
     *
     * @param {number} x - Horizontal starting position.
     * @param {number} y - Vertical starting position.
     * @param {string} [color] - Color: "Lila", "Yellow", "Green", or "Pink".
     */
    constructor(x, y, color = "Green") {
        super();
        this.color = color;
        this.IMAGES_SWIMMING = this.getSwimImages();
        this.loadImage(this.IMAGES_SWIMMING[0]);
        this.loadImages(this.IMAGES_SWIMMING);
        this.x = x;
        this.y = y;
        this.speed = 4;
        this.animate();
    }

    /**
     * Builds the paths of the swimming images in the jellyfish's color.
     *
     * @returns {string[]} The image paths.
     */
    getSwimImages() {
        const folder = this.COLOR_FOLDERS[this.color];
        return [1, 2, 3, 4].map(frame =>
            `./images/Grafiken-Sharkie/2.Enemy/2 Jelly fish/${folder}/${this.color} ${frame}.png`
        );
    }

    /**
     * Marks the jellyfish as dead and stops its movement.
     */
    die() {
        this.dead = true;
        this.speed = 0;
    }

    /**
     * Starts the swimming animation loop.
     * The jellyfish moves left each interval until it is dead.
     */
    animate() {
        setInterval(() => {
            if (this.dead) return;

            this.x -= this.speed;
            this.playAnimation(this.IMAGES_SWIMMING);
        }, 200);
    }
}