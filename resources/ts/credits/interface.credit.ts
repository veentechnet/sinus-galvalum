import { store_response } from "../stores/interface.store";
import { user_response } from "../users/interface.user";

export interface credit_response {
    id: string;
    name: string;
    debt: number;
    credit: number;
    desc: string;
    store_id: number;
    user_id: number;
    store: store_response;
    user: user_response;
}

export interface credit_request {
    name: string;
    debt: number;
    credit: number;
    desc: string;
    store_id: number;
}
