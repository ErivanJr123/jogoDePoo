class BossManager {
    static anime(bosses) {
        bosses.forEach(boss => boss.show().showHp().autoMove(1, 70));
    }

    static choque(bosses, players, dano = 5) {
        bosses.forEach(boss => {
            players.forEach(player => {
                if (Engine.separa(player, boss)) {
                    player.hp -= dano;
                    player.manterNaTela();
                }
            });
        });
    }

    static destroi(bosses) {
        const _bosses = bosses.filter(boss => {
            if (boss.hp > 0) return true;
            const item = boss.drop();
            if (item) powerUps.push(item);
            return false;
        });
        bosses.length = 0;
        bosses.push(..._bosses);
    }
}