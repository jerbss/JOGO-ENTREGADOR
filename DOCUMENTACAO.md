# Documentação de Design e Planejamento: Jogo "Entregador" (Cuscuz Supernova)

O jogo visa gerar empatia pela rotina exaustiva de entregadores de aplicativo, mesclando uma realidade dura com humor absurdo e estética brasileira. Desenvolvido para a disciplina de Projeto Integrado II (SMD - UFC).

## 1. Objetivo Social & Narrativa
- **Tema Central:** Precarização do trabalho, jornada dupla, falta de direitos trabalhistas e empatia.
- **Narrativa (Found Family):**
  1. **Incidente Incitante:** Entregador recebe uma caixa com uma criança.
  2. **Desenvolvimento:** Equilibrar entregas diárias (sobrevivência e exigências abusivas do app) com o cuidado da criança no caos do trânsito.
  3. **Clímax:** Chegada ao endereço da criança, descobrindo que é uma casa abandonada/terreno baldio, sem ninguém para recebê-la.
  4. **Resolução:** O entregador, apegado após os desafios, decide adotar a criança.

## 2. Decisões Técnicas
- **Engine:** **Phaser JS** - Robusta, 100% gratuita (MIT License), baseada no navegador, permite controle total da lógica via código JavaScript/TypeScript.
- **Estilo:** 2D (Foco em viabilidade para a equipe de arte, combinando bem com o tom exagero cartunesco tipo "Irmão do Jorel").
- **Hospedagem:** itch.io (zip HTML5) e/ou GitHub Pages (ambos gratuitos).
- **Arte:** Placeholders iniciais providenciados via código (formas/cores básicas), a serem substituídos pela equipe de arte - ilustradores - posteriormente.

## 3. Diretrizes de Gameplay e Mecânicas
O jogo adota um estilo **2D com vista de cima (top-down, estilo GTA 1)**, funcionando como um **Autoscroller Contínuo**:
- **Movimentação Constante:** A moto flui pela rua sem pausa, com a câmera centralizada, passando sensação de velocidade e urgência.
- **Entregas Comuns (Arremesso):** A moto nunca para. O jogador precisa mirar e **atirar as encomendas** nas calçadas dos clientes (estilo entregador de jornal em filme americano / *Paperboy*). Se não cumprir a cota do app, é demitido (Game Over).
- **Segurança (Stamina) do Bebê:** Os buracos e obstáculos da rua não dão dano direto na vida do piloto, mas reduzem a **Stamina do Bebê** lá atrás. Se bater demais e a stamina zerar, a criança corre perigo grave (Game Over). É necessário equilibrar o trabalho de atirar os pacotes e desviar ativamente para proteger a criança.
- **Progressão (O Fim de Jogo):** Não será infinito. Existirá um mapa ou **Barra de Quilometragem** indicando a distância até o destino do bebê. Ao zerar essa barra, a rua acaba, a moto desacelera e para, dando início à **Cutscene Final** da história (seja o cliffhanger do protótipo ou o final emocionante de *Found Family* na versão final).

## 4. Próximos Passos (Ação)
- Iniciar o boilerplate do Phaser + Vite no diretório atual de desenvolvimento.
- Começar a iteração da mecânica com blocos simples antes de integrar qualquer arte.
