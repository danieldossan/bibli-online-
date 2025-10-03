// Dados dos livros com a nova propriedade 'category'
const libraryBooks = [
    { title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", category: "Infantil e Fantasia", capa: "https://m.media-amazon.com/images/I/81eA0_UF1L._AC_UF1000,1000_QL80_.jpg" },
    { title: "Dom Casmurro", author: "Machado de Assis", category: "Literatura Clássica", capa: "https://m.media-amazon.com/images/I/71ZzvEfgYDL._AC_UF1000,1000_QL80_.jpg" },
    { title: "A Revolução dos Bichos", author: "George Orwell", category: "Ficção Distópica", capa: "https://m.media-amazon.com/images/I/81zLwAwxw-L._AC_UF1000,1000_QL80_.jpg" },
    { title: "1984", author: "George Orwell", category: "Ficção Distópica", capa: "https://m.media-amazon.com/images/I/71kxa1-0mfL._AC_UF1000,1000_QL80_.jpg" },
    { title: "Capitães da Areia", author: "Jorge Amado", category: "Literatura Brasileira", capa: "https://m.media-amazon.com/images/I/81zZzZzZzZL._AC_UF1000,1000_QL80_.jpg" },
    { title: "Harry Potter", author: "J.K. Rowling", category: "Infantil e Fantasia", capa: "https://m.media-amazon.com/images/I/81YOuOGFCJL._AC_UF1000,1000_QL80_.jpg" },
    // Você deve adicionar seus outros livros aqui, incluindo a 'category'
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtém todas as categorias únicas
    const categories = [...new Set(libraryBooks.map(book => book.category))];
    const categoryListElement = document.getElementById('categoryList');
    const booksByCategoryElement = document.getElementById('booksByCategory');
    
    // 2. Renderiza os botões de categoria
    categories.forEach(category => {
        const button = document.createElement('button');
        button.textContent = category;
        button.className = 'category-button';
        button.onclick = () => filterBooks(category); // Adiciona o evento de clique
        categoryListElement.appendChild(button);
    });

    // Função para renderizar um único card de livro
    function renderBookCard(book) {
        return `
            <a href="detalhes-livro.html?titulo=${encodeURIComponent(book.title)}&autor=${encodeURIComponent(book.author)}&capa=${encodeURIComponent(book.capa)}">
                <div class="book-category-item">
                    <img src="${book.capa}" alt="Capa do Livro ${book.title}">
                    <div class="details">
                        <h4>${book.title}</h4>
                        <p>${book.author}</p>
                    </div>
                </div>
            </a>
        `;
    }

    // 3. Função principal para filtrar e exibir os livros
    function filterBooks(selectedCategory) {
        const filteredBooks = libraryBooks.filter(book => book.category === selectedCategory);

        booksByCategoryElement.innerHTML = `<h3>${selectedCategory} (${filteredBooks.length} Livros)</h3>`;
        
        if (filteredBooks.length === 0) {
            booksByCategoryElement.innerHTML += '<p>Nenhum livro encontrado nesta categoria.</p>';
            return;
        }

        const listContainer = document.createElement('div');
        listContainer.className = 'book-list-filtered'; // Usa uma classe para estilização (CSS)
        
        filteredBooks.forEach(book => {
            listContainer.innerHTML += renderBookCard(book);
        });

        booksByCategoryElement.appendChild(listContainer);
    }

    // Exibe todos os livros por padrão ou a primeira categoria ao carregar a página (opcional)
    // filterBooks(categories[0]); 
});