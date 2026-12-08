class Engine{
    static colide(ent1,ent2){
        const hbEnt1 = ent1.hitBox();
        const hbEnt2 = ent2.hitBox();
        const centro1 = [...hbEnt1.centro];
        const centro2 = [...hbEnt2.centro];

        const [ux,uy] = this.vetorDiretor(centro1,centro2);
        if( ux === 0 && uy === 0) return true;

        const borda1 = hbEnt1.borda(ux,uy);
        const borda2 = hbEnt2.borda(-ux,-uy);
        const [bx,by] = this.vetorDiretor(borda1,borda2);
        
        return (bx*ux+by*uy) <= 0;
    }
    static separa(ent1, ent2) {
        if (!this.colide(ent1, ent2)) return false;

        const [hb1, hb2] = [ent1.hitBox(), ent2.hitBox()];
        let [ux, uy] = this.vetorDiretor(hb1.centro, hb2.centro);
        if (ux === 0 && uy === 0) [ux, uy] = [1, 0];

        const penetracao = this.dist(hb1.borda(ux, uy), hb2.borda(-ux, -uy));
        const massaTotal = ent1.tamanho + ent2.tamanho;

        [[ent1, ent2.tamanho, -1], [ent2, ent1.tamanho, 1]].forEach(([ent, massaOposta, dir]) => {
            const deslocamento = penetracao * (massaOposta / massaTotal) * dir;
            ent.setX(ent.getX() + ux * deslocamento);
            ent.setY(ent.getY() + uy * deslocamento);
        });

        return true;
    }
    /**
     * Percorre um array numérico e retorna o indice do menor valor
     * 
     * @param {number[]} valores - array com n termos
     * @returns {number} O indice do menor elemento (ou -1 para array vazio)
     */
    static indiceMin(valores){
        let indMin = valores.length>0?0:-1;
        for(let i=1;i<valores.length;i++){
            if(valores[i]<valores[indMin]){
                indMin = i;
            };
        }
        return indMin;
    }

    static dist(ponto1,ponto2){
        const [x1,y1] = ponto1;
        const [x2,y2] = ponto2;
        return Math.sqrt((x2-x1)*(x2-x1) + (y2-y1)*(y2-y1));
    }
    /**
     * Calcula o vetor diretor unitário 
     * 
     * @param {[number,number]} ponto1 - Ponto inicial formato `[ x, y ]`
     * @param {[number,number]} ponto2 - Ponto final formato `[ x, y ]`
     * @returns {[number,number]} retorna um vetor diretor unitário `[ ux, uy ]`.
     */
    static vetorDiretor(ponto1,ponto2){
        const modulo = this.dist(ponto1,ponto2);
        if(modulo===0) return [0,0];
        const dx = ponto2[0] - ponto1[0], dy = ponto2[1] - ponto1[1];
        return [dx/modulo,dy/modulo];
    }
}