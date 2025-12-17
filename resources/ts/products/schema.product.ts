import * as yup from "yup";

export const product_schema = yup.object({
    id: yup.string().optional(),
    code: yup.string().required("Wajib Diisi").defined(),
    name: yup.string().required("Wajib Diisi").defined(),
    quantity: yup.number().required("Wajib Diisi").defined(),
    purchase: yup.number().required("Wajib Diisi").defined(),
    price: yup.number().required("Wajib Diisi").defined(),
    price_other: yup.number().required("Wajib Diisi").defined(),
    store_id: yup.number().moreThan(0, 'Toko belum dipilih').required("Wajib Diisi").defined(),
});