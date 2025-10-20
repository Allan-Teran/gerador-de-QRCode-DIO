import qr from 'qrcode-terminal';
import chalk from 'chalk';

async function handle(err, result) {
    if (err) {
        console.log(chalk.bgRed.bold('Ocorreu um erro!'));
        return;
    }

    const isSmall = result.type == 2;
    qr.generate(result.link, {small: isSmall}, (qrcode) => {
        console.log(chalk.bgGreen.bold('Aqui está o seu QR Code:'));
        console.log(qrcode);
    })

}

export default handle;