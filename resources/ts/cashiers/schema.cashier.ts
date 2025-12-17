import * as yup from "yup";

export const cashier_schema = yup.object({
    id: yup.string().optional(),
    email: yup.string().required("Wajib Diisi").defined(),
    name: yup.string().required("Wajib Diisi").defined(),
    password: yup.string().required("Wajib Diisi").defined(),
    password_confirmation: yup.string().required("Wajib Diisi").defined(),
    telp: yup.string().required("Wajib Diisi").defined(),
    address: yup.string().required("Wajib Diisi").defined(),
    store_id: yup.number().optional(),
});
