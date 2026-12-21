/**
 * Shows the available poison bottles and collected coins next to the life bar.
 * @extends DrawbleObject
 */
class CollectionCounter extends DrawbleObject {
    /** Image of the poison bottle. */
    IMAGE_POISON = './images/Grafiken-Sharkie/4. Marcadores/Posión/Animada/1.png';

    /** Image of the coin. */
    IMAGE_COIN = './images/Grafiken-Sharkie/4. Marcadores/1. Coins/1.png';

    /**
     * Loads the counter images.
     * @param {World} world - World whose collected items are shown.
     */
    constructor(world) {
        super();
        this.world = world;
        this.loadImages([this.IMAGE_POISON, this.IMAGE_COIN]);
    }

    /**
     * Draws the poison and coin icons with their counts.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context.
     */
    draw(ctx) {
        ctx.drawImage(this.imageCache[this.IMAGE_POISON], 262, 32, 38, 52);
        this.drawCount(ctx, this.world.collectedPoisonBubbles, 302);
        ctx.drawImage(this.imageCache[this.IMAGE_COIN], 356, 52, 32, 30);
        this.drawCount(ctx, this.world.collectedCoins, 394);
    }

    /**
     * Draws a count such as "x 3".
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context.
     * @param {number} count - Number to show.
     * @param {number} x - Horizontal position of the text.
     */
    drawCount(ctx, count, x) {
        ctx.fillStyle = "#4b1a8a";
        ctx.font = '22px "Luckiest Guy", Arial, sans-serif';
        ctx.textAlign = "left";
        ctx.fillText(`x ${count}`, x, 76);
    }
}
