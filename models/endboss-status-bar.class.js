/**
 * Displays the Endboss's remaining health as an orange bar with a whale icon.
 * @extends DrawbleObject
 */
class EndbossStatusBar extends DrawbleObject {
    /** Horizontal position of the bar. */
    x = 299;

    /** Vertical position of the bar. */
    y = 444;

    /** Bar width in pixels. */
    width = 160;

    /** Bar height in pixels. */
    height = 16;

    /** Remaining Endboss health from 0 to 100. */
    percentage = 100;

    /** Loads the whale icon. */
    constructor() {
        super();
        this.loadImage('./images/Grafiken-Sharkie/2.Enemy/3 Final Enemy/2.floating/1.png');
    }

    /**
     * Updates the displayed health.
     * @param {number} percentage - Remaining health, clamped to 0-100.
     */
    setPercentage(percentage) {
        this.percentage = Math.max(0, Math.min(100, percentage));
    }

    /**
     * Draws the bar background, the remaining health, and the whale icon.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context.
     */
    draw(ctx) {
        this.drawBar(ctx, this.width, "#b8ecff");
        this.drawBar(ctx, this.width * this.percentage / 100, "#ff6a2b");
        this.drawOutline(ctx);
        ctx.drawImage(this.image, 60, 448, 908, 564, this.x - 38, this.y - 12, 58, 36);
    }

    /**
     * Fills a rounded bar.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context.
     * @param {number} width - Width of the bar.
     * @param {string} color - Fill color.
     */
    drawBar(ctx, width, color) {
        if (width <= 0) return;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, width, this.height, this.height / 2);
        ctx.fill();
    }

    /**
     * Draws the white outline around the whole bar.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context.
     */
    drawOutline(ctx) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, this.width, this.height, this.height / 2);
        ctx.stroke();
    }
}
