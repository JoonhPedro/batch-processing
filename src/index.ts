import { CliController } from './controllers';

const controller = new CliController();
controller.handle(process.argv.slice(2));
