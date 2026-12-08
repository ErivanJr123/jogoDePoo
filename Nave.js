class Nave extends Entidade{
    #cor;
    #hp;
    #hpInicial;
    #hpMax;
    #defesa;
    constructor(x,y,cor,hp = 20,tam=20, defesa=0){
        super(x,y,tam);
        this.#cor = cor;
        this.#hp = hp;
        this.#hpInicial = hp;
        this.#hpMax = hp;
        this.#defesa = defesa;
    }
    set cor(novaCor){
        if(novaCor) this.#cor = novaCor;
    }
    get cor(){
        return this.#cor;
    }
    set hp(hpNovo){
        this.#hp = Math.max(0,Math.min(hpNovo,this.#hpMax));
    }
    get hp(){
        return this.#hp;
    }
    get hpInicial(){
        return this.#hpInicial;
    }
    giveDefesa(){
        if(this.#defesa<3){
            this.#defesa ++;
            this.#hpMax = this.#hpInicial + 10*this.#defesa;
        }
        this.hp = this.#hp + 10;
    }
    show(){
        fill(this.#cor);
        stroke(0);
        square(this.getX()-this.tamanho/2, this.getY()-this.tamanho/2,this.tamanho);
        return this;
    }
    showHp(){
        const cores = ['lime', 'cyan', 'dodgerblue', 'gold'];
        const lT = this.tamanho + 10, x = this.getX()-lT/2, y = this.getY()-this.tamanho/2 - 8;
        const lA = this.#hp*lT/this.#hpMax;
        noStroke();
        fill(180,0,0);
        rect(x,y,lT,4);
        fill(cores[this.#defesa]);
        rect(x,y,lA,4);
        return this;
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