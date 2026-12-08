class PowerUp extends Entidade{
    #cor;
    #simb;
    constructor(x,y,cor,simb){
        super(x,y,14);
        this.#cor = cor;
        this.#simb = simb;
    }
    show(){
        stroke(this.#cor)
        fill(255,35);
        circle(this.getX(),this.getY(),this.tamanho);

        noStroke();
        fill(255);
        textAlign(CENTER,CENTER);
        textSize(this.tamanho/2);
        text(this.#simb,this.getX(),this.getY())
        return this;
    }
    hitBox(){
        return{
            centro: [this.getX(),this.getY()],
            borda: (ux,uy) => {
                return [this.getX() + ux*this.tamanho/2,this.getY() + uy*this.tamanho/2];
            }
        }
    }
}

class Reparo extends PowerUp{
    constructor(x,y){
        super(x,y,'lime','🛠️');
    }
    efeito(alvo){
        alvo.hp += 5;
    }
}

class Escudo extends PowerUp{
    constructor(x,y){
        super(x,y,'cyan','🛡️');
    }
    efeito(alvo){
        alvo.giveDefesa();
    }
}