class ShotPlay{
    static animeShot(ammunition){
        ammunition.forEach(shot => {
            shot.show();
            shot.automove(4);
        });
    }
    static autoDestroiShot(ammunition){
        ammunition.forEach((shot,i) => {
            if(shot.getX() <= 0 || shot.getX() > largura) ammunition.splice(i,1);
        });
    }
    static destroiShot(ammunition,alvo){
        for(let i=ammunition.length-1;i>=0;i--){
            if(Engine.colide(ammunition[i],alvo)) ammunition.splice(i,1);
        }
        /*
        ammunition.forEach((shot,i)=>{
            if(Engine.colide(shot,alvo)) ammunition.splice(i,1);
        })*/
    }
}