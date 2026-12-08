class Time{
    #frame
    #second
    constructor(){
        this.#frame=1;
        this.#second=0;
    }
    addFrame(){
        this.#frame ++;
        return this;
    }
    getFrame(){
        return this.#frame;
    }
    addSecond(){
        this.#second += 1/60
        return this;
    }
    get second(){
        return this.#second;
    }
    over(passou){
        return (this.#second >= passou)?true:false;
    }
    show(){
        fill('gray');
        noStroke();
        textSize(10);
        textAlign(CENTER,TOP);
        text('Time: '+Math.round(this.#second),largura/2,10);
    }
}