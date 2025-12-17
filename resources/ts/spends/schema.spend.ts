import * as yup from "yup";

export const spend_schema = yup.object({
    id: yup.string().optional(),
    name: yup.string().required("Wajib Diisi").defined(),
    category: yup.string().required("Wajib Diisi").defined(),
    quantity: yup.number().required("Wajib Diisi").defined(),
    total: yup.number().required("Wajib Diisi").defined(),
    store_id: yup
        .number()
        .moreThan(0, "Toko belum dipilih")
        .required("Wajib Diisi")
        .defined(),
});
