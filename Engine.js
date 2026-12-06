class Engine{
    static colide(ent1,ent2){
        const hbEnt1 = ent1.hitBox();
        const hbEnt2 = ent2.hitBox();
        const centro1 = [...hbEnt1.centro];
        const centro2 = [...hbEnt2.centro];

        const [ux,uy] = this.vetorDiretor(centro1,centro2); // vetor diretor dos centros
        if( ux === 0 && uy === 0) return true; // é verdade sempre que colidir

        const borda1 = hbEnt1.borda(ux,uy);
        const borda2 = hbEnt2.borda(-ux,-uy);
        const [bx,by] = this.vetorDiretor(borda1,borda2); //vetor diretor das bordas;
        
        return (bx*ux+by*uy) <= 0;
    }
    static dist(ponto1,ponto2){
        let [x1,y1] = ponto1;
        let [x2,y2] = ponto2;
        return Math.sqrt((x2-x1)*(x2-x1) + (y2-y1)*(y2-y1));
    }
    /**
     * Calcula o vetor diretor
     * 
     * @param {[number,number]} ponto1 - Ponto inicial formato [ x, y ]
     * @param {[number,number]} ponto2 - Ponto final formato [ x, y ]
     * @returns {[number,number]} - retorna um vetor diretor unitário [ ux, uy ].
     */
    static vetorDiretor(ponto1,ponto2){
        const modulo = this.dist(ponto1,ponto2);
        if(modulo===0) return [0,0];
        const dx = ponto2[0] - ponto1[0], dy = ponto2[1] - ponto1[1];
        return [dx/modulo,dy/modulo];
    }
}