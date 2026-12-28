/**
 * Manages the game world, including the character, level, input,
 * collisions, rendering, and game state.
 *
 * @extends WorldInteractions
 */
class World extends WorldInteractions {
    /** The player character. */
    character = new Character();

    /** The current game level. */
    level = level1;

    /** Canvas used to render the game. */
    canvas;

    /** 2D rendering context for the game canvas. */
    ctx;

    /** Keyboard input state. */
    keyboard;

    /** Horizontal camera offset. */
    camera_x = 0;

    /** Status bar displaying the character's life. */
    lifeStatusBar = new LifeStatusBar();

    /** Status bar displaying the Endboss's remaining health. */
    endbossStatusBar = new EndbossStatusBar();

    /** Number of coins collected by the character. */
    collectedCoins = 0;

    /** Number of poison bubbles currently available to throw. */
    collectedPoisonBubbles = 0;

    /** Shows the available poison bottles and collected coins. */
    collectionCounter = new CollectionCounter(this);

    /** Bubbles currently thrown by the character. */
    throwableObjects = [];

    /** Tracks whether the throw key was already handled. */
    throwKeyWasPressed = false;

    /** Whether the player has won the game. */
    gameWon = false;

    /** Image displayed when the player wins. */
    winImage = new Image();

    /** Whether the player has lost the game. */
    gameLost = false;

    /** Background of the lose screen. */
    loseBackground = new Image();

    /** Defeated Sharkie on the lose screen. */
    loseSharkie = new Image();

    /** "Game Over" title on the lose screen. */
    loseTitle = new Image();

    /** Tracks whether the fin-attack key was already handled. */
    finKeyWasPressed = false;

    /** Sound played when a coin is collected. */
    coinSound = new Audio("./assets/audio/coin.mp3");

    /** Sound played when a poison bottle is collected. */
    bubbleSound = new Audio("./assets/audio/bubble.mp3");

    /** Quiet sound played when a bubble is thrown. */
    throwSound = new Audio("./assets/audio/bubble.mp3");

    /** Sound played when the character is hurt. */
    hurtSound = new Audio("./assets/audio/hurt.mp3");

    /** Whether the character's death sound has started playing. */
    deadSoundStarted = false;

    /** Sound played when an enemy is defeated. */
    enemyHitSound = new Audio("./assets/audio/enemies_hit.mp3");

    /** Sound played when the character dies. */
    deadSound = new Audio("./assets/audio/dead.mp3");

    /** Timestamp associated with the Endboss reply. */
    replyShownAt = null;

    /** Whether the character had enough poison bubbles at the Endboss reply. */
    readyForBoss = null;

    /** Whether the E key was pressed after the Endboss reply. */
    poisonThrownAfterReply = false;

    /**
     * Initializes the game world with a canvas and keyboard input,
     * sets up images and audio, then starts rendering and game updates.
     *
     * @param {HTMLCanvasElement} canvas - Canvas used to display the game.
     * @param {Keyboard} keyboard - Current keyboard input state.
     */
    constructor(canvas, keyboard) {
        super();
        this.prepareCanvas(canvas);
        this.keyboard = keyboard;
        this.winImage.src = './images/Grafiken-Sharkie/6.Botones/Tittles/You win/Mesa de trabajo 1.png';
        this.loseBackground.src = './images/Grafiken-Sharkie/3. Background/Dark/1.png';
        this.loseSharkie.src = './images/Grafiken-Sharkie/1.Sharkie/6.dead/1.Poisoned/12.png';
        this.loseTitle.src = './images/Grafiken-Sharkie/6.Botones/Tittles/Game Over/Recurso 9.png';
        this.coinSound.volume = 0.2;
        this.bubbleSound.volume = 0.2;
        this.throwSound.volume = 0.12;
        this.hurtSound.volume = 0.6;
        this.deadSound.volume = 1;
        this.enemyHitSound.volume = 0.3;
        this.setWorld();
        this.renderer = new WorldRenderer(this);
        this.renderer.draw();
        this.run();
    }

    /**
     * Gives the canvas more pixels than game units so that images stay sharp.
     *
     * @param {HTMLCanvasElement} canvas - Canvas used to display the game.
     */
    prepareCanvas(canvas) {
        canvas.width = GAME_WIDTH * RENDER_SCALE;
        canvas.height = GAME_HEIGHT * RENDER_SCALE;
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.ctx.scale(RENDER_SCALE, RENDER_SCALE);
        this.ctx.imageSmoothingQuality = "high";
    }

    /** Assigns this world to the character and all level enemies. */
    setWorld() {
        this.setCharacterWorld();
        this.setEnemiesWorld();
    }

    /** Connects the character to this world instance. */
    setCharacterWorld() {
        this.character.world = this;
    }

    /** Connects each enemy in the current level to this world instance. */
    setEnemiesWorld() {
        this.level.enemies.forEach(enemy => {
            enemy.world = this;
        });
    }

    /** Starts the repeating game update loop. */
    run() {
        setInterval(() => this.runGameStep(), 200);
    }

    /**
     * Runs one game update step, checking attacks, collisions,
     * character death, and throw input.
     */
    runGameStep() {
        this.checkFinAttack();
        this.checkCollisions();
        if (this.handleCharacterDeath()) return;
        this.checkThrowObject();
    }

    /**
     * Handles the character's death state and updates the game-loss state
     * after the death animation finishes.
     *
     * @returns {boolean} True if the character is dead.
     */
    handleCharacterDeath() {
        if (!this.character.isDead()) return false;
        this.playDeadSoundOnce();
        if (this.character.deadAnimationFinished) {
            stopGameBgm();
            this.gameLost = true;
        }
        return true;
    }

    /** Stops other sounds and plays the character's death sound once. */
    playDeadSoundOnce() {
        if (this.deadSoundStarted) return;
        this.deadSoundStarted = true;
        stopAllBgm();
        this.stopHurtSound();
        this.deadSound.currentTime = 0;
        playSound(this.deadSound);
    }

    /** Starts a fin attack once per press of the Space key. */
    checkFinAttack() {
        if (!this.keyboard.SPACE) {
            this.finKeyWasPressed = false;
            return;
        }

        if (this.finKeyWasPressed) return;

        this.finKeyWasPressed = true;
        this.character.startFinAttack();
    }

    /** Checks for a new Q- or E-key press and attempts to throw a bubble. */
    checkThrowObject() {
        const { Q, E } = this.keyboard;
        if (!Q && !E) {
            this.throwKeyWasPressed = false;
            return;
        }
        if (this.throwKeyWasPressed) return;
        this.throwKeyWasPressed = true;
        this.throwBubbleIfAvailable(E);
    }

    /**
     * Throws a bubble unless one is being thrown already. Normal bubbles are
     * unlimited, poison bubbles need a collected bottle.
     *
     * @param {boolean} isPoisoned - Whether to throw a poison bubble.
     */
    throwBubbleIfAvailable(isPoisoned) {
        if (this.character.bubbleAttackActive) return;
        if (isPoisoned && this.collectedPoisonBubbles <= 0) return;
        if (isPoisoned) this.collectedPoisonBubbles--;
        this.character.playBubbleAttack(isPoisoned);
        this.addThrowableBubble(this.getBubblePosition(), isPoisoned);
    }

    /**
     * Calculates the starting position and direction for a thrown bubble.
     *
     * @returns {{x: number, y: number, direction: number}} Bubble launch details.
     */
    getBubblePosition() {
        const direction = this.character.otherDirection ? -1 : 1;
        const x = direction === 1
            ? this.character.x + this.character.width - 20
            : this.character.x - 60;
        return { x, y: this.character.y + 120, direction };
    }

    /**
     * Creates and adds a throwable bubble after a short delay.
     *
     * @param {{x: number, y: number, direction: number}} position - Bubble launch details.
     * @param {boolean} isPoisoned - Whether the bubble is poisoned.
     */
    addThrowableBubble(position, isPoisoned) {
        setTimeout(() => {
            const bubble = new ThrowableObject(
                position.x, position.y, position.direction, isPoisoned
            );
            this.throwableObjects.push(bubble);
            this.playThrowSound();
        }, 700);
    }

    /** Plays the throw sound from the beginning. */
    playThrowSound() {
        this.throwSound.currentTime = 0;
        playSound(this.throwSound);
    }
}
