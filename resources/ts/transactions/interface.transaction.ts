import { cashier_response } from "../cashiers/interface.cashier";
import { customer_response } from "../customers/interface.customer";
import { store_response } from "../stores/interface.store";
import { user_response } from "../users/interface.user";

export interface transaction_response {
    id: string;
    total_price: number;
    shipment: number;
    total_payment: number;
    amount: number;
    total_profit: number;
    date: string;
    date_filter: string;
    store_id: number;
    user_id: number;
    customer_id: number;
    store: store_response;
    user: user_response;
    customer: customer_response;
}

export interface transaction_detail_response {
    id: string;
    code: string;
    product: string;
    quantity: number;
    purchase: number;
    price: number;
    profit: number;
    transaction_id: number;
}

export interface cart_response {
    id: string;
    code: string;
    name: string;
    amount: number;
    price: number;
    sub_total: number;
    cashier_id: number;
    store_id: number;
    cashier: cashier_response;
    store: store_response;
}

export interface cart_request {
    code: string;
    name: string;
    amount: number;
    price: number;
}

export interface transaction_request {
    shipment: number;
    paid: number;
    changes: number;
    customer: string;
}