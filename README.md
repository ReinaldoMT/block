# Jogo 3D - Bloco Móvel 🎮

Um jogo 3D simples feito com Three.js onde você controla um personagem blocky em um mundo com árvores.

## 📁 Estrutura do Projeto

```
block/
├── index.html              # Versão original (arquivo único)
├── index-modular.html      # Versão modular (recomendada)
├── css/
│   └── styles.css          # Estilos da UI
├── js/
│   ├── config.js           # Configurações globais
│   ├── utils.js            # Funções utilitárias
│   ├── scene.js            # Gerenciamento da cena Three.js
│   ├── character.js        # Personagem e animações
│   ├── world.js            # Mundo, árvores e colisões
│   ├── inventory.js        # Sistema de inventário
│   ├── camera.js           # Controle de câmera
│   ├── controls.js         # Input de teclado/mouse
│   └── game.js             # Loop principal
└── README.md
```

## 🎯 Módulos

### config.js
Configurações centralizadas do jogo. Altere valores aqui para ajustar:
- Velocidade de movimento
- Física (gravidade, pulo)
- Câmera (distância, altura, FOV)
- Cores do mundo
- Posições das árvores

### utils.js
Funções utilitárias compartilhadas:
- `addEdges()` - Adiciona bordas a meshes
- `clamp()` - Limita valores
- `normalizeAngle()` - Normaliza ângulos
- `distance2D()` - Calcula distância 2D
- `lerp()` - Interpolação linear

### scene.js
Gerencia a cena Three.js:
- Criação do renderer
- Configuração da câmera
- Iluminação
- Redimensionamento

### character.js
Personagem do jogador:
- Modelo 3D (cabeça, corpo, membros)
- Animação de caminhada
- Física (gravidade, pulo)
- Rotação suave

### world.js
Ambiente do jogo:
- Chão e grade
- Árvores feitas de blocos
- Sistema de colisão
- Blocos coletáveis

### inventory.js
Sistema de inventário:
- Contagem de itens
- Atualização da UI
- Tipos: madeira e folhas

### camera.js
Controle de câmera:
- Modo primeira pessoa
- Modo terceira pessoa
- Zoom e rotação

### controls.js
Input do jogador:
- Teclado (WASD, setas, espaço)
- Mouse (arrastar, clicar, scroll)
- Raycasting para coleta

### game.js
Loop principal:
- Inicialização
- Game loop
- Coordenação entre módulos

## 🎮 Controles

| Tecla | Ação |
|-------|------|
| ←→ ou AD | Mover esquerda/direita |
| ↑↓ ou WS | Mover frente/trás |
| Q/E | Rotacionar personagem |
| Espaço | Pular |
| R | Resetar posição |
| F1 | Alternar 1ª/3ª pessoa |
| Clique Esq. | Coletar bloco |
| Botão Meio | Arrastar personagem |
| Scroll | Zoom |
| Clique Dir. | Rotacionar câmera |

## 🔧 Como Executar

1. Abra `index-modular.html` em um servidor web local
2. Ou use a extensão Live Server do VS Code

**Nota:** Devido ao carregamento de scripts, é necessário um servidor HTTP.

## 🤖 Dicas para Modificação (Humanos e IA)

### Para alterar configurações:
Edite `js/config.js` - todas as constantes estão centralizadas lá.

### Para adicionar novos tipos de blocos:
1. Adicione a cor em `config.js`
2. Modifique `world.js` para criar o novo tipo
3. Atualize `inventory.js` para rastrear o novo item

### Para adicionar novas mecânicas:
1. Crie um novo arquivo em `js/`
2. Adicione o script em `index-modular.html` (ordem importa!)
3. Integre no `game.js`

### Para modificar o personagem:
Edite `character.js` - cada parte do corpo está separada.

### Para modificar controles:
Edite `controls.js` - handlers de input organizados por tipo.

## 📝 Convenções de Código

- **Objetos singleton** para módulos (ex: `Character`, `World`)
- **Métodos públicos** documentados com JSDoc
- **Configurações** centralizadas em `config.js`
- **Nomes descritivos** em português para UI, inglês para código
