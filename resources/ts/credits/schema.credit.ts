import * as yup from "yup";

export const credit_schema = yup.object({
    id: yup.string().optional(),
    name: yup.string().required("Wajib Diisi").defined(),
    debt: yup.number().required("Wajib Diisi").defined(),
    credit: yup.number().required("Wajib Diisi").defined(),
    desc: yup.string().required("Wajib Diisi").defined(),
    store_id: yup
        .number()
        .moreThan(0, "Toko belum dipilih")
        .required("Wajib Diisi")
        .defined(),
});
