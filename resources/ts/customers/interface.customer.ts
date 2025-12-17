import { store_response } from "../stores/interface.store";

export interface customer_response {
    id: string;
    name: string;
    address: string;
    telp: string;
    store_id: number;
    store: store_response;
}

export interface customer_request {
    name: string;
    address: string;
    telp: string;
    store_id?: number;
}
