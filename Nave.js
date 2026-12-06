class Nave extends Entidade{
    #cor;
    #hp;
    #hpMax;
    #score;
    constructor(x,y,cor,hp = 20,tam=20,score = 0){
        super(x,y,tam);
        this.#cor = cor;
        this.#hp = hp;
        this.#hpMax = hp;
        this.#score = score;
    }

    set cor(novaCor){
        if(novaCor) this.#cor = novaCor;
    }
    get cor(){
        return this.#cor;
    }
    set hp(hpNovo){
        if(hpNovo>=0 && hpNovo<=this.#hpMax){
            this.#hp = hpNovo;
        }
    }
    get hp(){
        return this.#hp;
    }
    setScore(score){
        this.#score = score;
    }
    getScore(){
        return this.#score;
    }

    show(){
        fill(this.#cor);
        stroke(0);
        square(this.getX()-this.tamanho/2, this.getY()-this.tamanho/2,this.tamanho);
        return this;
    }
    showHp(){
        fill(0);
        noStroke(0);
        textSize(5);
        textAlign(CENTER,CENTER);
        text('HP: '+this.#hp,this.getX(),this.getY());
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