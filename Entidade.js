class Entidade{
    #x;
    #y;
    #tamanho;
    constructor(x,y,tam){
        this.#x = x;
        this.#y = y;
        this.tamanho = tam;
    }
    getX(){return this.#x}
    setX(x){
        if(x>=0 && x<=largura) this.#x = x;
    }
    getY(){return this.#y}
    setY(y){
        if(y>=0 && y<=altura)this.#y = y;
    }
    get tamanho(){
        return this.#tamanho;
    }
    set tamanho(tam){
        if(tam>=2 && tam<50) this.#tamanho = tam;
    }
    /**
     * @param {"esquerda"|"direita"|"cima"|"baixo"} sentido
     * @param {number} speed
     */
    move(sentido,speed){
        if(sentido === 'esquerda' && this.#x>=0) this.#x = this.#x - speed;
        if(sentido === 'direita'&& this.#x<=largura) this.#x = this.#x + speed;
        if(sentido === 'cima' && this.#y>=0) this.#y = this.#y - speed;
        if(sentido === 'baixo' && this.#y<=altura) this.#y = this.#y + speed;
    }
}