import * as yup from "yup";

export const store_schema = yup.object({
    id: yup.string().optional(),
    name: yup.string().required("Wajib Diisi").defined(),
    address: yup.string().required("Wajib Diisi").defined(),
    capital: yup.number().required("Wajib Diisi").defined(),
});
