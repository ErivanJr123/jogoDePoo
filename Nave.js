class Nave extends Entidade{
    #cor;
    constructor(x,y,cor,tam=20){
        super(x,y,tam);
        this.#cor = cor;
    }

    set cor(novaCor){
        if(novaCor) this.#cor = novaCor;
    }
    get cor(){
        return this.#cor;
    }

    show(){
        fill(this.#cor);
        stroke(0);
        square(this.getX()-this.tamanho/2, this.getY()-this.tamanho/2,this.tamanho);
    }
    hitBox(){
        const meio=(this.tamanho-2)/2;
        return {
            centro: [this.getX(),this.getY()],
            borda: (ux,uy) => {
                const s = meio/Math.max(Math.abs(ux),Math.abs(uy))
                return [this.getX() + ux*s, this.getY() + uy*s]
            }
        }
    }
}