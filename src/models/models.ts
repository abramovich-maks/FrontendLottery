export interface TypedNumbers {
  inputNumbers: string[];
}

export interface TicketBody {
  ticketDto: TicketDto;
  message: string;
}

export interface TicketDto {
  hash: string;
  drawDate: string;
  numbers: number[];
  status: string;
}

export interface ResultAnnouncerResponseDto {
  responseDto: ResponseDto;
  message: string;
}

export interface ResponseDto {
  hash: string;
  drawDate: string;
  userNumbers: number[];
  winningNumbers: number[];
  matchedNumbers: number[];
  matches: number;
  resultCategory: string;
}

export interface RegisterUserRequestDto {
  email: string;
  password: string;
}

export interface RegisterUserResponseDto {
  email: string;
  message: string;
}

export interface JwtResponseDto {
  token: string;
}

export interface TokenRequestDto {
  login: string;
  password: string;
}

export interface TicketListByUser {
  hash: string;
  numbers: number[];
  drawDate: string;
}

export interface ThemeType {
  background: string;
  textPrimary: string;
  textSecondary: string;
  textHighlited: string;
  buttonHover: string;
}
