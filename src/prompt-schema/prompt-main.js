import chalk from "chalk";

const mainPrompt = [
    {
        name: "select",
        description: chalk.bgGrey("escolha a ferramenta desejada: \n 1- Gerador de QRcode \n 2- password"),
        pattern: /^[1-2]+$/,
        message: chalk.bgRed.bold("Escolha uma opção válida"),
        required: true
    }
];

export default mainPrompt;