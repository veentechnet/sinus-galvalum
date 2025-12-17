import { store_response } from "../stores/interface.store";
import { transaction_response } from "../transactions/interface.transaction";
import { user_response } from "../users/interface.user";

export interface product_response {
    id: string;
    code: string;
    name: string;
    quantity: number;
    purchase: number;
    price: number;
    price_other: number;
    store_id: number;
    user_id: number;
    store: store_response;
    user: user_response;
}

export interface product_request {
    code: string;
    name: string;
    quantity: number;
    purchase: number;
    price: number;
    price_other: number;
    store_id: number;
}

export interface product_flow_response {
    id: string;
    code: string;
    product: string;
    quantity: number;
    purchase: number;
    price: number;
    profit: number;
    store_id: number;
    transaction_id: number;
    store: store_response;
    transaction: transaction_response;
}