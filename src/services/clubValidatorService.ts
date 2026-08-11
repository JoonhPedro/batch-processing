class ClubValidatorService {
  public isValidChampionship(championship?: unknown): boolean {
    if (typeof championship !== 'string') return false;

    const normalized = championship
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .trim();

    return normalized === 'SERIE A' || normalized === 'SERIE B';
  }
}

export { ClubValidatorService };
