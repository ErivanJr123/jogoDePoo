class Controle{
    teclas={};
    static keyPressed(){
        this.teclas[key.toLowerCase()] = true;
    }
    static keyReleased(){
        this.teclas[key.toLowerCase()] = false;
    }
}