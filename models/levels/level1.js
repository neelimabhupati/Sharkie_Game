let level1;

function initLevel() {

    level1 = new Level([

        new PufferFish(550),
        new PufferFish(800, 100),
        new PufferFish(1000, 150),
        new PufferFish(1300, 200),  
        new PufferFish(1100),
        new PufferFish(1750),
        new Jellyfish(400, 200),
        new Jellyfish(600, 250),
        new Jellyfish(800, 140),
        new Jellyfish(1450, 250),
        new Jellyfish(1100, 300),
        new Jellyfish(1850, 120),
        new Endboss()
    ],

        [
            new BackgroundObject(
                './images/Grafiken-Sharkie/3. Background/Light/1.png',
                0
            ),
            new BackgroundObject(
                './images/Grafiken-Sharkie/3. Background/Light/2.png',
                719
            ),
            new BackgroundObject(
                './images/Grafiken-Sharkie/3. Background/Light/1.png',
                719 * 2
            ),
            new BackgroundObject(
                './images/Grafiken-Sharkie/3. Background/Light/2.png',
                719 * 3
            ),
        ],
        [
            new Coin(150 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(350 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(550 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(750 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(950 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(1150 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(1350 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(1550 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(1750 + Math.random() * 100, 200 + Math.random() * 120),
            new Coin(1950 + Math.random() * 100, 200 + Math.random() * 120)
        ],

        [
            new PoisonBottle(350, 50),
            new PoisonBottle(610, 130),
            new PoisonBottle(870, 50),
            new PoisonBottle(1130, 130),
            new PoisonBottle(1390, 50),
            new PoisonBottle(1650, 130),
            new PoisonBottle(1910, 50),
            new PoisonBottle(2170, 130)
        ]);
        
}
