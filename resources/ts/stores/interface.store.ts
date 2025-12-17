export interface store_response {
    id: string;
    name: string;
    address: string;
    capital: number;
    user_id: number;
    asset: {
        modal: number;
    }
}

export interface store_request {
    id: string;
    name: string;
    address: string;
    capital: number;
}