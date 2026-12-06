class EnemiPlay{
    static anime(inimigos){
        inimigos.forEach(inimigo => inimigo.show().autoMove(1));
    }
    static autoDestroi(inimigos){
        const dentro = inimigos.filter(inimigo =>
            (0<inimigo.getX() && inimigo.getX()<largura &&
            0<inimigo.getY() && inimigo.getY()<altura)
        )
        inimigos.length = 0;
        inimigos.push(...dentro)
    }
    static choque(inimigos,alvo){
        for(let i=0 ; i < alvo.length ; i++){
            inimigos.forEach(inimigo => {if(Engine.colide(inimigo,alvo[i])){
                inimigo.hp = 0;
                alvo[i].hp -= 5;
            }})
        }
    }
    static destroi(inimigos){
        const sobreviventes = inimigos.filter(inimigo => inimigo.hp > 0);
        inimigos.length = 0;
        inimigos.push(...sobreviventes);
    }
}
