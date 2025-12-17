export interface user_response {
    id: string;
    name: string;
    email: string;
    access: number;
}

export interface user_request {
    name: string;
    email: string;
    password: string;
    access?: number;
}