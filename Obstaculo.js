class Obstaculo extends Nave{
    #sentido;
    #vibra;
    constructor(x,y,cor,hp,tam=20,defesa=0){
        super(x,y,cor,hp,tam,defesa);
        this.#sentido = ['direita','esquerda','cima','baixo'][Math.floor(Math.random()*4)];
        this.#vibra = Math.random() < 0.5;
        if(this.#vibra && Math.random()<0.2) this.giveDefesa();
    }
    autoMove(speed){
        if(this.#vibra){
            const sentido = ['direita','esquerda','cima','baixo'][Math.floor(Math.random()*4)];
            this.move(sentido,speed*3);
            this.manterNaTela();
            return this;
        }
        this.move(this.#sentido,speed);
        return this;
    }
    /**
     * Instancia um novo powerUp
     */
    drop(){
        return null;
    }
}
