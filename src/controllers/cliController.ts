import path from 'path';
import { logger } from '../config';
import { ProcessBatchUseCase } from '../usecases';

export class CliController {
  constructor(private processBatchUseCase = new ProcessBatchUseCase()) {}

  public async handle(args: string[]): Promise<void> {
    const inputFilePath = args[0];
    const outputDir = args[1] ?? 'sample_output';

    if (!inputFilePath) {
      logger.error('Error: Please provide the JSONL file path.');
      logger.error('Example: npm start ./sample_clubes.jsonl');
      process.exit(1);
    }

    const resolvedPath = path.resolve(process.cwd(), inputFilePath);
    const resolvedOutputDir = path.resolve(process.cwd(), outputDir);

    const start = Date.now();
    try {
      logger.info(`Starting file processing: ${resolvedPath}`);
      logger.info(`Output folder: ${resolvedOutputDir}`);

      await this.processBatchUseCase.handle(resolvedPath, resolvedOutputDir);

      const elapsed = Date.now() - start;
      logger.info('Files clubs.csv and players.csv were successfully generated!');
      logger.info(`Processing time: ${elapsed}ms`);
    } catch (error) {
      logger.error({ error }, 'A fatal error occurred during processing:');
      process.exit(1);
    }
  }
}
