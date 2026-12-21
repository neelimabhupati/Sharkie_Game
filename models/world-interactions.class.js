/**
 * Handles collisions between the character and objects in the game world,
 * including enemies, the Endboss, coins, and poison bottles.
 */
class WorldInteractions {
    /**
     * Checks for all types of collisions in the current game world.
     */
    checkCollisions() {
        this.checkEnemyCollisions();
        this.checkThrownBubbles();
        this.checkCoinCollisions();
        this.checkBottleCollisions();
    }

    /**
     * Checks whether the character collides with any enemy.
     */
    checkEnemyCollisions() {
        for (let i = this.level.enemies.length - 1; i >= 0; i--) {
            this.handleEnemyCollision(this.level.enemies[i]);
        }
    }

    /**
     * Handles a collision between the character and an enemy.
     *
     * @param {MovableObject} enemy - The enemy to check.
     */
    handleEnemyCollision(enemy) {
        if (enemy.dead || enemy.defeated) return;
        if (this.checkFinAttackCollision(enemy)) return;
        if (!this.character.isColliding(enemy)) return;
        this.damageCharacter();
        if (enemy instanceof Endboss) enemy.retreat();
    }

    /** Plays the sound when an enemy is defeated. */
    playEnemyHitSound() {
        this.enemyHitSound.currentTime = 0;
        this.enemyHitSound.play().catch(error => {
            console.error("Could not play enemy hit sound:", error);
        });
    }
    /**
     * Checks whether the character's fin attack hits an enemy.
     *
     * @param {MovableObject} enemy - The enemy to check.
     * @returns {boolean} True if the fin attack hits the enemy.
     */
    checkFinAttackCollision(enemy) {
        if (!this.character.finAttackActive) return false;
        if (this.character.finAttackHits.has(enemy)) return false;
        if (!this.character.isFinSlapColliding(enemy)) return false;
        this.character.finAttackHits.add(enemy);
        if (enemy instanceof Endboss) this.slapEndboss(enemy);
        else this.defeatEnemy(enemy);
        return true;
    }

    /**
     * Schedules an enemy to be removed after a short delay.
     *
     * @param {MovableObject} enemy - The enemy to remove.
     */
    removeEnemyAfterDelay(enemy) {
        setTimeout(() => this.removeEnemy(enemy), 500);
    }

    /**
     * Removes an enemy from the current level.
     *
     * @param {MovableObject} enemy - The enemy to remove.
     */
    removeEnemy(enemy) {
        const index = this.level.enemies.indexOf(enemy);
        if (index !== -1) this.level.enemies.splice(index, 1);
    }

    /**
     * Damages the character, updates the life bar, and plays the hurt sound
     * when the character is not already dead or hurt.
     */
    damageCharacter() {
        if (this.character.isDead() || this.character.isHurt()) return;

        this.character.hit();
        this.lifeStatusBar.setPercentage(this.character.energy);

        if (this.character.isDead()) {
            this.stopHurtSound();
            return;
        }

        this.playHurtSound();
    }

    /**
     * Stops the hurt sound and resets it to the beginning.
     */
    stopHurtSound() {
        this.hurtSound.pause();
        this.hurtSound.currentTime = 0;
    }

    /**
     * Plays the hurt sound from the beginning and logs playback errors.
     */
    playHurtSound() {
        this.hurtSound.currentTime = 0;
        this.hurtSound.play().catch(error => {
            console.error("Could not play hurt sound:", error);
        });
    }

    /** Checks every thrown bubble for hits and removes used or off-screen bubbles. */
    checkThrownBubbles() {
        this.throwableObjects = this.throwableObjects.filter(bubble =>
            this.isOnScreen(bubble) && !this.handleBubbleHit(bubble)
        );
    }

    /**
     * Checks whether an object is inside the visible part of the level.
     *
     * @param {MovableObject} object - The object to check.
     * @returns {boolean} True if the object is visible.
     */
    isOnScreen(object) {
        const screenX = object.x + this.camera_x;
        return screenX < this.canvas.width && screenX + object.width > 0;
    }

    /**
     * Applies the effect of a thrown bubble to the first enemy it can hit.
     * Poison bubbles pass through normal enemies.
     *
     * @param {ThrowableObject} bubble - The thrown bubble.
     * @returns {boolean} True if the bubble hit something and must be removed.
     */
    handleBubbleHit(bubble) {
        const enemy = this.level.enemies.find(enemy =>
            this.canBubbleHit(bubble, enemy) && bubble.isColliding(enemy)
        );
        if (!enemy) return false;
        if (enemy instanceof Endboss) this.hitEndboss(enemy, bubble);
        else this.defeatEnemy(enemy);
        return true;
    }

    /**
     * Checks whether a bubble reacts to an enemy at all.
     *
     * @param {ThrowableObject} bubble - The thrown bubble.
     * @param {MovableObject} enemy - The enemy to check.
     * @returns {boolean} True if the bubble can hit the enemy.
     */
    canBubbleHit(bubble, enemy) {
        if (enemy instanceof Endboss) return !enemy.defeated;
        return !bubble.isPoisoned && !enemy.dead;
    }

    /**
     * Damages the Endboss with a poison bubble; normal bubbles have no effect.
     *
     * @param {Endboss} boss - The Endboss that was hit.
     * @param {ThrowableObject} bubble - The thrown bubble.
     */
    hitEndboss(boss, bubble) {
        if (!bubble.isPoisoned) return;
        boss.retreat();
        this.damageEndboss(boss, 1);
    }

    /**
     * Damages the Endboss with a tail slap, which counts as half a poison bubble.
     *
     * @param {Endboss} boss - The Endboss that was hit.
     */
    slapEndboss(boss) {
        this.playEnemyHitSound();
        this.damageEndboss(boss, 0.5);
    }

    /**
     * Damages the Endboss and finishes the fight when it is defeated.
     *
     * @param {Endboss} boss - The Endboss that was hit.
     * @param {number} damage - Damage measured in poison-bubble hits.
     */
    damageEndboss(boss, damage) {
        if (!boss.takeDamage(damage)) return;
        setTimeout(() => this.finishEndboss(boss), 1500);
    }

    /**
     * Defeats a normal enemy and removes it after a short delay.
     *
     * @param {MovableObject} enemy - The defeated enemy.
     */
    defeatEnemy(enemy) {
        this.playEnemyHitSound();
        enemy.die();
        this.removeEnemyAfterDelay(enemy);
    }

    /**
     * Removes the defeated Endboss and schedules the win screen to appear.
     *
     * @param {Endboss} boss - The defeated Endboss.
     */
    finishEndboss(boss) {
        this.removeEnemy(boss);
        setTimeout(() => this.showWinScreen(), 600);
    }

    /**
     * Sets the game to its won state and starts the victory music.
     */
    showWinScreen() {
        this.gameWon = true;
        startWinningBgm();
    }

    /**
     * Checks whether the character collects any coins.
     */
    checkCoinCollisions() {
        for (let i = this.level.coins.length - 1; i >= 0; i--) {
            const coin = this.level.coins[i];
            if (this.character.isColliding(coin)) this.collectCoin(coin, i);
        }
    }

    /**
     * Removes a collected coin, updates the collection count,
     * and plays its sound.
     *
     * @param {Coin} coin - The collected coin.
     * @param {number} index - The coin's index in the level.
     */
    collectCoin(coin, index) {
        this.level.coins.splice(index, 1);
        this.collectedCoins++;
        this.playCoinSound();
    }

    /**
     * Plays the coin collection sound from the beginning and logs playback errors.
     */
    playCoinSound() {
        this.coinSound.currentTime = 0;
        this.coinSound.play().catch(error => {
            console.error("Could not play coin sound:", error);
        });
    }

    /**
     * Checks whether the character collects any poison bottles.
     */
    checkBottleCollisions() {
        const remaining = this.level.poisonBottles.filter(
            bottle => !this.character.isColliding(bottle)
        );
        const collected = this.level.poisonBottles.length - remaining.length;
        if (collected === 0) return;
        this.level.poisonBottles = remaining;
        this.collectedPoisonBubbles += collected;
        this.playBubbleSound();
    }

    /**
     * Plays the bubble collection sound from the beginning and logs playback errors.
     */
    playBubbleSound() {
        this.bubbleSound.currentTime = 0;
        this.bubbleSound.play().catch(error => {
            console.error("Could not play bubble sound:", error);
        });
    }
}
