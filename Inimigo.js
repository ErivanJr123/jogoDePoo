class Inimigo extends Obstaculo{
    #timerAttack;
    #moveSet;
    #ux;
    #uy;
    #investindo = false;
    #alvoDetectado;

    constructor(x=-50,y=-50,cor='turquoise',hp=5,tam=15,defesa=0){
        super(x,y,cor,hp,tam,defesa);
        this.#timerAttack = new Time();
        this.#moveSet = Math.round(Math.random());
    }
    get timerAttack(){
        return this.#timerAttack;
    }
    set timerAttack(t){
        if(t instanceof Time) this.#timerAttack = t;
    }
    nasce(){
        const lado = ['cima','baixo','esquerdo','direito'][Math.floor(Math.random()*4)];
        switch (lado) {
            case 'cima':
                this.setY(0-this.tamanho/2);
                this.setX(Math.round(Math.random()*largura));
                break;
            case 'baixo':
                this.setY(altura+this.tamanho/2);
                this.setX(Math.round(Math.random()*largura));
                break;
            case 'esquerdo':
                this.setX(0-this.tamanho/2);
                this.setY(Math.round(Math.random()*altura));
                break;
            case 'direito':
                this.setX(largura+this.tamanho/2);
                this.setY(Math.round(Math.random()*altura));
                break;
        }
        return this;
    }
    detectar(){
        const players = [player1,player2];
        const inimigo = [this.getX(),this.getY()];
        const distancias = players.map(player => Engine.dist([player.getX(),player.getY()],inimigo));
        const maisPerto = Engine.indiceMin(distancias);
        const alvo = [players[maisPerto].getX(),players[maisPerto].getY()];

        this.#alvoDetectado = {
            distancia: distancias[maisPerto],
            alvo,
            inimigo,
            vetorDiretor: Engine.vetorDiretor(inimigo, alvo)
        };
        return this;
    }
    /**
     * persegue o jogador
     * @param {[number]} speed valocidade do movimento
     * @param {number} r - distancia objetivo (faz parar assim que estiver perto o suficiente)
     */
    perseguir(speed,r){
        if(this.#investindo) return this;
        const { distancia, vetorDiretor: [ux, uy] } = this.#alvoDetectado;
        const passo = Math.sign(distancia - r)*Math.min(Math.abs(distancia-r),speed);
        this.setX(this.getX()+ux*passo);
        this.setY(this.getY()+uy*passo);
        return this;
    }
    investir(speed){
        if(!this.#investindo) return this;
        this.setX(this.getX()+1.5*speed*this.#ux);
        this.setY(this.getY()+1.5*speed*this.#uy);
        return this;
    }
    atacar(r){
        if(this.#investindo) return this;
        const { distancia, vetorDiretor } = this.#alvoDetectado;
        if(distancia<=r+1 && distancia>=r-1){
            this.#timerAttack.addFrame().addSecond();
            if(this.#timerAttack.over(0.5)){
                switch (this.#moveSet) {
                    case 0:
                        ammunitionI.push(new Bullet(this.getX(),this.getY(),5,vetorDiretor));
                        this.#timerAttack = new Time();
                        break;
                    case 1:
                        [this.#ux, this.#uy] = vetorDiretor;
                        this.#investindo = true;
                        this.#timerAttack = new Time();
                        break;
                }
            }
        }
        return this;
    }
    autoMove(speed,r=70){
        this.detectar().perseguir(speed,r).atacar(r).investir(speed);
        return this;
    }
    drop(){
        return new Reparo(this.getX(),this.getY());
    }
}   