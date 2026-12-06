class Inimigo extends Nave{
    #sentido;
    constructor(x,y,cor,hp){
        super(x,y,cor,hp);
        this.#sentido = ['direita','esquerda','cima','baixo'][Math.floor(Math.random()*4)];
    }
    autoMove(speed){
        this.move(this.#sentido,speed);
    }
}