import type ICartItem from "./ICartItem";

export default interface ICart {
    token?:      any;
    id:          string,
    openedAt:    string,
    closedAt:    string|null,
    closeStatus: string|null,
    price:       number,
    items:       ICartItem[],
}