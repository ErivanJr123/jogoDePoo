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
        return this.#frame;
    }
    set second(f){
        if(f%60 === 0){
            this.#second ++;
        }
    }
    get second(){
        return this.#second;
    }
    over(){
        return (this.#second >= 120)?true:false;
    }
    show(){
        fill('gray');
        noStroke();
        textSize(10);
        textAlign(CENTER,TOP);
        text('Time: '+this.#second,width/2,10);
    }
}