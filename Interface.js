class Interface {
    show() {}
    keyPressed() {}
    keyRealised() {}
}

class Inicio extends Interface {
    show() {
        fill(255);
        noStroke();
        textSize(50);
        textAlign(CENTER, CENTER);
        text('Space Shooting', largura / 2, altura / 2);
        textSize(10);
        text('Pressione Enter para Começar', largura / 2, altura - 30);
    }
    keyPressed() {
        if (keyCode === 13) jogo = new Game();
    }
}

class Game extends Interface {
    show() {
        time.addFrame().addSecond();

        if (time.getFrame() % 60 === 0) {
            obstaculo.push(new Obstaculo(Math.random() * largura, Math.random() * altura, 'slategray', 1));
        }
        if (time.second >= eventSpawn1) {
            eventSpawn1 += 5;
            if (boss.length === 0) {
                obstaculo.push(new Inimigo(-15, -15, 'turquoise', 10, 17, 0).nasce());
            }
        }
        if (time.second >= eventSpawn2 && !time.over(120)) {
            eventSpawn2 += 30;
            boss.push(new Boss(-50, -50, 'magenta', 60, 50, 0).nasce());
        }

        gameControls();
        ObstaculoManager.anime(obstaculo);
        BossManager.anime(boss);
        PowerUpManager.anime(powerUps);

        [[ammunition1, player2], [ammunition2, player1]].forEach(([amm, alvo]) => {
            BulletManager.animeShot(amm);
        });
        BulletManager.animeShot(ammunitionI);

        BossManager.choque(boss, [player1, player2]);
        if (Engine.separa(player1, player2)) {
            player1.manterNaTela();
            player2.manterNaTela();
        }
        ObstaculoManager.choque(obstaculo, [player1, player2]);

        [[ammunition1, player2], [ammunition2, player1]].forEach(([amm, alvo], i) => {
            BulletManager.destroiShot(amm, alvo, score[i]);
        });
        [ammunition1, ammunition2].forEach((amm, i) => {
            obstaculo.forEach(alvo => BulletManager.destroiShot(amm, alvo, score[i]));
            boss.forEach(alvo => BulletManager.destroiShot(amm, alvo, score[i]));
        });
        [player1, player2].forEach(P => BulletManager.destroiShot(ammunitionI, P));

        PowerUpManager.coleta(powerUps, [player1, player2]);

        BulletManager.autoDestroiShot(ammunition1);
        BulletManager.autoDestroiShot(ammunition2);
        BulletManager.autoDestroiShot(ammunitionI);

        ObstaculoManager.destroi(obstaculo);
        ObstaculoManager.autoDestroi(obstaculo);
        BossManager.destroi(boss);

        player1.show().showHp();
        player2.show().showHp();
        score.forEach(s => s.show());
        time.show();

        if (time.over(120)) {
            const winner = score[0].score > score[1].score ? 'Jogador 1' : (score[0].score < score[1].score ? 'Jogador 2' : 'Empate');
            jogo = new GameOver(winner, score);
            return;
        }
        if (player1.hp <= 0) {
            jogo = new GameOver('Jogador 2', score);
            return;
        }
        if (player2.hp <= 0) {
            jogo = new GameOver('Jogador 1', score);
            return;
        }
    }
    keyPressed() {
        if (keyCode === 32) ammunition1.push(new Bullet(player1.getX(), player1.getY(), 5, [-1, 0], score[0]));
        if (keyCode === 16) ammunition2.push(new Bullet(player2.getX(), player2.getY(), 5, [1, 0], score[1]));
    }
}

class GameOver extends Interface {
    #winner;
    #scores;
    constructor(winner, scores) {
        super();
        this.#winner = winner;
        this.#scores = [new Score(largura / 2 + 5, altura / 2 + 32, 15, [LEFT, TOP], scores[0].score), new Score(largura / 2 - 5, altura / 2 + 32, 15, [RIGHT, TOP], scores[1].score)];
    }
    show() {
        fill(255);
        noStroke();
        textSize(30);
        textAlign(CENTER, CENTER);
        text('Vencedor: ' + this.#winner, largura / 2, altura / 2);
        textSize(10);
        text('Pressione Enter para voltar ao início', largura / 2, altura - 30);
        this.#scores.forEach(s => s.show());
    }
    keyPressed() {
        if (keyCode === 13) {
            setup();
        }
    }
}