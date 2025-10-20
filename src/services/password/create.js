import chalk from "chalk";
import handle from "./handle.js";


async function createPasswordService() {
    console.log(chalk.green("Password service created successfully."));
    const password = await handle();
    console.log(chalk.blue.bold("Generated Password: "), chalk.yellow.bold(password));
}

export default createPasswordService;