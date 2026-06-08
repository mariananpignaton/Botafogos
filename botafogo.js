document.addEventListener('DOMContentLoaded', () => {
    const btnTema = document.getElementById('btn-tema');
    
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
        if(btnTema) btnTema.textContent = '☀️ Modo Claro';
    }

    if (btnTema) {
        btnTema.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            
            btnTema.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
        });
    }

    const listaJogadores = document.querySelector('#lista-jogadores ul');
    
    if (listaJogadores) {
        const itens = listaJogadores.querySelectorAll('li');
        const limiteInicial = 5; 
        itens.forEach((item, index) => {
            if (index >= limiteInicial) {
                item.classList.add('d-none', 'jogador-oculto');
            }
        });

        const btnVerMais = document.createElement('button');
        btnVerMais.className = 'btn mt-3 w-100'; 
        btnVerMais.id = 'btn-ver-jogadores';
        btnVerMais.textContent = 'Ver mais jogadores';
        listaJogadores.parentNode.appendChild(btnVerMais);

        btnVerMais.addEventListener('click', () => {
            const ocultos = listaJogadores.querySelectorAll('.jogador-oculto');
            
            ocultos.forEach(item => {
                item.classList.toggle('d-none');
            });

            if (btnVerMais.textContent === 'Ver mais jogadores') {
                btnVerMais.textContent = 'Ver menos';
            } else {
                btnVerMais.textContent = 'Ver mais jogadores';
            }
        });
    }

    const elementosParaAnimar = document.querySelectorAll('section, .row > div');

    elementosParaAnimar.forEach(el => {
        el.classList.add('scroll-animar');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-visivel');
            }
        });
    }, { threshold: 0.1 }); 
    elementosParaAnimar.forEach(el => observer.observe(el));

    const perguntasQuiz = [
        {
            pergunta: "Quem é conhecido como 'O Anjo das Pernas Tortas'?",
            opcoes: ["Nilton Santos", "Garrincha", "Jairzinho", "Túlio Maravilha"],
            correta: 1
        },
        {
            pergunta: "Qual título continental o Botafogo conquistou em 2024?",
            opcoes: ["Copa Sul-Americana", "Copa Conmebol", "Copa Libertadores", "Recopa"],
            correta: 2
        },
        {
            pergunta: "Quem fez o gol da vitória histórica sobre o PSG na Copa do Mundo de Clubes 2025?",
            opcoes: ["Luiz Henrique", "Tiquinho Soares", "Igor Jesus", "Junior Santos"],
            correta: 2
        }
    ];

    let perguntaAtual = 0;
    let pontuacao = 0;
    const containerQuiz = document.getElementById('quiz-container');

    function carregarQuiz() {
        if (!containerQuiz) return;
        
        const dadosJanela = perguntasQuiz[perguntaAtual];
        
        containerQuiz.innerHTML = `
            <div class="p-4 border-top border-pink text-start quiz-card">
                <span class="badge bg-dark mb-3">Pergunta ${perguntaAtual + 1} de ${perguntasQuiz.length}</span>
                <h4 class="mb-4 fw-bold question-text">${dadosJanela.pergunta}</h4>
                <div class="d-grid gap-2">
                    ${dadosJanela.opcoes.map((opcao, index) => `
                        <button class="btn-opcao-quiz text-start p-3" data-index="${index}">${opcao}</button>
                    `).join('')}
                </div>
            </div>
        `;

        const botoesOpcao = containerQuiz.querySelectorAll('.btn-opcao-quiz');
        botoesOpcao.forEach(botao => {
            botao.addEventListener('click', (e) => {
                const indexSelecionado = parseInt(e.currentTarget.getAttribute('data-index'));
                verificarResposta(indexSelecionado);
            });
        });
    }

    function verificarResposta(indexSelecionado) {
        if (indexSelecionado === perguntasQuiz[perguntaAtual].correta) {
            pontuacao++;
        }
        
        perguntaAtual++;
        
        if (perguntaAtual < perguntasQuiz.length) {
            carregarQuiz();
        } else {
            exibirResultado();
        }
    }

    function exibirResultado() {
        let mensagemFinal = "";
        if (pontuacao === perguntasQuiz.length) {
            mensagemFinal = "🔥 Escolhido! Você sabe tudo sobre o Glorioso!";
        } else if (pontuacao >= 1) {
            mensagemFinal = "⚫⚪ Muito bom! Você conhece bem a história do Fogão.";
        } else {
            mensagemFinal = "Suba as escadas de General Severiano e estude mais um pouco! ⭐️";
        }

        containerQuiz.innerHTML = `
            <div class="p-4 text-center text-white rounded bg-dark border border-pink shadow">
                <h3 class="fw-bold text-white mb-3">Fim do Quiz!</h3>
                <p class="fs-4">Você acertou <strong style="color: #ff67ed;">${pontuacao}</strong> de ${perguntasQuiz.length}.</p>
                <p class="lead small">${mensagemFinal}</p>
                <button id="btn-reiniciar-quiz" class="btn mt-3 mx-auto d-block">Refazer Quiz</button>
            </div>
        `;

        document.getElementById('btn-reiniciar-quiz').addEventListener('click', () => {
            perguntaAtual = 0;
            pontuacao = 0;
            carregarQuiz();
        });
    }

    if (containerQuiz) {
        carregarQuiz();
    }
});