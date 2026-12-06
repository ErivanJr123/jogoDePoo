var largura = 400 , altura = 400;
var jogo;
var player1,player2 , ammunition1, ammunition2,inimigo;
var time;
var winner;

function setup() {
  createCanvas(largura, altura);
  describe("Game Space Shoting");
  jogo = new Inicio();
  f=1; s=0; winner = '...';
  player1 = new Nave(largura-30,altura-30,"blue")
  player2 = new Nave(30, 30, "red");
  time = new Time();
  ammunition1 = []
  ammunition2 = []
  inimigo = []
}

function draw() {
  background(25);
  jogo.show();
}

function keyPressed(){
  jogo.keyPressed();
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