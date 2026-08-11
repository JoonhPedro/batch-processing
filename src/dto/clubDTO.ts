import { PlayerDTO } from './playerDTO';

type ClubDTO = {
  club_id?: string;
  name?: string;
  championship?: string;
  founding_date?: string;
  city?: string;
  state?: string;
  country?: string;
  stadium?: string;
  president?: string;
  nickname?: string;
  colors?: string[] | string;
  titles?: number;
  players?: PlayerDTO[];
};

export type { ClubDTO };
