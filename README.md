# DevIQ — (Linhagem SPARK)

## Descrição

DevIQ é uma plataforma interativa de quiz e trilhas de conhecimento projetada para desenvolvedores e entusiastas de tecnologia que desejam aprimorar suas habilidades de forma estruturada e gamificada. O sistema oferece categorias organizadas de perguntas técnicas, permitindo que os usuários testem seus conhecimentos em diferentes áreas do desenvolvimento de software, recebam feedback imediato e acompanhem seu progresso ao longo do tempo.

## Stack

### Frontend
- **HTML5** — Estrutura semântica das páginas
- **CSS3** — Estilização com variáveis CSS e design responsivo
- **JavaScript (ES6+)** — Lógica de interação e manipulação do DOM
- **Google Fonts (Inter)** — Tipografia moderna e legível

### Backend
- **Local-First** — Arquitetura sem dependência de servidor backend
- **JSON** — Armazenamento de dados em formato estruturado

### Bibliotecas e Ferramentas
- **Vanilla JavaScript** — Sem frameworks externos para máxima performance
- **Fetch API** — Carregamento assíncrono de dados
- **CSS Grid & Flexbox** — Layout moderno e responsivo

## Funcionalidades

- **Dashboard Interativo** — Interface principal com visualização de todas as categorias de quiz disponíveis
- **Trilhas de Conhecimento** — Categorias organizadas por temas (Frontend, Backend, DevOps, etc.)
- **Sistema de Quiz** — Interface de perguntas e respostas com seleção múltipla
- **Feedback Imediato** — Resultados instantâneos após cada quiz com pontuação
- **Design Responsivo** — Experiência otimizada para desktop, tablet e dispositivos móveis
- **Navegação Intuitiva** — Botão de retorno ao menu principal e fluxo linear de uso
- **Identidade Visual** — Logo personalizada e paleta de cores consistente

## Como Rodar

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Servidor local opcional (para desenvolvimento)

### Passo a Passo

1. **Clonar o repositório**
   ```bash
   git clone [URL do repositório]
   cd deviq
   ```

2. **Abrir o projeto**
   - Opção 1: Abra o arquivo `index.html` diretamente no navegador
   - Opção 2: Use um servidor local (recomendado para desenvolvimento):
     ```bash
     # Com Python 3
     python -m http.server 8000
     
     # Com Node.js (http-server)
     npx http-server
     ```

3. **Acessar a aplicação**
   - Se usando servidor local: `http://localhost:8000`
   - Se abrindo diretamente: clique duas vezes em `index.html`

4. **Estrutura de arquivos**
   ```
   deviq/
   ├── index.html          # Página principal (dashboard)
   ├── quiz.html           # Página do quiz
   ├── css/
   │   └── style.css       # Estilos globais
   ├── javascript/
   │   ├── dashboard.js    # Lógica do dashboard
   │   └── script.js       # Lógica do quiz
   ├── json/
   │   └── quiz.json       # Dados das perguntas
   ├── favicon/            # Assets visuais
   └── docs/               # Documentação do projeto
   ```

### Personalização

Para adicionar novas perguntas ou categorias, edite o arquivo `json/quiz.json` seguindo a estrutura existente.

---

**Versão:** v1.0.0  
**Proprietário:** Mauricio Spark  
**Linhagem:** SPARK  
**Copyright:** © 2026 / Mauricio Spark. Todos os direitos reservados.
