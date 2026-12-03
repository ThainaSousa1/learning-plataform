

/* ========================================
   01. NAVEGAÇÃO PRINCIPAL
======================================== */

const navLinks = document.querySelectorAll("header nav a");

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {

    link.classList.toggle(
        "active",
        link.getAttribute("href") === currentPage
    );

});


/* ========================================
   02. FILTROS DE EXERCÍCIOS
======================================== */

const filterButtons = document.querySelectorAll(".filter-button");
const exerciseCards = document.querySelectorAll(".exercise-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.textContent.trim().toLowerCase();

        exerciseCards.forEach((card) => {

            const difficulty = card
                .querySelector(".difficulty")
                .textContent.trim().toLowerCase();

            if (filter === "todos" || filter === difficulty) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});



/* ========================================
   03. CONTEÚDOS DE APRENDIZAGEM
======================================== */

const lessons = [

    {
        title: "O que é programar?",
        description: "Programar é escrever instruções que permitem ao computador realizar determinadas tarefas.",
        subtitle: "Seu primeiro código",
        intro: "Observe um exemplo simples utilizando Python.",
        example: "print('Olá, mundo!')",
        explanation: "A função print() permite exibir uma informação na tela."
    },

    {
        title: "O que são algoritmos?",
        description: "Um algoritmo é uma sequência finita e ordenada de instruções utilizadas para resolver um problema.",
        subtitle: "Construindo um algoritmo",
        intro: "Observe um algoritmo que recebe dois números e calcula a soma.",
        example: "a = 10\nb = 5\nsoma = a + b\nprint(soma)",
        explanation: "O algoritmo armazena dois valores, realiza a soma e apresenta o resultado."
    },

    {
        title: "Variáveis e tipos de dados",
        description: "Variáveis permitem armazenar informações que serão utilizadas durante a execução de um programa.",
        subtitle: "Armazenando informações",
        intro: "Observe exemplos de diferentes tipos de dados em Python.",
        example: 'nome = "Maria"\nidade = 18\naltura = 1.65\nestudante = True',
        explanation: "Os valores representam, respectivamente, uma string, um inteiro, um número decimal e um booleano."
    },

    {
        title: "Operadores",
        description: "Operadores permitem realizar operações matemáticas, comparações e operações lógicas.",
        subtitle: "Operações matemáticas",
        intro: "Observe como realizar operações aritméticas em Python.",
        example: "a = 10\nb = 2\n\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)",
        explanation: "Os operadores +, -, * e / representam adição, subtração, multiplicação e divisão."
    },

    {
        title: "Estruturas condicionais",
        description: "As estruturas condicionais permitem que um programa tome decisões com base em determinadas condições.",
        subtitle: "Tomando decisões",
        intro: "Observe como verificar se uma pessoa é maior de idade.",
        example: 'idade = 18\n\nif idade >= 18:\n    print("Maior de idade")\nelse:\n    print("Menor de idade")',
        explanation: "O bloco if é executado quando a condição é verdadeira. Caso contrário, o bloco else é executado."
    },

    {
        title: "Estruturas de repetição",
        description: "As estruturas de repetição permitem executar um conjunto de instruções várias vezes.",
        subtitle: "Utilizando o for",
        intro: "Observe como exibir os números de 1 até 5.",
        example: "for i in range(1, 6):\n    print(i)",
        explanation: "A função range() gera uma sequência de números. O valor final, 6, não é incluído."
    },

    {
        title: "Listas",
        description: "Listas são estruturas que permitem armazenar vários valores em uma única variável.",
        subtitle: "Criando e percorrendo listas",
        intro: "Observe como armazenar e percorrer uma lista de números.",
        example: "numeros = [10, 20, 30, 40]\n\nfor numero in numeros:\n    print(numero)",
        explanation: "O laço for percorre cada elemento da lista e exibe seu valor."
    }

];

const lessonLinks = document.querySelectorAll("[data-lesson]");

const lessonNumber = document.querySelector("#lesson-number");
const lessonTitle = document.querySelector("#lesson-title");
const lessonDescription = document.querySelector("#lesson-description");
const lessonSubtitle = document.querySelector("#lesson-subtitle");
const lessonIntro = document.querySelector("#lesson-intro");
const lessonCode = document.querySelector("#lesson-code");
const lessonExplanation = document.querySelector("#lesson-explanation");
const nextLessonButton = document.querySelector("#next-lesson");

let currentLesson = 0;

function showLesson(index) {

    if (!lessonTitle || !lessonNumber ||
        !lessonDescription || !lessonSubtitle ||
        !lessonIntro || !lessonCode ||
        !lessonExplanation) {
        return;
    }

    if (!Number.isInteger(index) ||
        index < 0 || index >= lessons.length) {
        return;
    }

    currentLesson = index;

    const lesson = lessons[index];

    lessonNumber.textContent =
        "MÓDULO 01 / AULA " +
        String(index + 1).padStart(2, "0");

    lessonTitle.textContent = lesson.title;

    lessonDescription.textContent = lesson.description;

    lessonSubtitle.textContent = lesson.subtitle;

    lessonIntro.textContent = lesson.intro;

    lessonCode.textContent = lesson.example;

    lessonExplanation.textContent = lesson.explanation;

    lessonLinks.forEach((link) => {

        link.classList.toggle(
            "active",
            Number(link.dataset.lesson) === index
        );

    });

    if (nextLessonButton) {

        nextLessonButton.textContent =
            index === lessons.length - 1
                ? "Revisar conteúdos ↺"
                : "Próxima aula →";

    }

}

lessonLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        const index = Number(link.dataset.lesson);

        showLesson(index);

    });

});

if (nextLessonButton) {

    nextLessonButton.addEventListener("click", () => {

        if (currentLesson < lessons.length - 1) {

            showLesson(currentLesson + 1);

        } else {

            showLesson(0);

        }

    });

}

if (lessonTitle) {
    showLesson(0);
}



/* ========================================
   04. DESAFIOS DE PROGRAMAÇÃO
======================================== */

const exercises = [

    {
        title: "Olá, mundo!",
        description: 'Escreva um programa em Python que exiba a mensagem "Olá, mundo!".',
        hint: "Utilize a função print().",
        example: 'print("Olá, mundo!")'
    },

    {
        title: "Calculadora simples",
        description: "Leia dois números e apresente a soma, a subtração, a multiplicação e a divisão.",
        hint: "Utilize input(), float() e operadores aritméticos. Verifique se o divisor é diferente de zero.",
        example: "a = float(input('Primeiro número: '))\nb = float(input('Segundo número: '))\n\nprint(a + b)\nprint(a - b)\nprint(a * b)\n\nif b != 0:\n    print(a / b)"
    },

    {
        title: "Par ou ímpar?",
        description: "Leia um número inteiro e informe se ele é par ou ímpar.",
        hint: "Utilize o operador % e uma estrutura condicional.",
        example: "numero = int(input('Número: '))\n\nif numero % 2 == 0:\n    print('Par')\nelse:\n    print('Ímpar')"
    },

    {
        title: "Tabuada",
        description: "Leia um número e apresente sua tabuada de 1 até 10.",
        hint: "Utilize for e range().",
        example: "numero = int(input('Número: '))\n\nfor i in range(1, 11):\n    print(numero, 'x', i, '=', numero * i)"
    },

    {
        title: "Analisador de números",
        description: "Leia cinco números e apresente a média, o maior e o menor valor.",
        hint: "Utilize listas, sum(), len(), max() e min().",
        example: "numeros = []\n\nfor i in range(5):\n    numero = float(input('Número: '))\n    numeros.append(numero)\n\nprint('Média:', sum(numeros) / len(numeros))\nprint('Maior:', max(numeros))\nprint('Menor:', min(numeros))"
    },

    {
        title: "Sistema de cadastro",
        description: "Crie um programa que permita cadastrar e listar nomes.",
        hint: "Utilize listas, funções e uma estrutura while.",
        example: "nomes = []\n\ndef cadastrar():\n    nomes.append(input('Nome: '))\n\ndef listar():\n    for nome in nomes:\n        print(nome)\n\nwhile True:\n    opcao = input('1-Cadastrar | 2-Listar | 0-Sair: ')\n\n    if opcao == '1':\n        cadastrar()\n    elif opcao == '2':\n        listar()\n    elif opcao == '0':\n        break"
    }

];


/* ========================================
   05. LOCALSTORAGE E PROGRESSO
======================================== */

const storageKey = "project001-completed";

let completedExercises = [];

try {

    const saved = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
    );

    if (Array.isArray(saved)) {

        completedExercises = [...new Set(saved)].filter(
            (index) => Number.isInteger(index) &&
                index >= 0 &&
                index < exercises.length
        );

    }

} catch (error) {

    completedExercises = [];

}

function saveProgress() {

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify(completedExercises)
        );

    } catch (error) {

        console.warn("Não foi possível salvar o progresso.");

    }

}

function updateProgress() {

    const progressBar = document.querySelector("#progress-bar");
    const progressText = document.querySelector("#progress-text");
    const progressCount = document.querySelector("#progress-count");

    const percentage = Math.round(
        completedExercises.length / exercises.length * 100
    );

    if (progressBar) {
        progressBar.style.width = percentage + "%";
    }

    if (progressText) {
        progressText.textContent = percentage + "%";
    }

    if (progressCount) {

        progressCount.textContent =
            completedExercises.length + " de " +
            exercises.length + " exercícios concluídos";

    }

    exerciseCards.forEach((card, index) => {

        const link = card.querySelector(".exercise-link");

        const completed = completedExercises.includes(index);

        card.classList.toggle("completed", completed);

        if (link) {

            link.textContent = completed
                ? "Revisar desafio ✓"
                : "Iniciar desafio →";

        }

    });

}

function completeExercise(index) {

    if (!completedExercises.includes(index)) {

        completedExercises.push(index);

        saveProgress();
        updateProgress();

    }

}

updateProgress();


/* ========================================
   06. JANELA INTERATIVA (MODAL)
======================================== */

const modal = document.createElement("dialog");

modal.className = "site-modal";

modal.innerHTML = `
    <div class="modal-content">

        <button
            class="modal-close"
            aria-label="Fechar janela">
            &times;
        </button>

        <span class="eyebrow" id="modal-category"></span>

        <h2 id="modal-title"></h2>

        <p id="modal-description"></p>

        <p id="modal-hint"></p>

        <textarea
            id="modal-answer"
            placeholder="Escreva sua solução aqui..."
            aria-label="Sua solução"
            spellcheck="false"></textarea>

        <button id="show-solution" class="modal-button">
            Ver solução
        </button>

        <pre id="modal-example" hidden><code></code></pre>

        <button id="complete-exercise" class="modal-button">
            Marcar como concluído
        </button>

    </div>
`;

document.body.appendChild(modal);

const modalCategory = modal.querySelector("#modal-category");
const modalTitle = modal.querySelector("#modal-title");
const modalDescription = modal.querySelector("#modal-description");
const modalHint = modal.querySelector("#modal-hint");
const modalAnswer = modal.querySelector("#modal-answer");
const modalExample = modal.querySelector("#modal-example");
const solutionButton = modal.querySelector("#show-solution");
const completeButton = modal.querySelector("#complete-exercise");

let selectedExercise = null;

modal.querySelector(".modal-close").addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        modal.close();
    }

});

function openExercise(index) {

    const exercise = exercises[index];

    if (!exercise) {
        return;
    }

    selectedExercise = index;

    modalCategory.textContent = "DESAFIO DE PROGRAMAÇÃO";
    modalTitle.textContent = exercise.title;
    modalDescription.textContent = exercise.description;
    modalHint.textContent = "Dica: " + exercise.hint;

    modalExample.querySelector("code").textContent = exercise.example;

    modalExample.hidden = true;
    modalAnswer.hidden = false;
    modalAnswer.value = "";

    solutionButton.hidden = false;
    solutionButton.textContent = "Ver solução";

    completeButton.hidden = false;
    completeButton.disabled = completedExercises.includes(index);

    completeButton.textContent = completeButton.disabled
        ? "Exercício concluído ✓"
        : "Marcar como concluído";

    modal.showModal();

}

exerciseCards.forEach((card, index) => {

    const link = card.querySelector(".exercise-link");

    if (link) {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            openExercise(index);

        });

    }

});

solutionButton.addEventListener("click", () => {

    modalExample.hidden = !modalExample.hidden;

    solutionButton.textContent = modalExample.hidden
        ? "Ver solução"
        : "Ocultar solução";

});

completeButton.addEventListener("click", () => {

    if (selectedExercise !== null) {

        completeExercise(selectedExercise);

        modal.close();

    }

});


/* ========================================
   07. PROJETOS
======================================== */

const projects = [

    {
        title: "Calculadora interativa",
        description: "Desenvolva uma calculadora utilizando HTML, CSS e JavaScript.",
        instructions: "Crie uma interface com números, operadores matemáticos, visor e botão de limpeza. Implemente as operações utilizando JavaScript."
    },

    {
        title: "Gerenciador de tarefas",
        description: "Desenvolva uma aplicação para organizar tarefas diárias.",
        instructions: "Crie um campo de entrada, um botão para adicionar tarefas e uma lista. Permita concluir, excluir e armazenar tarefas com LocalStorage."
    },

    {
        title: "Sistema de cadastro",
        description: "Desenvolva um sistema de cadastro utilizando Python.",
        instructions: "Crie um menu com opções para cadastrar, consultar, listar e excluir registros. Utilize listas, funções, condicionais e estruturas de repetição."
    }

];

const projectLinks = document.querySelectorAll(
    ".project-detail-card .project-link"
);

projectLinks.forEach((link, index) => {

    link.addEventListener("click", (event) => {

        const project = projects[index];

        if (!project) {
            return;
        }

        event.preventDefault();

        selectedExercise = null;

        modalCategory.textContent = "PROJETO PRÁTICO";
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalHint.textContent = project.instructions;

        modalAnswer.hidden = true;
        modalExample.hidden = true;
        solutionButton.hidden = true;
        completeButton.hidden = true;

        modal.showModal();

    });

});


/* ========================================
   08. REINICIAR PROGRESSO
======================================== */

const resetButton = document.querySelector("#reset-progress");

if (resetButton) {

    resetButton.addEventListener("click", () => {

        const confirmReset = confirm(
            "Deseja reiniciar todo o seu progresso?"
        );

        if (confirmReset) {

            completedExercises = [];

            saveProgress();
            updateProgress();

        }

    });

}
