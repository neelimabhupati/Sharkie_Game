/**
 * Handles drawing the game world, its objects, and the win/loss screens.
 */
class WorldRenderer {
    /**
     * Creates a renderer for the given game world.
     *
     * @param {World} world - The game world to render.
     */
    constructor(world) {
        this.world = world;
    }

    /**
     * Clears the canvas, draws the current game screen, and schedules
     * the next animation frame.
     */
    draw() {
        this.clearCanvas();

        if (this.drawResultScreen()) {
            this.requestNextFrame();
            return;
        }

        this.drawGameScene();
        this.requestNextFrame();
    }

    /** Clears the entire game canvas. */
    clearCanvas() {
        this.world.ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    }

    /**
     * Draws the win or loss screen when the game has ended.
     *
     * @returns {boolean} True if a result screen was drawn.
     */
    drawResultScreen() {
        const world = this.world;
        if (!world.gameWon && !world.gameLost) return false;
        this.showReplayButton();
        if (world.gameWon) this.drawResultImage(world.winImage, 0, 0, GAME_WIDTH, GAME_HEIGHT);
        else this.drawLoseScreen();
        return true;
    }

    /** Draws the lose screen from its background, title, and defeated Sharkie. */
    drawLoseScreen() {
        const world = this.world;
        this.drawResultImage(world.loseBackground, 0, 0, GAME_WIDTH, GAME_HEIGHT);
        this.drawResultImage(world.loseTitle, 130, 105, 460, 64);
        this.drawResultImage(world.loseSharkie, 230, 130, 260, 319);
    }

    /** Shows the replay button. */
    showReplayButton() {
        document.getElementById("replay-button").style.display = "block";
    }

    /**
     * Draws a result image if it has loaded successfully.
     *
     * @param {HTMLImageElement} image - The image to draw.
     * @param {number} x - Horizontal position.
     * @param {number} y - Vertical position.
     * @param {number} width - Display width.
     * @param {number} height - Display height.
     */
    drawResultImage(image, x, y, width, height) {
        if (!image.complete || image.naturalWidth === 0) return;
        this.world.ctx.drawImage(image, x, y, width, height);
    }

    /** Draws the status bars above the collectibles but below speech bubbles. */
    drawGameScene() {
        this.drawBackground();
        this.drawCollectibles();
        this.drawStatusBars();
        this.drawGameObjects();
        this.drawEndbossStatusBar();
    }

    /** Draws the background objects using the camera offset. */
    drawBackground() {
        const world = this.world;
        world.ctx.translate(world.camera_x, 0);
        this.addObjecttoMap(world.level.backgroundObjects);
        world.ctx.translate(-world.camera_x, 0);
    }

    /** Draws the life bar and the collection counter. */
    drawStatusBars() {
        const world = this.world;
        this.addToMap(world.lifeStatusBar);
        this.addToMap(world.collectionCounter);
    }

    /** Draws the Endboss health bar after the boss introduction. */
    drawEndbossStatusBar() {
        const endboss = this.world.level.enemies.find(
            enemy => enemy instanceof Endboss
        );

        if (endboss?.introFinished && !endboss.defeated) {
            this.addToMap(this.world.endbossStatusBar);
        }
    }
    
    /** Draws the coins and poison bottles using the camera offset. */
    drawCollectibles() {
        const world = this.world;

        world.ctx.translate(world.camera_x, 0);
        this.addObjecttoMap(world.level.coins);
        this.addObjecttoMap(world.level.poisonBottles);
        world.ctx.translate(-world.camera_x, 0);
    }

    /** Draws the character, enemies, and thrown objects using the camera offset. */
    drawGameObjects() {
        const world = this.world;

        world.ctx.translate(world.camera_x, 0);
        this.addToMap(world.character);
        this.addObjecttoMap(world.level.enemies);
        this.addObjecttoMap(world.throwableObjects);
        world.ctx.translate(-world.camera_x, 0);
    }

    /** Schedules the next game rendering frame. */
    requestNextFrame() {
        requestAnimationFrame(() => this.draw());
    }

    /**
     * Draws each object in the provided collection.
     *
     * @param {DrawableObject[]} Objects - Objects to draw on the map.
     */
    addObjecttoMap(Objects) {
        Objects.forEach((object) => {
            this.addToMap(object);
        });
    }

    /**
     * Draws an object, flipping it horizontally when it faces the opposite direction.
     *
     * @param {DrawableObject} mo - The object to draw.
     */
    addToMap(mo) {
        const ctx = this.world.ctx;

        if (mo.otherDirection) {
            this.flipImage(mo)
        }

        mo.draw(ctx);
        mo.drawFrame(ctx);

        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }

    /**
     * Saves the canvas state and flips it horizontally around the object's position.
     *
     * @param {DrawableObject} mo - The object whose image should be flipped.
     */
    flipImage(mo) {
        const ctx = this.world.ctx;
        ctx.save();
        ctx.translate(2 * mo.x + mo.width, 0);
        ctx.scale(-1, 1);
    }

    /** Restores the canvas state after drawing a flipped object. */
    flipImageBack() {
        this.world.ctx.restore();
    }
}