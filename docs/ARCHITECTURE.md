# Arquitetura Técnica — DevIQ (Linhagem SPARK)

## Design Arquitetural

O DevIQ adota uma arquitetura **Local-First** com padrão **Client-Side Rendering (CSR)**, onde toda a lógica de processamento e renderização ocorre no navegador do usuário. Esta escolha elimina a dependência de servidores backend, reduz latência, e garante privacidade total dos dados.

### Padrões Arquiteturais

- **Local-First Architecture** — Dados e processamento residem no dispositivo do usuário
- **Single Page Application (SPA) Simplificada** — Navegação entre páginas HTML sem reload completo
- **Data-Driven UI** — Interface gerada dinamicamente a partir de dados JSON
- **Separation of Concerns** — Separação clara entre estrutura (HTML), apresentação (CSS) e lógica (JavaScript)

## Justificativa das Escolhas Técnicas

### 1. Arquitetura Local-First

**Decisão:** Eliminar backend e processar tudo no cliente.

**Justificativa:**
- **Privacidade:** Nenhum dado pessoal é enviado para servidores externos
- **Performance:** Respostas instantâneas sem latência de rede
- **Simplicidade:** Redução drástica de complexidade de infraestrutura
- **Custo:** Zero custos de hospedagem e manutenção de servidores
- **Disponibilidade:** Funciona offline após carregamento inicial

### 2. Armazenamento JSON

**Decisão:** Utilizar arquivos JSON para persistência de dados de quiz.

**Justificativa:**
- **Legibilidade:** Formato humano-legível para fácil edição e manutenção
- **Portabilidade:** Pode ser versionado em Git com controle de alterações claro
- **Flexibilidade:** Estrutura hierárquica natural para categorias e perguntas
- **Compatibilidade:** Suporte nativo em JavaScript via Fetch API

### 3. Vanilla JavaScript

**Decisão:** Não utilizar frameworks como React, Vue ou Angular.

**Justificativa:**
- **Performance:** Sem overhead de bundle size ou virtual DOM
- **Simplicidade:** Código direto e fácil de entender para manutenção
- **Curva de Aprendizado:** Acessível para desenvolvedores de todos os níveis
- **Independência:** Sem dependências externas que possam quebrar no futuro

### 4. CSS com Variáveis

**Decisão:** Utilizar CSS custom properties (variáveis) para theming.

**Justificativa:**
- **Manutenibilidade:** Alterações centralizadas de cores e espaçamentos
- **Consistência:** Garantia de design system coerente
- **Extensibilidade:** Facilidade para adicionar temas dark/light no futuro
- **Performance:** Processamento nativo pelo navegador

## Fluxo de Dados

### 1. Inicialização da Aplicação

```
Usuário acessa index.html
    ↓
Browser carrega HTML, CSS e JavaScript
    ↓
dashboard.js é executado
    ↓
loadCategories() é chamada
    ↓
Fetch API solicita json/quiz.json
    ↓
Dados JSON são parseados
    ↓
renderCategories() gera HTML dinâmico
    ↓
DOM é atualizado com cards de categorias
```

### 2. Navegação para Quiz

```
Usuário clica em categoria
    ↓
Evento onclick captura ID da categoria
    ↓
Redirecionamento para quiz.html com parâmetro
    ↓
script.js carrega perguntas da categoria selecionada
    ↓
renderQuestion() exibe primeira pergunta
```

### 3. Processamento de Resposta

```
Usuário seleciona opção
    ↓
Evento de change captura seleção
    ↓
Estado interno armazena resposta
    ↓
Usuário clica em "Submit"
    ↓
calculateScore() compara respostas com gabarito
    ↓
showResults() exibe pontuação final
```

## Estrutura de Arquivos e Responsabilidades

### Frontend Layer

**index.html** — Página principal (Dashboard)
- Container principal da aplicação
- Header com logo e título
- Grid de categorias (renderizado dinamicamente)

**quiz.html** — Página de Quiz
- Container de perguntas
- Interface de seleção de respostas
- Botões de navegação e submissão

### Presentation Layer

**css/style.css** — Estilização Global
- Variáveis CSS para design system
- Layouts responsivos (Grid/Flexbox)
- Media queries para dispositivos móveis
- Animações e transições

### Logic Layer

**javascript/dashboard.js** — Lógica do Dashboard
- `loadCategories()` — Carrega dados do JSON
- `renderCategories()` — Gera cards de categorias
- Event listeners para navegação

**javascript/script.js** — Lógica do Quiz
- `loadQuiz()` — Carrega perguntas específicas
- `renderQuestion()` — Exibe pergunta atual
- `selectAnswer()` — Captura seleção do usuário
- `calculateScore()` — Computa pontuação
- `showResults()` — Exibe resultados

### Data Layer

**json/quiz.json** — Fonte de Dados
- Estrutura hierárquica de categorias
- Array de perguntas com opções e respostas corretas
- Metadados de dificuldade e tags

## Considerações de Privacidade

### Dados Coletados
- **Nenhum** — A aplicação não coleta, armazena ou transmite dados pessoais

### Dados Processados Localmente
- Respostas do usuário (em memória, não persistidas)
- Progresso atual da sessão (volátil)
- Preferências de tema (futuro: localStorage)

### Medidas de Segurança
- Execução em sandbox do navegador
- Sem requisições a domínios externos
- Sem cookies ou tracking
- Código open-source para auditoria

## Escalabilidade e Manutenibilidade

### Padrões de Código
- Nomenclatura consistente (camelCase para JS, kebab-case para CSS)
- Comentários em português para clareza
- Funções com responsabilidade única
- Separation of concerns entre camadas

### Facilidade de Extensão
- Novas categorias: adicionar entrada no JSON
- Novas perguntas: adicionar ao array da categoria
- Novos estilos: modificar variáveis CSS
- Nova funcionalidade: adicionar função JavaScript isolada

---

**Versão:** v1.0.0  
**Proprietário:** Mauricio Spark  
**Linhagem:** SPARK  
**Copyright:** © 2026 / Mauricio Spark. Todos os direitos reservados.
