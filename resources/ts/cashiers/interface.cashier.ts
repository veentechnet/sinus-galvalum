import { store_response } from "../stores/interface.store";
import { user_response } from "../users/interface.user";

export interface cashier_response {
    id: string;
    name: string;
    email: string;
    telp: string;
    address: string;
    store_id: number;
    user_id: number;
    store: store_response;
    user: user_response;
}

export interface cashier_request {
    name: string;
    email: string;
    password: string;
    telp: string;
    address: string;
    store_id: number;
}
