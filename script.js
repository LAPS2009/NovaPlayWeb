function alterarIdioma(idioma) {
    localStorage.setItem("idioma", idioma);

    if (idioma === "pt") {
        document.documentElement.lang = "pt-PT";
    } else if (idioma === "en") {
        document.documentElement.lang = "en-GB";
    }

    traduzirCabecalhoRodape(idioma);

    if (document.getElementById("inicio")) {
        traduzirInicio(idioma);
    }

    if (document.getElementById("sobre")) {
        traduzirSobre(idioma);
    }

    if (document.getElementById("jogos")) {
        traduzirJogos(idioma);
    }

    if (document.getElementById("download")) {
        traduzirDownload(idioma);
    }

    if (document.getElementById("losthorizon")) {
        traduzirLostHorizon(idioma);
    }
}

function traduzirInicio(idioma) {
    if (idioma === "pt") {
        document.title = "NovaPlay - Início";

        document.getElementById("tituloInicio").textContent = "Bem-vindo à NovaPlay";
        document.getElementById("descricaoInicio").textContent = "Descobre um novo mundo de aventuras.";
        document.getElementById("jogoDestaque").textContent = "Jogo em destaque";
        document.getElementById("descobrirJogo").textContent = "Descobrir jogo";

    } else if (idioma === "en") {
        document.title = "NovaPlay - Home";

        document.getElementById("tituloInicio").textContent = "Welcome to NovaPlay";
        document.getElementById("descricaoInicio").textContent = "Discover a new world of adventures.";
        document.getElementById("jogoDestaque").textContent = "Featured game";
        document.getElementById("descobrirJogo").textContent = "Discover game";
    }
}

function traduzirCabecalhoRodape(idioma) {

    const anoAtual = new Date().getFullYear();

    if (idioma === "pt") {
        document.getElementById("menuInicio").textContent = "Início";
        document.getElementById("menuSobre").textContent = "Sobre nós";
        document.getElementById("menuJogos").textContent = "Jogos";
        document.getElementById("menuDownload").textContent = "Download";
        document.getElementById("direitosAutor").textContent = `© ${anoAtual} NovaPlay. Todos os direitos reservados.`;

    } else if (idioma === "en") {
        document.getElementById("menuInicio").textContent = "Home";
        document.getElementById("menuSobre").textContent = "About us";
        document.getElementById("menuJogos").textContent = "Games";
        document.getElementById("menuDownload").textContent = "Download";
        document.getElementById("direitosAutor").textContent = `© ${anoAtual} NovaPlay. All rights reserved.`;
    }
}

function traduzirSobre(idioma) {
    if (idioma === "pt") {
        document.title = "NovaPlay - Sobre nós";
        document.getElementById("tituloSobre").textContent = "Sobre nós";
        document.getElementById("tituloQuemSomos").textContent = "Quem somos";
        document.getElementById("descricaoQuemSomos").textContent = "A NovaPlay nasceu em 2026 com o objetivo de criar um ecossistema digital dedicado ao desenvolvimento e à distribuição de videojogos.";

        document.getElementById("tituloMissao").textContent = "A nossa missão";
        document.getElementById("descricaoMissao").textContent = "Criar experiências inovadoras, acessíveis e seguras, aproximando jogadores e programadores.";

        document.getElementById("tituloVisao").textContent = "A nossa visão";
        document.getElementById("descricaoVisao").textContent = "Tornarmo-nos uma referência nacional e internacional no setor dos videojogos.";

        document.getElementById("tituloValores").textContent = "Os nossos valores";
        document.getElementById("valorInovacao").textContent = "Inovação";
        document.getElementById("valorQualidade").textContent = "Qualidade";
        document.getElementById("valorCriatividade").textContent = "Criatividade";
        document.getElementById("valorSeguranca").textContent = "Segurança";
        document.getElementById("valorInclusao").textContent = "Inclusão";
        document.getElementById("valorTransparencia").textContent = "Transparência";
        document.getElementById("valorSustentabilidade").textContent = "Sustentabilidade";
        document.getElementById("valorColaboracao").textContent = "Colaboração";

    } else if (idioma === "en") {
        document.title = "NovaPlay - About us";
        document.getElementById("tituloSobre").textContent = "About us";
        document.getElementById("tituloQuemSomos").textContent = "Who we are";
        document.getElementById("descricaoQuemSomos").textContent = "NovaPlay was founded in 2026 with the aim of creating a digital ecosystem dedicated to video game development and distribution.";

        document.getElementById("tituloMissao").textContent = "Our mission";
        document.getElementById("descricaoMissao").textContent = "To create innovative, accessible and secure experiences, bringing players and developers together.";

        document.getElementById("tituloVisao").textContent = "Our vision";
        document.getElementById("descricaoVisao").textContent = "To become a national and international reference in the video game industry.";

        document.getElementById("tituloValores").textContent = "Our values";
        document.getElementById("valorInovacao").textContent = "Innovation";
        document.getElementById("valorQualidade").textContent = "Quality";
        document.getElementById("valorCriatividade").textContent = "Creativity";
        document.getElementById("valorSeguranca").textContent = "Security";
        document.getElementById("valorInclusao").textContent = "Inclusion";
        document.getElementById("valorTransparencia").textContent = "Transparency";
        document.getElementById("valorSustentabilidade").textContent = "Sustainability";
        document.getElementById("valorColaboracao").textContent = "Collaboration";
    }
}

function traduzirJogos(idioma) {
    if (idioma === "pt") {
        document.title = "NovaPlay - Jogos";
        document.getElementById("tituloJogos").textContent = "Biblioteca de jogos";
        document.getElementById("descricaoJogos").textContent = "Descobre a tua próxima aventura.";
        document.getElementById("pesquisaJogos").placeholder = "Pesquisar jogos...";
        document.getElementById("generoJogo").textContent = "Aventura · Exploração";
        document.getElementById("estadoJogo").textContent = "Em desenvolvimento";
        document.getElementById("verJogo").textContent = "Ver jogo";

    } else if (idioma === "en") {
        document.title = "NovaPlay - Games";
        document.getElementById("tituloJogos").textContent = "Game library";
        document.getElementById("descricaoJogos").textContent = "Discover your next adventure.";
        document.getElementById("pesquisaJogos").placeholder = "Search games...";
        document.getElementById("generoJogo").textContent = "Adventure · Exploration";
        document.getElementById("estadoJogo").textContent = "In development";
        document.getElementById("verJogo").textContent = "View game";
    }
}

function traduzirDownload(idioma) {
    if (idioma === "pt") {
        document.getElementById("tituloDownload").textContent = "A tua biblioteca num só lugar";
        document.getElementById("descricaoDownload").textContent = "A NovaPlay Desktop é uma aplicação destinada à descoberta, gestão e acesso a videojogos, proporcionando uma experiência integrada aos jogadores.";
        document.getElementById("plataformaDownload").textContent = "Disponível futuramente para Windows.";
        document.getElementById("botaoDownload").textContent = "Brevemente disponível";

    } else if (idioma === "en") {
        document.getElementById("tituloDownload").textContent = "Your library in one place";
        document.getElementById("descricaoDownload").textContent = "NovaPlay Desktop is an application designed to discover, manage and access video games, providing an integrated experience for players.";
        document.getElementById("plataformaDownload").textContent = "Coming soon to Windows.";
        document.getElementById("botaoDownload").textContent = "Coming soon";
    }
}

function traduzirLostHorizon(idioma) {
    if (idioma === "pt") {
        document.getElementById("sloganLostHorizon").textContent = "Uma ilha. Uma aventura. Muitos mistérios.";

        document.getElementById("tituloSobreJogo").textContent = "Sobre o jogo";
        document.getElementById("descricaoSobreJogo").textContent = "Após um naufrágio, Chloe encontra-se numa ilha desconhecida, repleta de mistérios e desafios. Para regressar a casa, terá de explorar a ilha, recolher recursos, resolver puzzles e reparar o seu barco.";

        document.getElementById("tituloCaracteristicas").textContent = "Características do jogo";

        document.getElementById("tituloExploracao").textContent = "Exploração";
        document.getElementById("descricaoExploracao").textContent = "Descobre diferentes biomas e os segredos da ilha.";

        document.getElementById("tituloCombate").textContent = "Combate em tempo real";
        document.getElementById("descricaoCombate").textContent = "Enfrenta inimigos ao longo da aventura.";

        document.getElementById("tituloPuzzles").textContent = "Puzzles";
        document.getElementById("descricaoPuzzles").textContent = "Resolve enigmas para desbloquear novas áreas.";

        document.getElementById("tituloRecursos").textContent = "Recolha de recursos";
        document.getElementById("descricaoRecursos").textContent = "Recolhe materiais para sobreviver e progredir.";

        document.getElementById("tituloMissoes").textContent = "Missões";
        document.getElementById("descricaoMissoes").textContent = "Completa objetivos para avançar na história.";

        document.getElementById("tituloConquistas").textContent = "Conquistas";
        document.getElementById("descricaoConquistas").textContent = "Desbloqueia conquistas durante a aventura.";

        document.getElementById("tituloInformacoes").textContent = "Informações do jogo";
        document.getElementById("labelGenero").textContent = "Género:";
        document.getElementById("infoGenero").textContent = "Aventura e exploração";
        document.getElementById("labelPlataforma").textContent = "Plataforma:";
        document.getElementById("labelIdiomas").textContent = "Idiomas:";
        document.getElementById("infoIdiomas").textContent = "Português e Inglês";
        document.getElementById("labelEstilo").textContent = "Estilo:";
        document.getElementById("labelEstado").textContent = "Estado:";
        document.getElementById("infoEstado").textContent = "Em desenvolvimento";
        document.getElementById("labelVersao").textContent = "Versão:";

    } else if (idioma === "en") {
        document.getElementById("sloganLostHorizon").textContent = "One island. One adventure. Many mysteries.";

        document.getElementById("tituloSobreJogo").textContent = "About the game";
        document.getElementById("descricaoSobreJogo").textContent = "After a shipwreck, Chloe finds herself on an unknown island filled with mysteries and challenges. To return home, she must explore the island, gather resources, solve puzzles and repair her boat.";

        document.getElementById("tituloCaracteristicas").textContent = "Game features";

        document.getElementById("tituloExploracao").textContent = "Exploration";
        document.getElementById("descricaoExploracao").textContent = "Discover different biomes and the secrets of the island.";

        document.getElementById("tituloCombate").textContent = "Real-time combat";
        document.getElementById("descricaoCombate").textContent = "Face enemies throughout the adventure.";

        document.getElementById("tituloPuzzles").textContent = "Puzzles";
        document.getElementById("descricaoPuzzles").textContent = "Solve puzzles to unlock new areas.";

        document.getElementById("tituloRecursos").textContent = "Resource gathering";
        document.getElementById("descricaoRecursos").textContent = "Gather materials to survive and progress.";

        document.getElementById("tituloMissoes").textContent = "Quests";
        document.getElementById("descricaoMissoes").textContent = "Complete objectives to progress through the story.";

        document.getElementById("tituloConquistas").textContent = "Achievements";
        document.getElementById("descricaoConquistas").textContent = "Unlock achievements throughout the adventure.";

        document.getElementById("tituloInformacoes").textContent = "Game information";
        document.getElementById("labelGenero").textContent = "Genre:";
        document.getElementById("infoGenero").textContent = "Adventure and exploration";
        document.getElementById("labelPlataforma").textContent = "Platform:";
        document.getElementById("labelIdiomas").textContent = "Languages:";
        document.getElementById("infoIdiomas").textContent = "Portuguese and English";
        document.getElementById("labelEstilo").textContent = "Style:";
        document.getElementById("labelEstado").textContent = "Status:";
        document.getElementById("infoEstado").textContent = "In development";
        document.getElementById("labelVersao").textContent = "Version:";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const idioma = localStorage.getItem("idioma") || "pt";
    alterarIdioma(idioma);
});

function pesquisarJogos() {
    const pesquisa = document.getElementById("pesquisaJogos").value.toLowerCase();
    const jogos = document.querySelectorAll(".cartao-jogo");

    jogos.forEach(jogo => {
        const nome = jogo.querySelector("h3").textContent.toLowerCase();

        if (nome.includes(pesquisa)) {
            jogo.style.display = "";
        } else {
            jogo.style.display = "none";
        }
    });
}