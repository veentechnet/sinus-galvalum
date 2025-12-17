import { store_response } from "../stores/interface.store";
import { user_response } from "../users/interface.user";

export interface spend_asset_response {
    modal: number;
    income: number;
    spend_store: number;
    shipment: number;
    spend_car: number;
    asset_store: number;
    asset_car: number;
    asset_total: number;
}

export interface spend_response {
    id: string;
    name: string;
    category: string;
    total: number;
    quantity: number;
    date: string;
    date_filter: string;
    store_id: number;
    user_id: number;
    store: store_response;
    user: user_response;
}

export interface spend_request {
    name: string;
    category: string;
    total: number;
    quantity: number;
    store_id: number;
}
