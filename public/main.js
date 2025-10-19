    let musicaFundo;

function iniciarMusica() {
    if (!musicaFundo) {
        musicaFundo = new Audio('../src/assets/audios/labubu.mp3');
        musicaFundo.loop = true;
        musicaFundo.volume = 0.3;
    }
    
    musicaFundo.play();
    document.getElementById('btnMusica').style.display = 'none';
}
    function tocarSom() {
    const audio = new Audio('../src/assets/audios/click.wav');
    audio.play();
    }
    let numeroCliques = 0;
        function processarClique() {
            numeroCliques++;
            document.getElementById('contadorDisplay').textContent = numeroCliques;
            
            let mensagem = '';
            let classeCSS = '';
            
            switch(numeroCliques) {
                case 1:
                    tocarSom();
                    mensagem = `
                        <p>Tem certeza?</p>
                    `;
                    classeCSS = 'clique1';
                    break;
                    
                case 2:
                    tocarSom();
                    mensagem = `
                        <p>Ela so quer comprar bolo... olha a carinha dela</p>
                    `;
                    classeCSS = 'clique2';
                    break;
                    
                case 3:
                    tocarSom();
                    mensagem = `
                        <p>Talvez ela NUNCA MAIS coma um bolo na vida...</p>
                    `;
                    classeCSS = 'clique3';
                    break;
                    
                case 4:
                    tocarSom();
                    mensagem = `
                        <p>...</p>
                    `;
                    classeCSS = 'clique4';
                    break;
                    
                case 5:
                    tocarSom();
                    mensagem = `
                        <p>Monstro.</p>
                    `;
                    classeCSS = 'clique5';
                    break;
                    
                case 6:
                    tocarSom();
                    window.location.href = 'https://youtu.be/dOt-MHrezoY?list=RDdOt-MHrezoY';
                    classeCSS = 'clique6';
                    break;
            }
            
            // Exibe a mensagem
            const resultado = document.getElementById('resultado');
            resultado.innerHTML = mensagem;
            resultado.className = `texto-resultado ${classeCSS}`;
        }