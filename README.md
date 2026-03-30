# Sistema de Extração de Metadados com Node.js 🚀

Este projeto é uma ferramenta de linha de comando (CLI) construída em Node.js focada na manipulação de arquivos do sistema operacional e extração de dados utilizando Expressões Regulares (RegEx).

Ele foi desenvolvido como atividade prática para a disciplina de **Desenvolvimento Web III**, ministrada pelo professor **Vinicius Heltai Pacheco**. O objetivo principal é processar documentações técnicas (arquivos Markdown) e organizar referências externas de forma estruturada no terminal.

## 📌 Funcionalidades

* **Leitura Assíncrona:** Utilização do módulo nativo `fs/promises` com `async/await` para garantir a leitura do arquivo sem bloquear a thread principal do Node.js.
* **Extração com RegEx:** Aplicação de expressões regulares complexas para varrer o texto e capturar simultaneamente o nome da tag e a URL dos links em formato Markdown.
* **Saída Formatada:** Iteração sobre os dados extraídos para exibir os resultados de forma limpa e estruturada no console no formato: `Referência: [NOME] | Link: [URL]`.
* **Tratamento de Erros Visual:** Captura de exceções (como arquivo não encontrado) utilizando `try/catch`, com integração da biblioteca `chalk` para exibir alertas com fundo vermelho, facilitando o debug visual.

## ⚙️ Como Executar o Projeto

1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.
2. Clone este repositório ou faça o download dos arquivos.
3. Abra o terminal na pasta raiz do projeto e instale as dependências executando:
   ```bash
   npm install
   ```
4. Para rodar o script e processar o arquivo `Projeto2_arquivo.md`, execute:
   ```bash
   node app.js
   ```

## 👨‍🎓 Aluno
* **Nome:** Guilherme dos Santos Silva