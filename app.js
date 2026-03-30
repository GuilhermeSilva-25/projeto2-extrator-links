import chalk from "chalk";
import fs from "fs/promises";

function trataErro(erro) {
  console.log(chalk.bgRed.white(" Erro ao ler o arquivo: "), erro.code);
}

function extraiLinks(texto) {
  const regex = /\[([^\]]*)\]\((https?:\/\/[^$#\s].[^\s]*)\)/g;
  const capturas = [...texto.matchAll(regex)];

  const resultados = capturas.map((captura) => ({
    nome: captura[1],
    url: captura[2],
  }));

  return resultados;
}

async function processaArquivo(caminhoDoArquivo) {
  try {
    const texto = await fs.readFile(caminhoDoArquivo, "utf-8");
    const links = extraiLinks(texto);

    if (links.length !== 0) {
      console.log(
        chalk.green(
          `\n✅ Sucesso! Foram encontrados ${links.length} links no arquivo:\n`,
        ),
      );

      links.forEach((link) => {
        console.log(`Referência: ${link.nome} | Link: ${link.url}`);
      });
      console.log("\n");
    } else {
      console.log(chalk.yellow("Nenhum link encontrado no arquivo."));
    }
  } catch (erro) {
    trataErro(erro);
  }
}

processaArquivo("./Projeto2_arquivo.md");
