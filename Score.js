class Score extends Entidade{
    #score;
    #align;
    constructor(x,y,tam,align,score = 0){
        super(x,y,tam);
        this.#score = score;
        this.#align = align;
    }
    get score(){
        return this.#score;
    }
    addScore(valor){
        this.#score += valor;
    }
    show(){
        const [h,v] = this.#align;
        fill('gray');
        noStroke();
        textSize(this.tamanho);
        textAlign(h,v);
        text('Score: '+this.score,this.getX(),this.getY());
    }
}