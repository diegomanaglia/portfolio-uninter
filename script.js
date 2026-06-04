/* Aguarda o carregamento completo da página antes de executar o código */
document.addEventListener('DOMContentLoaded', function () {

    var btnMenu = document.getElementById('btn-menu');
    var listaMenu = document.getElementById('lista-menu');

    /* Abre ou fecha o menu ao clicar no botão hamburguer */
    btnMenu.addEventListener('click', function () {
        listaMenu.classList.toggle('aberto');
    });

    /* Fecha o menu ao clicar em qualquer link de navegação */
    var linksMenu = document.querySelectorAll('.link-menu');
    linksMenu.forEach(function (link) {
        link.addEventListener('click', function () {
            listaMenu.classList.remove('aberto');
        });
    });

    var btnTema = document.getElementById('btn-tema');

    /* Alterna entre tema claro e escuro e atualiza o texto do botão */
    btnTema.addEventListener('click', function () {
        document.body.classList.toggle('tema-escuro');

        if (document.body.classList.contains('tema-escuro')) {
            btnTema.textContent = 'Tema Claro';
        } else {
            btnTema.textContent = 'Tema Escuro';
        }
    });

    var secoes = document.querySelectorAll('section');

    /* Marca o link do menu correspondente à seção visível no momento */
    function marcarLinkAtivo() {
        var posicaoAtual = window.scrollY + 100;

        secoes.forEach(function (secao) {
            var topo = secao.offsetTop;
            var altura = secao.offsetHeight;
            var idSecao = secao.getAttribute('id');

            if (posicaoAtual >= topo && posicaoAtual < topo + altura) {
                linksMenu.forEach(function (link) {
                    link.classList.remove('ativo');
                });

                var linkAtivo = document.querySelector('.link-menu[href="#' + idSecao + '"]');
                if (linkAtivo) {
                    linkAtivo.classList.add('ativo');
                }
            }
        });
    }

    window.addEventListener('scroll', marcarLinkAtivo);
    marcarLinkAtivo();

    var formulario = document.getElementById('form-contato');
    var mensagemSucesso = document.getElementById('mensagem-sucesso');

    /* Intercepta o envio do formulário para validar antes de prosseguir */
    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault();

        var formularioValido = validarFormulario();

        if (formularioValido) {
            formulario.reset();
            mensagemSucesso.style.display = 'block';

            /* Esconde a mensagem de sucesso após 5 segundos */
            setTimeout(function () {
                mensagemSucesso.style.display = 'none';
            }, 5000);
        }
    });

    function validarFormulario() {
        var valido = true;

        var nome = document.getElementById('nome').value.trim();
        var email = document.getElementById('email').value.trim();
        var mensagem = document.getElementById('mensagem').value.trim();

        limparErros();

        if (nome === '') {
            mostrarErro('nome', 'Por favor, informe seu nome.');
            valido = false;
        }

        if (email === '') {
            mostrarErro('email', 'Por favor, informe seu e-mail.');
            valido = false;
        } else if (!validarEmail(email)) {
            mostrarErro('email', 'Por favor, informe um e-mail válido (ex: nome@dominio.com).');
            valido = false;
        }

        if (mensagem === '') {
            mostrarErro('mensagem', 'Por favor, escreva sua mensagem.');
            valido = false;
        }

        return valido;
    }

    /* Verifica o formato do e-mail com uma expressão regular simples */
    function validarEmail(email) {
        var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function mostrarErro(idCampo, mensagemErro) {
        var campo = document.getElementById(idCampo);
        var spanErro = document.getElementById('erro-' + idCampo);

        campo.classList.add('campo-invalido');
        spanErro.textContent = mensagemErro;
    }

    function limparErros() {
        var campos = formulario.querySelectorAll('input, textarea');
        campos.forEach(function (campo) {
            campo.classList.remove('campo-invalido');
        });

        var erros = formulario.querySelectorAll('.erro');
        erros.forEach(function (erro) {
            erro.textContent = '';
        });
    }

    /* Remove o erro de um campo assim que o usuário começa a digitar nele */
    var camposFormulario = formulario.querySelectorAll('input, textarea');
    camposFormulario.forEach(function (campo) {
        campo.addEventListener('input', function () {
            this.classList.remove('campo-invalido');
            var idCampo = this.getAttribute('id');
            var spanErro = document.getElementById('erro-' + idCampo);
            if (spanErro) {
                spanErro.textContent = '';
            }
        });
    });

});
