import * as yup from "yup";

export const cart_schema = yup.object({
    code: yup.string(),
    name: yup.string(),
    amount: yup
        .number()
        .moreThan(0, "nilai harus lebih dari 0")
        .required("Wajib Diisi")
        .defined(),
    price: yup.number(),
    purchase: yup.number(),
});

export const cart_edit_schema = yup.object({
    id: yup.string().required("Wajib Diisi").defined(),
    amount: yup
        .number()
        .moreThan(0, "nilai harus lebih dari 0")
        .required("Wajib Diisi")
        .defined(),
});

export const transaction_schema = yup.object({
    shipment: yup.number().required("Wajib Diisi").defined(),
    paid: yup
        .number()
        .moreThan(0, "nilai harus lebih dari 0")
        .required("Wajib Diisi")
        .defined(),
    changes: yup.number().required("Wajib Diisi"),
    customer: yup
        .number()
        .required("Wajib Diisi")
        .defined(),
});
