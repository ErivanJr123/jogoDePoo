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
        this.#x = x;
    }
    getY(){return this.#y}
    setY(y){
        this.#y = y;
    }
    get tamanho(){
        return this.#tamanho;
    }
    set tamanho(tam){
        if(tam>=2 && tam<=50) this.#tamanho = tam;
    }
    /**
     * Permite movimento no sentido e velocidade determinados.
     * @param {"esquerda"|"direita"|"cima"|"baixo"|[number, number]} sentido Direção cardinal ou vetor diretor unitário `[ux, uy]`.
     * @param {number} speed Velocidade do deslocamento em pixels por frame.
     */
    move(sentido,speed){
        if(sentido === 'esquerda') this.#x = this.#x - speed;
        if(sentido === 'direita') this.#x = this.#x + speed;
        if(sentido === 'cima') this.#y = this.#y - speed;
        if(sentido === 'baixo') this.#y = this.#y + speed;
        return this;
    }
    manterNaTela(){
        const min = this.#tamanho / 2;
        this.#x = Math.max(min, Math.min(this.#x, largura - min));
        this.#y = Math.max(min, Math.min(this.#y, altura - min));
        return this;
    }
    /**
     * Retorna a estrutura geométrica da hitbox para detecção de colisão.
     * @returns {{
     *   centro: [number, number],
     *   borda: function(number, number): [number, number]
     * }} Objeto contendo o centro `[x, y]` e a função `borda(ux, uy)`, que recebe as componentes do vetor diretor unitário e calcula o ponto exato da borda nessa direção.
     */
    hitBox(){}
}