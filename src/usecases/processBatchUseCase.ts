import fs from 'fs';
import readline from 'readline';
import { ClubDTO } from '../dto';
import { ClubValidatorService, CsvService } from '../services';
import { formatDate, csvField, formatColors, safeJsonParse } from '../utils';

export class ProcessBatchUseCase {
  constructor(
    private validatorService = new ClubValidatorService(),
    private csvServiceFactory = (outputDir: string) =>
      new CsvService(outputDir),
  ) {}

  public async handle(
    inputFilePath: string,
    outputDir: string = 'sample_output',
  ): Promise<void> {
    if (!fs.existsSync(inputFilePath)) {
      throw new Error(`File not found at path: ${inputFilePath}`);
    }

    const csvWriter = this.csvServiceFactory(outputDir);
    const fileStream = fs.createReadStream(inputFilePath, {
      encoding: 'utf-8',
    });

    const oneRow = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity,
    });

    try {
      for await (const line of oneRow) {
        if (!line.trim()) continue;

        const club = safeJsonParse<ClubDTO>(line);
        if (!club) continue;

        const isValidChampionship = this.validatorService.isValidChampionship(
          club.championship,
        );
        if (!isValidChampionship) continue;

        const clubRow = csvField([
          club.club_id,
          club.name,
          club.championship,
          formatDate(club.founding_date),
          club.city,
          club.state,
          club.country,
          club.stadium,
          club.president,
          club.nickname,
          formatColors(club.colors),
        ]);
        csvWriter.writeClubRow(clubRow);

        if (Array.isArray(club.players) && club.players.length > 0) {
          for (const player of club.players) {
            if (!player || typeof player !== 'object') continue;

            const playerRow = csvField([
              club.club_id,
              player.player_id,
              player.name,
              player.age,
              player.goals,
              formatDate(player.debut_date),
              player.position,
              player.shirt_number,
            ]);

            csvWriter.writePlayerRow(playerRow);
          }
        }
      }
    } finally {
      oneRow.close();
      fileStream.destroy();
      await csvWriter.finish();
    }
  }
}
