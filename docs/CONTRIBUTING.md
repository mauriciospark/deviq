# Contribuindo com o DevIQ (Linhagem SPARK)

## Histórico de Versões

### [1.0.0] - 07/07/2026
**Lançamento Inicial**

- [Added] Dashboard interativo com visualização de categorias
- [Added] Sistema de quiz com seleção múltipla
- [Added] Carregamento dinâmico de perguntas via JSON
- [Added] Sistema de pontuação e feedback de resultados
- [Added] Design responsivo para dispositivos móveis
- [Added] Navegação intuitiva com botão de retorno
- [Added] Identidade visual com logo personalizada
- [Added] Documentação completa do projeto

## Guia de Contribuição

### Princípios

Contribuições são bem-vindas e encorajadas! Para manter a qualidade e consistência do projeto, solicitamos que siga estas diretrizes:

- **Transparência** — Descreva claramente o propósito da sua contribuição
- **Qualidade** — Mantenha o padrão de código existente
- **Simplicidade** — Prefira soluções diretas e eficientes
- **Privacidade** — Não adicione tracking ou coleta de dados

### Como Contribuir

#### 1. Reportando Bugs

Ao reportar um bug, inclua:
- Descrição detalhada do problema
- Passos para reproduzir
- Comportamento esperado vs. comportamento atual
- Ambiente (navegador, versão, sistema operacional)
- Capturas de tela se aplicável

#### 2. Sugerindo Funcionalidades

Para sugestões de novas funcionalidades:
- Descreva o problema que a funcionalidade resolve
- Explique como ela adiciona valor ao projeto
- Considere a arquitetura Local-First e privacidade
- Se possível, forneça exemplos de uso

#### 3. Enviando Pull Requests

**Processo:**

1. **Fork** o repositório
2. Crie uma **branch** para sua contribuição (veja regras de nomenclatura abaixo)
3. Faça suas **alterações** seguindo os padrões de código
4. **Teste** thoroughly suas mudanças
5. **Commit** com mensagens claras (veja padrão abaixo)
6. **Push** para seu fork
7. Abra um **Pull Request** com descrição detalhada

### Regras de Organização

#### Nomenclatura de Branches

Use o seguinte padrão para nomes de branches:

```
[tipo]/[descrição-curta]
```

**Tipos permitidos:**
- `feature/` — Nova funcionalidade
- `bugfix/` — Correção de bug
- `hotfix/` — Correção urgente em produção
- `refactor/` — Refatoração sem mudança de comportamento
- `docs/` — Atualização de documentação
- `style/` — Ajustes de formatação e estilo
- `test/` — Adição ou correção de testes

**Exemplos:**
- `feature/sistema-persistencia-local`
- `bugfix/corrigir-calculo-pontuacao`
- `docs/atualizar-readme`
- `refactor/otimizar-carregamento-json`

#### Mensagens de Commit

Siga o padrão Conventional Commits:

```
[tipo]: [descrição]
```

**Tipos:**
- `feat:` — Nova funcionalidade
- `fix:` — Correção de bug
- `docs:` — Documentação
- `style:` — Formatação (sem mudança lógica)
- `refactor:` — Refatoração
- `test:` — Testes
- `chore:` — Tarefas de manutenção

**Exemplos:**
```
feat: adicionar sistema de persistência local
fix: corrigir cálculo de pontuação em quizzes
docs: atualizar guia de instalação
refactor: otimizar função de renderização
```

### Padrões de Código

#### JavaScript

- Use **camelCase** para variáveis e funções
- Use **PascalCase** para classes e construtores
- Use **const** por padrão, **let** apenas quando necessário
- Adicione comentários em português para lógica complexa
- Mantenha funções pequenas e com responsabilidade única
- Use arrow functions para callbacks

**Exemplo:**
```javascript
// Bom
const calculateScore = (answers, correctAnswers) => {
  return answers.filter((answer, index) => 
    answer === correctAnswers[index]
  ).length;
};

// Evitar
function CalculateScore(a, b) {
  var result = 0;
  for (var i = 0; i < a.length; i++) {
    if (a[i] == b[i]) result++;
  }
  return result;
}
```

#### CSS

- Use **kebab-case** para classes e IDs
- Use **variáveis CSS** para valores repetidos
- Agrupe estilos relacionados
- Use unidades relativas (rem, em, %) quando possível
- Mantenha ordem lógica: layout → box model → tipografia → visual

**Exemplo:**
```css
/* Bom */
.quiz-container {
  display: flex;
  flex-direction: column;
  padding: 2rem;
  background: var(--card-bg);
  border-radius: 12px;
  font-size: 1rem;
  color: var(--text-main);
}

/* Evitar */
.quizContainer {
  padding: 32px;
  background-color: #1e293b;
  border-radius: 12px;
}
```

#### HTML

- Use **semântica HTML5** apropriada
- Mantenha **indentação consistente** (2 espaços)
- Use **atributos alt** em imagens
- Valide HTML com W3C Validator
- Mantenha estrutura limpa e legível

### Validações Obrigatórias

Antes de submeter sua contribuição, certifique-se de:

- [ ] Código segue os padrões de estilo definidos
- [ ] Funcionalidade foi testada em múltiplos navegadores (Chrome, Firefox, Edge, Safari)
- [ ] Design responsivo foi verificado em diferentes tamanhos de tela
- [ ] Não há console errors ou warnings
- [ ] Comentários são claros e em português
- [ ] Documentação foi atualizada se necessário
- [ ] Arquivo JSON mantém estrutura válida
- [ ] Privacidade dos dados foi preservada (sem tracking externo)

### Processo de Revisão

Todas as contribuições passam por revisão antes de serem merged. O processo inclui:

1. **Revisão Técnica** — Verificação de qualidade de código e arquitetura
2. **Revisão de Design** — Consistência visual e experiência do usuário
3. **Testes** — Validação em diferentes ambientes
4. **Aprovação** — Merge após aprovação do maintainer

### Código de Conduta

- Seja respeitoso e construtivo em todas as interações
- Aceite feedback de forma profissional
- Foque no que é melhor para o projeto e comunidade
- Mostre empatia com outros contribuidores

### Licença

Ao contribuir, você concorda que suas alterações serão licenciadas sob a **MIT License**, mantendo consistência com o projeto original.

---

**Versão:** v1.0.0  
**Proprietário:** Mauricio Spark  
**Linhagem:** SPARK  
**Copyright:** © 2026 / Mauricio Spark. Todos os direitos reservados.
