import { IsString, Length, Matches } from 'class-validator';

export class StartSimulationDto {
  @IsString()
  @Length(8, 30)
  @Matches(/^[a-zA-Z0-9 ]+$/)
  name: string;
}