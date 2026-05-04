import * as Phaser from 'phaser';

export class Game extends Phaser.Scene
{
    private player!: Phaser.Physics.Arcade.Sprite;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private packages!: Phaser.Physics.Arcade.Group;
    private obstacles!: Phaser.Physics.Arcade.Group;
    private houses!: Phaser.Physics.Arcade.Group;

    private dashLine1!: Phaser.GameObjects.TileSprite;
    private dashLine2!: Phaser.GameObjects.TileSprite;
    private roadSpeed: number = 5;

    private stamina: number = 3;
    private distance: number = 1000;
    private score: number = 0;

    private uiText!: Phaser.GameObjects.Text;
    private isGameOver: boolean = false;

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        this.isGameOver = false;
        this.stamina = 3;
        this.distance = 1000;
        this.score = 0;

        // 1. O Palco (Rua e Calçadas)
        // Calçada Esquerda
        this.add.rectangle(100, 300, 200, 600, 0xaaaaaa);
        // Calçada Direita
        this.add.rectangle(700, 300, 200, 600, 0xaaaaaa);
        // Rua (Fundo)
        this.add.rectangle(400, 300, 400, 600, 0x444444);

        // Linhas tracejadas da rua (para dar sensação de movimento usando TileSprite)
        // Como não carregamos textura de linha ainda, vamos criar um grafico e gerar textura
        const graphics = this.add.graphics();
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(0, 0, 10, 40);
        graphics.generateTexture('dash', 10, 40);
        graphics.destroy();

        this.dashLine1 = this.add.tileSprite(330, 300, 10, 600, 'dash');
        this.dashLine2 = this.add.tileSprite(470, 300, 10, 600, 'dash');

        // 2. Grupos de Física
        this.packages = this.physics.add.group();
        this.obstacles = this.physics.add.group();
        this.houses = this.physics.add.group();

        // 3. O Jogador (Moto)
        // Criar textura pro jogador (Triângulo Verde)
        const pGraphics = this.add.graphics();
        pGraphics.fillStyle(0x00ff00, 1);
        pGraphics.fillTriangle(20, 0, 0, 40, 40, 40); // Base em baixo, ponta em cima
        pGraphics.generateTexture('playerTexture', 40, 40);
        pGraphics.destroy();

        this.player = this.physics.add.sprite(400, 500, 'playerTexture');
        this.player.setCollideWorldBounds(false);

        // Controles AWSD / Setas
        this.cursors = this.input.keyboard!.createCursorKeys();
        // Input de atirar pacote (ESPAÇO)
        this.input.keyboard!.on('keydown-SPACE', this.throwPackage, this);

        // 4. UI e HUD
        this.uiText = this.add.text(20, 20, '', { fontSize: '20px', color: '#ffffff', backgroundColor: '#000000' });
        this.updateUI();

        // 5. Spawners Temporizados
        this.time.addEvent({ delay: 1500, callback: this.spawnObstacle, callbackScope: this, loop: true });
        this.time.addEvent({ delay: 2500, callback: this.spawnHouse, callbackScope: this, loop: true });
        this.time.addEvent({ delay: 100, callback: this.updateDistance, callbackScope: this, loop: true });

        // 6. Colisões
        this.physics.add.overlap(this.player, this.obstacles, this.hitObstacle, undefined, this);
        this.physics.add.overlap(this.packages, this.houses, this.deliverPackage, undefined, this);
    }

    update ()
    {
        if (this.isGameOver) return;

        // Efeito de autoscroll (rua se movendo para baixo)
        this.dashLine1.tilePositionY -= this.roadSpeed;
        this.dashLine2.tilePositionY -= this.roadSpeed;

        // Movimentação do Jogador
        this.player.setVelocity(0);

        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-250);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(250);
        }

        if (this.cursors.up.isDown) {
            this.player.setVelocityY(-250);
        } else if (this.cursors.down.isDown) {
            this.player.setVelocityY(250);
        }

        // Limites manuais (não pode sair da rua)
        if (this.player.x < 220) this.player.x = 220;
        if (this.player.x > 580) this.player.x = 580;
        if (this.player.y < 50) this.player.y = 50;
        if (this.player.y > 550) this.player.y = 550;
    }

    private throwPackage()
    {
        if (this.isGameOver) return;

        // Cria a textura do pacote (quadrado amarelo)
        if (!this.textures.exists('pkgTex')) {
            const g = this.add.graphics();
            g.fillStyle(0xffff00, 1);
            g.fillRect(0, 0, 15, 15);
            g.generateTexture('pkgTex', 15, 15);
            g.destroy();
        }

        // Determina a direção (por padrão vamos fazer ele atirar pro lado que ele está encostado, 
        // ou alternar botoes. Para o protótipo, vamos atirar para a direita)
        const pkg = this.packages.create(this.player.x, this.player.y, 'pkgTex') as Phaser.Physics.Arcade.Sprite;
        
        // Se o jogador estiver mais à direita da pista, atira pra direita, se tiver na esquerda, atira esquerda
        if (this.player.x > 400) {
            pkg.setVelocity(400, -100); 
        } else {
            pkg.setVelocity(-400, -100); 
        }
    }

    private spawnObstacle()
    {
        if (this.isGameOver) return;

        // Quadrado Vermelho
        if (!this.textures.exists('obsTex')) {
            const g = this.add.graphics();
            g.fillStyle(0xff0000, 1);
            g.fillRect(0,0, 40,40);
            g.generateTexture('obsTex', 40, 40);
            g.destroy();
        }

        const x = Phaser.Math.Between(220, 580);
        const obs = this.obstacles.create(x, -50, 'obsTex') as Phaser.Physics.Arcade.Sprite;
        obs.setVelocityY(300); // cai na tela
    }

    private spawnHouse()
    {
        if (this.isGameOver) return;

        // Quadrado Azul (Casa/Cliente)
        if (!this.textures.exists('houseTex')) {
            const g = this.add.graphics();
            g.fillStyle(0x0000ff, 1);
            g.fillRect(0,0, 60,60);
            g.generateTexture('houseTex', 60, 60);
            g.destroy();
        }

        // Escolhe nascer na calçada esquerda ou direita
        const side = Phaser.Math.Between(0, 1);
        const x = side === 0 ? 100 : 700;
        
        const house = this.houses.create(x, -60, 'houseTex') as Phaser.Physics.Arcade.Sprite;
        house.setVelocityY(250); // Anda na calçada com a velocidade do cenário
    }

    private hitObstacle(player: any, obstacle: any)
    {
        obstacle.destroy();
        this.stamina--;
        this.cameras.main.shake(200, 0.01);
        this.updateUI();

        if (this.stamina <= 0) {
            this.gameOver('O BEBE CAIU! GAME OVER');
        }
    }

    private deliverPackage(pkg: any, house: any)
    {
        pkg.destroy();
        house.destroy();
        
        this.score += 10;
        this.updateUI();
    }

    private updateDistance()
    {
        if (this.isGameOver) return;

        this.distance -= 1;
        this.updateUI();

        if (this.distance <= 0) {
            this.gameOver('CHEGOU NO DESTINO! VITORIA');
        }
    }

    private updateUI()
    {
        this.uiText.setText(`Stamina Bebe: ${this.stamina}/3\nDinheiro/Pontos: ${this.score}\nDistancia: ${this.distance}m`);
    }

    private gameOver(reason: string)
    {
        this.isGameOver = true;
        this.player.setTint(0xff0000);
        this.player.setVelocity(0);
        
        this.add.text(400, 300, reason, { fontSize: '40px', color: '#ffffff', backgroundColor: '#000000' })
            .setOrigin(0.5);

        // Click to restart
        this.time.delayedCall(2000, () => {
            this.add.text(400, 350, '(Clique para reiniciar)', { fontSize: '20px', color: '#ffff00' }).setOrigin(0.5);
            this.input.once('pointerdown', () => {
                this.scene.restart();
            });
        });
    }
}
