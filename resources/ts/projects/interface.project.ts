import { store_response } from "../stores/interface.store";
import { user_response } from "../users/interface.user";

export interface project_response {
    id: string;
    number: number;
    name: string;
    address: string;
    type: string;
    size: string;
    value: number;
    store_id: number;
    user_id: number;
    store: store_response;
    user: user_response;
}

export interface project_request {
    number: number;
    name: string;
    address: string;
    type: string;
    size: string;
    value: number;
    store_id: number;
}

export interface project_expense_response {
    id: string;
    desc: string;
    quantity: number;
    price: number;
    store_id: number;
    project_id: string;
}

export interface project_expense_request {
    desc: string;
    quantity: number;
    price: number;
    store_id: number;
    project_id: string;
}