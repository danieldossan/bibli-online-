function toggleMenu() {
  const menu = document.getElementById('side-menu');
  const profileMenu = document.getElementById('profile-menu');
  menu.classList.toggle('show');
  profileMenu.classList.remove('show-profile'); // Fecha o menu de perfil se o menu principal for aberto
}

function toggleProfileMenu() {
  const menu = document.getElementById('side-menu');
  const profileMenu = document.getElementById('profile-menu');
  profileMenu.classList.toggle('show-profile');
  menu.classList.remove('show'); // Fecha o menu principal se o menu de perfil for aberto
}

function searchBooks() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const books = document.querySelectorAll('.book');

  books.forEach(book => {
    const title = book.getAttribute('data-title').toLowerCase();
    const author = book.getAttribute('data-author').toLowerCase();

    book.style.display = (title.includes(input) || author.includes(input)) ? 'block' : 'none';
  });
}
// Função para o login
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio do formulário padrão

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Verifica o usuário e senha (exemplo simples)
        if (username === 'daniel' && password === '2007') {
            // Se as credenciais estiverem corretas, redireciona para a página inicial
            window.location.href = 'index.html';
        } else {
            alert('Usuário ou senha incorretos!');
        }
    });
}
// ... (resto do seu código, como toggleMenu, searchBooks, etc.)

// Certifique-se de que o código de login não está fechando a função antes da hora
// *NOTA: O seu arquivo script.js original tinha um "}" extra no final.
// Se você puder corrigir isso, o novo código abaixo funcionará perfeitamente.

function fazerLogout() {
    // ⚠️ Importante: Em uma aplicação real, aqui você removeria o token/sessão
    // do usuário (ex: localStorage.removeItem('token')).

    // Redireciona o usuário para a página de login
    // **Mude 'login.html' para o nome correto do seu arquivo de login, se for diferente.**
    window.location.href = 'login.html'; 
}

// O seu bloco de login do script.js original deve ter essa estrutura:
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio do formulário padrão

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Verifica o usuário e senha (exemplo simples)
        if (username === 'daniel' && password === '2007') {
            // Se as credenciais estiverem corretas, redireciona para a página inicial
            window.location.href = 'index.html';
        } else {
            alert('Usuário ou senha incorretos!');
        }
    });
}
// NÃO DEVE HAVER UM "}" EXTRA AQUI NO FIM DO ARQUIVO.
// ===================================
// Lógica para a Página de Perfil
// ===================================

// Função para alternar entre o modo de visualização e edição
function toggleEditMode(isEditing) {
    const view = document.getElementById('profileView');
    const edit = document.getElementById('profileEdit');
    
    if (isEditing) {
        // Mudar para o modo de edição
        view.classList.add('hidden');
        edit.classList.remove('hidden');
        
        // **IMPORTANTE:** Pré-preencher o formulário com os dados atuais
        document.getElementById('editName').value = document.getElementById('userName').textContent;
        document.getElementById('editEmail').value = document.getElementById('userEmail').textContent;
        // ... Pré-preencher outros campos se você os tiver
        
    } else {
        // Mudar para o modo de visualização
        edit.classList.add('hidden');
        view.classList.remove('hidden');
    }
}

// Lógica de SALVAR o formulário (no mundo real, isso enviaria os dados para um servidor)
const editForm = document.getElementById('editForm');
if (editForm) {
    editForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o recarregamento da página

        // 1. Pegar os novos valores do formulário
        const newName = document.getElementById('editName').value;
        const newEmail = document.getElementById('editEmail').value;
        // const newBooksRead = document.getElementById('editBooksRead').value;

        // 2. Atualizar os elementos de exibição na tela
        document.getElementById('userName').textContent = newName;
        document.getElementById('userEmail').textContent = newEmail;
        document.getElementById('displayEmail').textContent = newEmail;
        // document.getElementById('booksRead').textContent = newBooksRead; 

        // 3. Ocultar o formulário e voltar ao modo de visualização
        toggleEditMode(false);
        
        // 4. (Opcional) Mostrar uma mensagem de sucesso
        alert('Perfil atualizado com sucesso!');
    });
}
// ===================================
// Lógica do Modo Escuro (Dark Mode)
// ===================================

const darkModeToggle = document.getElementById('darkModeToggle');

// 1. Função para aplicar ou remover o Dark Mode
function toggleDarkMode() {
    const isDark = darkModeToggle.checked;
    
    // Aplica a classe 'dark-mode' ao corpo da página
    document.body.classList.toggle('dark-mode', isDark);
    
    // Salva a preferência no armazenamento local do navegador
    localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
}

// 2. Função para carregar a preferência ao iniciar a página
function loadDarkModePreference() {
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        // Se estiver na página de configurações, marcar o toggle como ativado
        if (darkModeToggle) {
            darkModeToggle.checked = true;
        }
    }
}

// Chamar ao carregar a página (você pode precisar envolver isso em um 'DOMContentLoaded')
loadDarkModePreference();