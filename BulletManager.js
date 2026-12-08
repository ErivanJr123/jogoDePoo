class BulletManager{
    static animeShot(ammunition){
        ammunition.forEach(shot => {
            shot.show();
            shot.autoMove(4);
        });
    }
    static autoDestroiShot(ammunition){
        ammunition.forEach((shot,i) => {
            if(shot.getX() <= (0-shot.tamanho/2) || shot.getX() > (largura+shot.tamanho/2)) ammunition.splice(i,1);
        });
    }
    static destroiShot(ammunition,alvo){
        for(let i=ammunition.length-1;i>=0;i--){
            if(Engine.colide(ammunition[i],alvo)){
                ammunition[i].autor?.addScore(1);
                ammunition.splice(i,1);
                alvo.hp --;
            }
        }
    }
}