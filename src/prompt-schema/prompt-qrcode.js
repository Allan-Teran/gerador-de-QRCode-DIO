import chalk from 'chalk';


const promptQRCode = [
    {
        name: 'link',
        description: chalk.blue('Digite o link para gerar o QR Code'),
    },
    {
        name: 'type',
        description: chalk.blue('Escolha entre o tipo de QR Code 1 - NORMAL ou 2 - Terminal)'),
        pattern: /^[1-2]+$/,
        message: chalk.bgRed.bold('Escolha inválida! Digite 1 para NORMAL ou 2 para Terminal'),
        required: true
    }
];

export default promptQRCode;