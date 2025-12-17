export interface ILoginData {
  id: string;
  name: string;
  email: string;
  access_token: string;
}
export interface ILoginResponse {
  code: number;
  message: string;
  data: ILoginData;
}
