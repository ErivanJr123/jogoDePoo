class Bullet extends Entidade{
    #sentido;
    constructor(x,y,tam,sentido){
        super(x,y,tam);
        this.#sentido = sentido;
    }

    show(){
        fill("orange");
        stroke("yellow");
        circle(this.getX(),this.getY(),this.tamanho);
    }
    autoMove(speed){
        this.move(this.#sentido,speed);
    }
    hitBox(){
        return {
            centro:[this.getX(),this.getY()],
            borda: (ux,uy) => {
                return [this.getX() + ux*(this.tamanho-3)/2,
                        this.getY() + uy*(this.tamanho-3)/2]
            }
        }
    }
}