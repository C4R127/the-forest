var juego = new Phaser.Game(800, 600, Phaser.CANVAS, 'bloque_juego');

var fondo, gato, teclas, obstaculos, musicaFondo;
var direccionActual = 'wait'; 

var anchoFrame = 200; 
var altoFrame = 150;  

var estadoPrincipal = {
    preload: function() {
        // Carga de assets (imágenes, spritesheets y audio)
        juego.load.image('fondo', 'img/escenario.png');
        juego.load.spritesheet('cat_up', 'img/cat_up.png', anchoFrame, altoFrame);
        juego.load.spritesheet('cat_down', 'img/cat_down.png', anchoFrame, altoFrame);
        juego.load.spritesheet('cat_left', 'img/cat_left.png', anchoFrame, altoFrame);
        juego.load.spritesheet('cat_right', 'img/cat_right.png', anchoFrame, altoFrame);
        juego.load.spritesheet('cat_wait', 'img/cat_wait.png', anchoFrame, altoFrame);
        juego.load.audio('musica_bosque', 'img/musica.mp3');
    },

    create: function() {
        juego.physics.startSystem(Phaser.Physics.ARCADE);

        fondo = juego.add.sprite(0, 0, 'fondo');
        fondo.width = juego.width;   
        fondo.height = juego.height; 

        // Configuración de límites invisibles del escenario
        obstaculos = juego.add.group();
        obstaculos.enableBody = true;
        
        function crearPared(x, y, ancho, alto) {
            var bmd = juego.add.bitmapData(ancho, alto);
            bmd.ctx.fillStyle = 'rgba(0, 0, 0, 0)'; 
            bmd.ctx.fillRect(0, 0, ancho, alto);
            var pared = obstaculos.create(x, y, bmd);
            pared.body.immovable = true;
        }
        
        crearPared(0, 0, 800, 110); 
        crearPared(230, 200, 300, 400); 
        crearPared(0, 100, 90, 650); 
        crearPared(700, 100, 150, 650); 

        // Inicialización del jugador y sus animaciones
        gato = juego.add.sprite(100, 500, 'cat_wait'); 
        juego.physics.arcade.enable(gato);
        gato.body.collideWorldBounds = true; 
        gato.scale.setTo(0.4, 0.4); 

        gato.animations.add('quieto', [0, 1, 2, 3, 4, 5, 6, 7], 4, true);
        gato.animations.play('quieto'); 

        teclas = juego.input.keyboard.createCursorKeys();

        // Reproducción de audio en bucle
        musicaFondo = juego.add.audio('musica_bosque');
        musicaFondo.loop = true; 
        musicaFondo.volume = 0.5; 
        musicaFondo.play();
    },

    update: function() {
        juego.physics.arcade.collide(gato, obstaculos);

        gato.body.velocity.x = 0;
        gato.body.velocity.y = 0;

        // Control de movimiento multidireccional
        if (teclas.right.isDown) {
            gato.body.velocity.x = 150;
            if (direccionActual !== 'right') {
                gato.loadTexture('cat_right'); 
                gato.animations.add('caminar', [0, 1, 2, 3], 10, true); 
                gato.animations.play('caminar');
                direccionActual = 'right';
            }
        } 
        else if (teclas.left.isDown) {
            gato.body.velocity.x = -150;
            if (direccionActual !== 'left') {
                gato.loadTexture('cat_left');
                gato.animations.add('caminar', [0, 1, 2, 3], 10, true);
                gato.animations.play('caminar');
                direccionActual = 'left';
            }
        } 
        else if (teclas.up.isDown) {
            gato.body.velocity.y = -150;
            if (direccionActual !== 'up') {
                gato.loadTexture('cat_up');
                gato.animations.add('caminar', [0, 1, 2, 3], 10, true);
                gato.animations.play('caminar');
                direccionActual = 'up';
            }
        } 
        else if (teclas.down.isDown) {
            gato.body.velocity.y = 150;
            if (direccionActual !== 'down') {
                gato.loadTexture('cat_down');
                gato.animations.add('caminar', [0, 1, 2, 3], 10, true);
                gato.animations.play('caminar');
                direccionActual = 'down';
            }
        } 
        else {
            if (direccionActual !== 'wait') {
                gato.loadTexture('cat_wait');
                gato.animations.play('quieto');
                direccionActual = 'wait';
            }
        }
    }
};

juego.state.add('principal', estadoPrincipal);
juego.state.start('principal');