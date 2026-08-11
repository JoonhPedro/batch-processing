import { describe, it, expect, vi } from 'vitest';
import fs from 'fs';
import { Readable } from 'stream';
import { ProcessBatchUseCase } from '../../../src/usecases/processBatchUseCase';
import { CsvService } from '../../../src/services';

describe('ProcessBatchUseCase', () => {
  it('should be instantiated correctly with default dependencies', () => {
    const useCase = new ProcessBatchUseCase();
    expect(useCase).toBeDefined();
  });

  it('should throw an error if the input file does not exist', async () => {
    const fakeCsvService = {
      writeClubRow: vi.fn(),
      writePlayerRow: vi.fn(),
      finish: vi.fn().mockResolvedValue(undefined),
    } as unknown as CsvService;

    const useCase = new ProcessBatchUseCase(undefined, () => fakeCsvService);

    await expect(
      useCase.handle('non_existent_path.jsonl', 'sample_output'),
    ).rejects.toThrow('File not found at path');
  });

  it('should use "sample_output" as the default output folder', async () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'createReadStream').mockReturnValue(Readable.from([]) as any);

    const factorySpy = vi.fn().mockReturnValue({
      writeClubRow: vi.fn(),
      writePlayerRow: vi.fn(),
      finish: vi.fn().mockResolvedValue(undefined),
    });

    const useCase = new ProcessBatchUseCase(undefined, factorySpy);
    await useCase.handle('any_file.jsonl');
    expect(factorySpy).toHaveBeenCalledWith('sample_output');

    vi.restoreAllMocks();
  });
});
