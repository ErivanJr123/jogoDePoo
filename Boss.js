class Boss extends Inimigo{
    #chegouNoCentro = false;
    #vetorCentro; //[ux,uy]
    #ft2pi = 0;
    constructor(x=-50,y=-50,cor='magenta',hp=60,tam=50,defesa=0){
        super(x,y,cor,hp,tam,defesa);
    }
    setX(x){
        if(this.#chegouNoCentro) return;
        super.setX(x);
    }
    nasce(){
        super.nasce();
        this.#vetorCentro = Engine.vetorDiretor([this.getX(),this.getY()],[largura/2,altura/2]);
        return this;
    }
    centralizar(speed){
        if(this.#chegouNoCentro) return this;
        const distancia = Engine.dist([this.getX(),this.getY()],[largura/2,altura/2]);
        this.setX(this.getX()+this.#vetorCentro[0]*Math.min(speed,distancia));
        this.setY(this.getY()+this.#vetorCentro[1]*Math.min(speed,distancia));
        if(distancia <= 0.1) this.#chegouNoCentro = true;
        return this;
    }
    oscilar(speed){
        if(!this.#chegouNoCentro) return this;
        this.#ft2pi += 0.05;
        const novoY = this.getY()+Math.cos(this.#ft2pi)*speed
        this.setY(Math.max(0+this.tamanho/2,Math.min(novoY, altura-this.tamanho/2)));
        return this;
    }
    atacar(){
        if(!this.#chegouNoCentro) return this;
        this.timerAttack.addFrame().addSecond();
        if(this.timerAttack.over(1)){
            const coords = [player1,player2].map(player =>  [player.getX(),player.getY()]);
            const vetorDiretor = coords.map(coord => Engine.vetorDiretor([this.getX(),this.getY()],coord));
            vetorDiretor.forEach(parOrdenado => ammunitionI.push(new Bullet(this.getX(),this.getY(),10,parOrdenado)));
            this.timerAttack = new Time();
        }
        return this
    }
    autoMove(speed,r=0){
        this.centralizar(speed).oscilar(speed).atacar();
        return this;
    }
    drop(){
        return new Escudo(this.getX(),this.getY());
    }
}