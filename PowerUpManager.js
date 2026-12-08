class PowerUpManager{
    static anime(pwus){
        pwus.forEach(pUp => pUp.show());
    }
    static coleta(pwus,alvos){
        const _powerUps = pwus.filter(pUp => {
            return !alvos.some(alvo =>{
                if(Engine.colide(pUp,alvo)){
                    pUp.efeito(alvo);
                    return true;
                }
                return false;
            });
        });
        pwus.length = 0;
        pwus.push(..._powerUps);
    }
}