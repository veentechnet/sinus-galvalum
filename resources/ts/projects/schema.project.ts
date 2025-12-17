import * as yup from "yup";

export const project_schema = yup.object({
    id: yup.string().optional(),
    number: yup
        .number()
        .moreThan(0, "Toko belum dipilih")
        .required("Wajib Diisi")
        .defined(),
    name: yup.string().required("Wajib Diisi").defined(),
    address: yup.string().required("Wajib Diisi").defined(),
    type: yup.string().required("Wajib Diisi").defined(),
    size: yup.string().required("Wajib Diisi").defined(),
    value: yup.number().required("Wajib Diisi").defined(),
    store_id: yup
        .number()
        .moreThan(0, "Toko belum dipilih")
        .required("Wajib Diisi")
        .defined(),
});

export const project_expense_schema = yup.object({
    desc: yup.string(),
    quantity: yup.number().required("Wajib Diisi").defined(),
    price: yup.number().required("Wajib Diisi").defined(),
    store_id: yup
        .number()
        .moreThan(0, "Toko belum dipilih")
        .required("Wajib Diisi")
        .defined(),
    project_id: yup
        .number()
        .moreThan(0, "Toko belum dipilih")
        .required("Wajib Diisi")
        .defined(),
});
