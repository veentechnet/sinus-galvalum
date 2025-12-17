import * as yup from "yup";

export const customer_schema = yup.object({
    id: yup.string().optional(),
    name: yup.string().required("Wajib Diisi").defined(),
    address: yup.string().required("Wajib Diisi").defined(),
    telp: yup.string().required("Wajib Diisi").defined(),
    store_id: yup
        .number()
        .optional(),
});
