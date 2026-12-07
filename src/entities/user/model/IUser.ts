import type IToken from "./IToken";

export default interface IUser {
    id: string;
    name: string;
    email: string;
    gender?: string;
    phone: string;
    imageUrl: string;
    token: IToken;
}