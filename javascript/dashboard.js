/*
  ============================================================================
  PROPRIETÁRIO: Mauricio Spark
  MARCA: SparkMauricio
  PROJETO: DevIQ
  VERSÃO: v1.0.0
  LINHAGEM: SPARK
  ============================================================================
  Documento de Planejamento de Escopo
  COPYRIGHT: © 2026 / Mauricio Spark. Todos os direitos reservados.
  ============================================================================
*/
// Carregar categorias do quiz.json e renderizar no dashboard
async function loadCategories() {
    try {
        const response = await fetch('json/quiz.json')
        const data = await response.json()

        const categoriesGrid = document.getElementById('categories-grid')
        categoriesGrid.innerHTML = ''

        // Iterar sobre as categorias e criar cards
        Object.keys(data.categorias).forEach(categoryId => {
            const category = data.categorias[categoryId]
            const card = document.createElement('div')
            card.className = 'category-card'
            const questionCount = category.perguntas.length
            const questionText = questionCount === 1 ? 'pergunta' : 'perguntas'
            card.innerHTML = `
                <h3>${category.nome}</h3>
                <p>${questionCount} ${questionText}</p>
                <button class="btn-start" onclick="startQuiz('${categoryId}')">Iniciar Quiz</button>
            `
            categoriesGrid.appendChild(card)
        })
    } catch (error) {
        console.error('Erro ao carregar categorias:', error)
        document.getElementById('categories-grid').innerHTML = `
            <p>Erro ao carregar as categorias. Tente novamente mais tarde.</p>
        `
    }
}

function startQuiz(categoryId) {
    window.location.href = `quiz.html?category=${categoryId}`
}

// Carregar categorias quando a página for carregada
loadCategories()
