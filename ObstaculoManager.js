class ObstaculoManager{
    static anime(obstaculos){
        obstaculos.forEach(obstaculo =>{ 
            obstaculo.show().autoMove(1,70);
            if(obstaculo.hp !== obstaculo.hpInicial) obstaculo.showHp();
        });
    }
    static autoDestroi(obstaculos){
        const _obstaculos = obstaculos.filter(obstaculo =>
            ((0-obstaculo.tamanho)<obstaculo.getX() && obstaculo.getX()<(largura+obstaculo.tamanho) &&
            (0-obstaculo.tamanho)<obstaculo.getY() && obstaculo.getY()<(altura+obstaculo.tamanho))
        )
        obstaculos.length = 0;
        obstaculos.push(..._obstaculos)
    }
    static choque(obstaculos,alvo){
        for(let i=obstaculos.length-1 ; i >= 0 ; i--){
            const colidiu = alvo.some((A) => { if(Engine.colide(obstaculos[i],A)){
                A.hp -= 5;
                return true;
            }
            return false;
            })
            if(colidiu) obstaculos.splice(i,1);
        }
    }
    static destroi(obstaculos){
        const _obstaculos = obstaculos.filter(obstaculo => {
            if(obstaculo.hp>0){
                return true
            };
            const item = obstaculo.drop();
            if(item) powerUps.push(item);
            return false;
        });
        obstaculos.length = 0;
        obstaculos.push(..._obstaculos);
    }
}