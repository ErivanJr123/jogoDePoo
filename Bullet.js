class Bullet extends Entidade{
    #ux;
    #uy;
    #autor;
    constructor(x,y,tam,sentido,autor=null){
        super(x,y,tam);
        [this.#ux,this.#uy] = sentido;
        this.#autor = autor;
    }
    show(){
        fill("orange");
        stroke("yellow");
        circle(this.getX(),this.getY(),this.tamanho);
    }
    get autor(){
        return this.#autor || null;
    }
    autoMove(speed){
        this.setX(this.getX()+this.#ux*speed);
        this.setY(this.getY()+this.#uy*speed);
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