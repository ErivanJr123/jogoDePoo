class Interface{
    show(){}
    keyPressed(){}
}

class Inicio extends Interface{
    show(){
        fill(255);
        noStroke();
        textSize(50);
        textAlign(CENTER,CENTER);
        text('Space Shooting',largura/2,altura/2);
        textSize(10);
        text('Pressione Enter para Começar',largura/2,altura-30);
    }
    keyPressed(){
        if(keyCode === 13) jogo = new Game();
    }
}

class Game extends Interface{
    show(){
        player1.show().showHp();
        player2.show().showHp();
        gameControls();
        [[ammunition1,player2], [ammunition2,player1]].forEach(([amm,alvo]) => {
            ShotPlay.animeShot(amm);
            ShotPlay.destroiShot(amm,alvo);
            ShotPlay.autoDestroiShot(amm);
        })
        time.second = time.getFrame();
        time.setFrame();
        time.show()
        if(time.getFrame()%60 === 0){
            inimigo.push(new Inimigo(Math.random()*largura,Math.random()*altura,'purple',3));
        }
        [ammunition1,ammunition2].forEach((amm) => {
            inimigo.forEach(alvo => ShotPlay.destroiShot(amm,alvo));
        })
        
        EnemiPlay.anime(inimigo);
        EnemiPlay.choque(inimigo,[player1,player2]);
        EnemiPlay.destroi(inimigo);
        EnemiPlay.autoDestroi(inimigo);
        
        if(time.over()){
            const winner = player1.getScore()>player2.getScore()?'Jogador 1': (player2.getScore()>player1.getScore()?'Jogador 2':'Empate');
            jogo = new GameOver(winner);
            return;
        }
        if(player1.hp <= 0) {
            jogo = new GameOver('Jogador 2');
            return
        }
        if(player2.hp <= 0){
            jogo = new GameOver('Jogador 1');
            return
        }
    }
    keyPressed(){
        if(keyCode === 32) ammunition1.push(new Bullet(player1.getX(),player1.getY(),5,'esquerda'));
        if(keyCode === 16) ammunition2.push(new Bullet(player2.getX(),player2.getY(),5,'direita'));
    }
}

class GameOver extends Interface{
    #winner
    constructor(winner){
        super();
        this.#winner = winner;
    }
    show(){
        fill(255);
        noStroke();
        textSize(30);
        textAlign(CENTER,CENTER);
        text('Vencedor: '+this.#winner,largura/2,altura/2);
        textSize(10);
        text('Pressione Enter para jogar Novamente',largura/2,altura-30);
    }
    keyPressed(){
        if(keyCode === 13){
            setup();
        }
    }
}