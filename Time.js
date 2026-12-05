class Time{
    #frame
    #second
    constructor(){
        this.#frame=1;
        this.#second=0;
    }
    setFrame(){
        this.#frame ++;
    }
    getFrame(){
        return this.#frame
    }
    set second(f){
        if(f%60 === 0){
            this.#second ++;
        }
    }
    show(){ //seria o meu get second mostrado na tela
        fill('gray');
        noStroke();
        textSize(10);
        textAlign(CENTER,TOP);
        text('Time: '+this.#second,width/2,10);
    }
}