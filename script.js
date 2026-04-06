let canvas;
let ctx;
let FPS = 50;
let ampleC = 50;
let altC = 50;


let retras = 0;

let escenari = [
    [0, 0, 0, 0, 2, 0, 2, 0, 2, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 2, 2, 2, 2, 2, 0, 2, 2, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 2, 2, 2, 2, 2, 2, 3, 2, 0, 2, 2, 2, 2, 0, 0, 0, 0, 2, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0],
    [2, 0, 0, 2, 2, 2, 2, 2, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0],
    [2, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 2, 2, 0, 2, 2, 2, 2, 1, 0],
    [2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 2, 0, 0, 0, 0, 0],
    [2, 0, 0, 0, 2, 2, 2, 2, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 2, 0, 0, 0, 0, 0],
    [2, 0, 0, 0, 0, 0, 2, 2, 2, 2, 0, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 2, 0, 0, 0, 0, 0],
    [0, 0, 0, 2, 2, 0, 0, 2, 2, 2, 2, 2, 2, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 2, 0, 0, 0, 0, 0],
    [0, 0, 0, 2, 2, 0, 0, 0, 0, 2, 2, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 2, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 2, 2, 0, 0, 0, 0, 0],
    [0, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1],
    [0, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 2, 2, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
    [0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 2, 2, 2, 1, 0, 0, 0, 1, 1, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 2, 2, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]

]

function dibuixaEscenari() {
    
    for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 36; x++) {
            let tile = escenari[y][x]

            ctx.drawImage(tilemap,tile*32,0,32,32,x*ampleC,y*altC,ampleC,altC)
        }

    }
}

let tilemap;
let imatge;
let foto;
let noa, julen, noa2, noa3;
let rojo;
let sonidoLlave = new Audio('./sonidos/llave.mp3');
let sonidoPuerta = new Audio('./sonidos/puerta.mp3');
let sonidoVida = new Audio('./sonidos/vida.mp3');

function inicializar() {
    canvas = document.getElementById("pantalla");
    ctx = canvas.getContext('2d');
    imatge = new Image();
    imatge.src = './img/hola.png'
    foto = new Image();
    foto.src = './img/adios.png'
    tilemap= new Image();
    tilemap.src = './img/tilemap.png'
    descarga = new Image();
    descarga.src = './img/descarga.png'

    julen = new prota(0, 200);
    noa = new enemig(350, 350)
    noa2 = new enemig(250, 100)
    noa3 = new enemig(1200, 300)
    rojo = new corazon(800, 50)

    setInterval(function () {
        principal();
    }, 1000 / FPS)
}
function borrarPantalla() {
    canvas.width = 1800
    canvas.height = 600
}

let prota = function (x, y) {
    this.x = x;
    this.y = y;
    this.vidas= 1;

    this.muerte =function(x,y){
        let estaMuerto = false;
        if(this.x == x && this.y == y){
            estaMuerto = true;
        }
        return estaMuerto
    }

     this.dibuixa = function () {
        ctx.drawImage(imatge, this.x, this.y, 50, 50)
    }
    this.text = function () {
        ctx.font = '30px impact'
        ctx.fillStyle = '#5555'
        ctx.fillText("X:" + this.x + " Y: " + this.y, 50, 50)

    }
    this.margenes = function (x, y) {
        let colisio = false;
        if (escenari[y / 50][x / 50] == 0 || escenari[y / 50][x / 50] == 0) {
            colisio = true;
            return colisio;
        }

        return colisio;

    }
    this.logica = function () {
        if (escenari[this.y / 50][this.x / 50] == 3) {
            this.clau = true;
            sonidoLlave.play();
            alert("HAS ENCONTRADO LA LLAVE")
            escenari[this.y / 50][this.x / 50] = 2
        }
        if (escenari[this.y / 50][this.x / 50] == 1) {
            if (this.clau) {
                sonidoPuerta.play();
                alert("HAS ABIERTO LA PUERTA")
            } else {
                alert("ESTÁ CERRADA")
            }
        }if (this.x == rojo.x && this.y == rojo.y) {
    this.vidas++;
    sonidoVida.play();
    alert("TIENES UNA VIDA MÁS");
    rojo.x = -100;
    rojo.y = -100;
        

        }

    }


    this.adalt = function () {
        if (!this.margenes(this.x, this.y - 50)) {
            this.y = this.y - 50
            this.logica()
        }

    }

    this.baix = function () {
        if (!this.margenes(this.x, this.y + 50)) {
            this.y = this.y + 50
            this.logica()
        }
    }

    this.dreta = function () {
        if (!this.margenes(this.x + 50, this.y)) {
            this.x = this.x + 50
            this.logica()
        }
    }

    this.esquerra = function () {
        if (!this.margenes(this.x - 50, this.y)) {
            this.x = this.x - 50
            this.logica()
        }
    }

}

let enemig = function (x, y) {
    this.x = x;
    this.y = y;

    this.dibuixa = function () {
        ctx.drawImage(foto, this.x, this.y, 50, 50)
    }
    this.margenes = function (x, y) {
        let colisio = false;
        if (escenari[y / 50][x / 50] == 0 || escenari[y / 50][x / 50] == 0) {
            colisio = true;
            return colisio;
        }

        return colisio;
    }

    this.mou = function () {

        let muerto = julen.muerte(this.x,this.y)
        if (muerto) {
    julen.vidas--; 

    if (julen.vidas > 0) {
        alert("UNA VIDA MENOS" + julen.vidas)
        julen.x = 0;
        julen.y = 200
    
    } else {
        alert("GAME OVER")
        julen.x = 0
        julen.y = 200
        julen.vidas = 1;
        escenari[2][9] = 3;
        rojo.x = 800;
    rojo.y = 50;
    }

    
}
        retras++;

        if (retras == 50) {
            retras = 0;
            let posicion = Math.floor(Math.random() * 4)
            if (posicion == 0) {
                if (!this.margenes(this.x - 50, this.y)) {
                    this.x = this.x - 50

                }
            } if (posicion == 1) {
                if (!this.margenes(this.x + 50, this.y)) {
                    this.x = this.x + 50

                }
            } if (posicion == 2) {
                if (!this.margenes(this.x, this.y - 50)) {
                    this.y = this.y - 50

                }
            } if (posicion == 3) {
                if (!this.margenes(this.x, this.y + 50)) {
                    this.y = this.y + 50

                }


            }
        }

    }




}
let corazon = function (x, y) {
    this.x = x;
    this.y = y;



     this.dibuixa = function () {
        ctx.drawImage(descarga, this.x, this.y, 50, 50)
    }
}

function dibujarVidas() {
    for (let i = 0; i < julen.vidas; i++) {
        ctx.drawImage(descarga, 20 + i * 60, 10, 50, 50);
    }
}








function principal() {
    borrarPantalla();
    dibuixaEscenari();
    

    julen.dibuixa();

    julen.text();
     

    noa.dibuixa();
    noa.mou();
    noa2.dibuixa();
    noa2.mou();
    noa3.dibuixa();
    noa3.mou();
   rojo.dibuixa();
    dibujarVidas();


}



document.addEventListener('keydown', function (tecla) {
    if (tecla.key == 'ArrowUp') {
        julen.adalt()
    }
    if (tecla.key == 'ArrowDown') {
        julen.baix()
    }

    if (tecla.key == 'ArrowRight') {
        julen.dreta()
    }

    if (tecla.key == 'ArrowLeft') {
        julen.esquerra()
    }
})