var largura = 400 , altura = 400;
var player1,player2 , ammunition1, ammunition2;
var time;

function setup() {
  createCanvas(largura, altura);
  describe("A 400 by 400 pixel gray canvas.");
  f=1; s=0;
  player1 = new Nave(largura-30,altura-30,"blue")
  player2 = new Nave(30, 30, "red");
  time = new Time();
  ammunition1 = []
  ammunition2 = []
}

function draw() {
  background(25);
  player1.show();
  player2.show();
  gameControls();
  [[ammunition1,player2], [ammunition2,player1]].forEach(([amm,alvo]) => {
    ShotPlay.animeShot(amm);
    ShotPlay.destroiShot(amm,alvo);
    ShotPlay.autoDestroiShot(amm);
  })

  time.second = time.getFrame();
  time.setFrame();
  time.show()
}

function keyPressed(){
  if(keyCode === 32) ammunition1.push(new Bullet(player1.getX(),player1.getY(),5,'esquerda'));
  if(keyCode === 16) ammunition2.push(new Bullet(player2.getX(),player2.getY(),5,'direita'));
}
function keyReleased(){
}

function gameControls(){
  // comandos player 1
  if(keyIsDown(UP_ARROW)) player1.move('cima',3);
  if(keyIsDown(DOWN_ARROW)) player1.move('baixo',3);
  if(keyIsDown(LEFT_ARROW)) player1.move('esquerda',3);
  if(keyIsDown(RIGHT_ARROW)) player1.move('direita',3);
  // comandos player 2
  if(keyIsDown('KeyW')) player2.move('cima',3);
  if(keyIsDown('KeyS')) player2.move('baixo',3);
  if(keyIsDown('KeyA')) player2.move('esquerda',3);
  if(keyIsDown('KeyD')) player2.move('direita',3);
}