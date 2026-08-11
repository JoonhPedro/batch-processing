import fs from 'fs';
import path from 'path';

export class CsvService {
  private clubsStream: fs.WriteStream;
  private playersStream: fs.WriteStream;

  constructor(outputDir: string = '.') {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const clubsPath = path.join(outputDir, 'clubs.csv');
    const playersPath = path.join(outputDir, 'players.csv');

    this.clubsStream = fs.createWriteStream(clubsPath, { encoding: 'utf-8' });
    this.playersStream = fs.createWriteStream(playersPath, {
      encoding: 'utf-8',
    });

    this.writeHeaders();
  }

  private writeHeaders(): void {
    const clubHeaders = [
      'Id do Clube',
      'Nome',
      'Campeonato',
      'Data de Fundação',
      'Cidade',
      'Estado',
      'País',
      'Estádio',
      'Presidente',
      'Apelido',
      'Cores',
    ];
    const playerHeaders = [
      'Id do Clube',
      'Id do Jogador',
      'Nome',
      'Idade',
      'Gols',
      'Data de Estreia',
      'Posição',
      'Número da Camisa',
    ];

    this.clubsStream.write(clubHeaders.join(',') + '\n');
    this.playersStream.write(playerHeaders.join(',') + '\n');
  }

  public writeClubRow(row: string): void {
    this.clubsStream.write(row + '\n');
  }

  public writePlayerRow(row: string): void {
    this.playersStream.write(row + '\n');
  }

  public async finish(): Promise<void> {
    const closeStream = (stream: fs.WriteStream) =>
      new Promise<void>((resolve, reject) => {
        stream.on('error', reject);
        stream.end(() => resolve());
      });

    await Promise.all([
      closeStream(this.clubsStream),
      closeStream(this.playersStream),
    ]);
  }
}
