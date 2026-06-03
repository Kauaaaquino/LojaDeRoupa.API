import { ICartProduct } from "./ICartProduct"

export interface ICart{
    user: string
    products: ICartProduct[]
    createdAt: Date
    updatedAt: Date
}