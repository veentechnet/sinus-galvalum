import React, { useMemo, useState, memo } from "react";

//Component
import MaterialReactTable, { MRT_ColumnDef } from "material-react-table";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import Grid from "@mui/material/Unstable_Grid2";
import AddShoppingCartRoundedIcon from "@mui/icons-material/AddShoppingCartRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import DialogActions from "@mui/material/DialogActions";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

//Dependency
import { useFormik } from "formik";
import {
    useAddToCartMutation,
    useEditItemMutation,
    useGetCartCashierQuery,
    useGetProductCashierQuery,
    useRemoveItemMutation,
    useGetCustomersQuery,
    useAddTransactionMutation,
    useFindCashierQuery,
    useEditProfileMutation,
    useGetSubTotalQuery,
    useStoreCustomerMutation,
} from "../api.transaction";
import { product_response } from "../../products/interface.product";
import { cart_response } from "../interface.transaction";
import {
    cart_edit_schema,
    cart_schema,
    transaction_schema,
} from "../schema.transaction";
import { ConfirmModal } from "../../util/api";
import { cashier_schema } from "../../cashiers/schema.cashier";
import { customer_schema } from "../../customers/schema.customer";
import { formatRp } from "../../util/cookies";

const price_list = {
    price_1: 0,
    price_2: 0,
    price_custom: 0,
};

const cart_dto = {
    code: "",
    name: "",
    amount: 1,
    purchase: 0,
    price: 0,
};

const cart_edit_dto = {
    id: "",
    amount: 0,
};

const transaction_dto = {
    shipment: 0,
    paid: 0,
    changes: 0,
    customer: "0",
};

const cashier_dto = {
    id: "0",
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    telp: "",
    address: "",
};

const customer_dto = {
    id: "",
    name: "",
    address: "",
    telp: "",
    store_id: 1,
};

const CashierStore = () => {
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [openDialogEdit, setOpenDialogEdit] = useState<boolean>(false);
    const [openAlert, setOpenAlert] = useState<boolean>(false);
    const [openProfile, setOpenProfile] = useState<boolean>(false);
    const [openDialogCust, setOpenDialogCust] = useState<boolean>(false);

    const { data, isLoading, isFetching } = useGetProductCashierQuery();
    const { data: customers } = useGetCustomersQuery();
    const { data: cashier } = useFindCashierQuery("0");
    const { data: subTotalCart } = useGetSubTotalQuery();

    const { data: cart, isLoading: loadCart } = useGetCartCashierQuery();
    const [addToCart, { isLoading: isStoring }] = useAddToCartMutation();
    const [editItem, { isLoading: isEditing }] = useEditItemMutation();
    const [removes, { isLoading: isRemoving }] = useRemoveItemMutation();
    const [editCashier, { isLoading: isEditingCashier }] =
        useEditProfileMutation();

    const [addTransaction, { isLoading: isAdding }] =
        useAddTransactionMutation();

    const [storeCustomer, { isLoading: isStoringCust }] =
        useStoreCustomerMutation();

    const columns = useMemo<MRT_ColumnDef<product_response>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
                enableColumnFilter: false,
            },
            {
                accessorKey: "code",
                header: "Kode",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "name",
                header: "Nama",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "quantity",
                header: "Stok",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
            {
                accessorFn: (row) => formatRp(row.purchase),
                header: "Harga Beli",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
            {
                accessorFn: (row) => formatRp(row.price),
                header: "Harga Jual 1",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
            {
                accessorFn: (row) => formatRp(row.price_other),
                header: "Harga Jual 2",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
        ],
        []
    );

    const columnsCart = useMemo<MRT_ColumnDef<cart_response>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
                enableColumnFilter: false,
            },
            {
                accessorKey: "code",
                header: "Kode",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "name",
                header: "Nama",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "amount",
                header: "Jumlah",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
            {
                accessorFn: (row) => formatRp(row.price),
                header: "Harga",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
            {
                accessorFn: (row) => formatRp(row.sub_total),
                header: "Sub Total",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
        ],
        []
    );

    const totalPrice = subTotalCart?.data;

    const storeForm = useFormik({
        initialValues: cart_dto,
        validationSchema: cart_schema,
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            try {
                await addToCart(values).unwrap();
                setSubmitting(false);
                resetForm();
                setOpenDialog(false);
            } catch (error) {
                if (error.status && error.status === 406) {
                    ConfirmModal.fire({
                        icon: "error",
                        text: "Stok tidak mencukupi!",
                        confirmButtonText: "Oke",
                        confirmButtonColor: "red",
                    });
                    setSubmitting(false);
                    resetForm();
                    setOpenDialog(false);
                }
            }
        },
    });

    const storeFormEdit = useFormik({
        initialValues: cart_edit_dto,
        validationSchema: cart_edit_schema,
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            try {
                await editItem(values).unwrap();
                setSubmitting(false);
                resetForm();
                setOpenDialogEdit(false);
            } catch (error) {
                if (error.status && error.status === 406) {
                    ConfirmModal.fire({
                        icon: "error",
                        text: "Stok tidak mencukupi!",
                        confirmButtonText: "Oke",
                        confirmButtonColor: "red",
                    });
                    setSubmitting(false);
                    resetForm();
                    setOpenDialogEdit(false);
                }
            }
        },
    });

    const storeFormTransaction = useFormik({
        initialValues: transaction_dto,
        validationSchema: transaction_schema,
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            if (values.customer !== "0") {
                try {
                    values.changes =
                        Number(values.paid) - (Number(totalPrice)! + Number(values.shipment));
                    let response = await addTransaction(values).unwrap();
                    setSubmitting(false);
                    resetForm();
                    window.location.href = `transaction/invoice/${response.data}`;
                } catch (error) {
                    if (error.status === 400) {
                        ConfirmModal.fire({
                            icon: "error",
                            text: "Belum ada Produk Terpilih!",
                            confirmButtonText: "Oke",
                            confirmButtonColor: "red",
                        });
                    }
                }
            } else {
                ConfirmModal.fire({
                    icon: "error",
                    text: "Tidak Ada Pelanggan terpilih!",
                    confirmButtonText: "Oke",
                    confirmButtonColor: "red",
                });
            }
        },
    });

    const storeCashhierForm = useFormik({
        initialValues: cashier_dto,
        validationSchema: cashier_schema,
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            if (values.password === values.password_confirmation) {
                try {
                    await editCashier(values).unwrap();
                    setSubmitting(false);
                    resetForm();
                    setOpenProfile(false);
                } catch (error) {
                    console.log(error.status);
                }
            } else {
                alert("Konfirmasi Password tidak sesuai");
            }
        },
    });

    const custForm = useFormik({
        initialValues: customer_dto,
        validationSchema: customer_schema,
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            try {
                await storeCustomer(values).unwrap();
                setSubmitting(false);
                resetForm();
                setOpenDialogCust(false);
            } catch (error) {
                console.log(error);
            }
        },
    });

    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static" sx={{ borderRadius: 2 }}>
                    <Toolbar>
                        <Typography
                            variant="h6"
                            noWrap
                            component="div"
                            sx={{
                                flexGrow: 1,
                                display: { xs: "none", sm: "block" },
                            }}
                        >
                            Kasir | {cashier?.data?.store.name} |{" "}
                            {cashier?.data?.name}
                        </Typography>
                        <Button
                            color="inherit"
                            onClick={() => {
                                cashier_dto.email = cashier?.data?.email!;
                                cashier_dto.name = cashier?.data?.name!;
                                cashier_dto.telp = cashier?.data?.telp!;
                                cashier_dto.address = cashier?.data?.address!;
                                setOpenProfile(true);
                            }}
                        >
                            Profile
                        </Button>
                        <Button
                            color="inherit"
                            onClick={() => {
                                ConfirmModal.fire({
                                    text: `Anda Yakin Log Out?`,
                                    icon: "warning",
                                    showDenyButton: true,
                                    confirmButtonText: "Iya",
                                    confirmButtonColor: "blue",
                                    denyButtonText: `Tidak`,
                                    denyButtonColor: "red",
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        window.location.href = "logout/cashier";
                                    }
                                });
                            }}
                        >
                            Log Out
                        </Button>
                    </Toolbar>
                </AppBar>
            </Box>
            <Grid container spacing={2}>
                <Grid md={6}>
                    <MaterialReactTable
                        muiTablePaperProps={{
                            sx: {
                                borderRadius: 2,
                                padding: 1,
                            },
                        }}
                        localization={{
                            noRecordsToDisplay:
                                "Belum ada produk yang tersedia",
                        }}
                        renderTopToolbarCustomActions={() => (
                            <h3>Daftar Produk</h3>
                        )}
                        columns={columns}
                        data={data?.data ?? []}
                        getRowId={(row) => row.id}
                        state={{
                            isLoading:
                                isLoading ||
                                isFetching ||
                                loadCart ||
                                isStoring ||
                                isRemoving ||
                                isEditing ||
                                isAdding,
                            columnVisibility: { id: false, purchase: false },
                        }}
                        enablePinning
                        initialState={{
                            density: "compact",
                            columnPinning: {
                                right: ["mrt-row-actions"],
                            },
                        }}
                        enableStickyHeader
                        enableStickyFooter
                        enableRowActions
                        positionActionsColumn="last"
                        renderRowActions={({ row }) => (
                            <IconButton
                                color="primary"
                                aria-label="add to shopping cart"
                                onClick={() => {
                                    price_list.price_1 = row.original.price;
                                    price_list.price_2 =
                                        row.original.price_other;
                                    cart_dto.name = row.original.name;
                                    cart_dto.code = row.original.code;
                                    cart_dto.purchase = row.original.purchase;
                                    storeForm.values.price = 0;
                                    setOpenDialog(true);
                                }}
                            >
                                <AddShoppingCartRoundedIcon />
                            </IconButton>
                        )}
                    />
                </Grid>
                <Grid md={6}>
                    <MaterialReactTable
                        muiTablePaperProps={{
                            sx: {
                                borderRadius: 2,
                                padding: 1,
                            },
                        }}
                        localization={{
                            noRecordsToDisplay: "Belum ada produk terpilih",
                        }}
                        renderTopToolbarCustomActions={() => (
                            <h3>Keranjang Belanja</h3>
                        )}
                        columns={columnsCart}
                        data={cart?.data ?? []}
                        getRowId={(row) => row.id}
                        state={{
                            isLoading:
                                isLoading ||
                                isFetching ||
                                loadCart ||
                                isStoring ||
                                isRemoving ||
                                isEditing ||
                                isAdding,
                            columnVisibility: { id: false },
                        }}
                        enablePinning
                        initialState={{
                            density: "compact",
                            columnPinning: {
                                right: ["mrt-row-actions"],
                            },
                        }}
                        enableStickyHeader
                        enableStickyFooter
                        enableRowActions
                        positionActionsColumn="last"
                        renderRowActions={({ row }) => (
                            <>
                                <IconButton
                                    aria-label="edit"
                                    color="info"
                                    onClick={() => {
                                        cart_edit_dto.id = row.id;
                                        cart_edit_dto.amount =
                                            row.original.amount;
                                        setOpenDialogEdit(true);
                                    }}
                                >
                                    <EditRoundedIcon />
                                </IconButton>
                                <IconButton
                                    aria-label="delete"
                                    color="error"
                                    onClick={() => {
                                        ConfirmModal.fire({
                                            text: `Anda Yakin Hapus Produk ${row.original.code} - ${row.original.name} ?`,
                                            icon: "warning",
                                            showDenyButton: true,
                                            confirmButtonText: "Iya",
                                            confirmButtonColor: "blue",
                                            denyButtonText: `Tidak`,
                                            denyButtonColor: "red",
                                        }).then((result) => {
                                            if (result.isConfirmed) {
                                                removes(row.id).then((result) =>
                                                    setOpenAlert(true)
                                                );
                                            }
                                        });
                                    }}
                                >
                                    <DeleteRoundedIcon />
                                </IconButton>
                            </>
                        )}
                    />
                    <Divider sx={{ my: 3 }} />
                    <form onSubmit={storeFormTransaction.handleSubmit}>
                        <Grid container spacing={2}>
                            <Grid md={5}>
                                <Stack spacing={3}>
                                    <Button
                                        variant="contained"
                                        onClick={() => {
                                            customer_dto.id = "";
                                            customer_dto.name = "";
                                            customer_dto.address = "";
                                            customer_dto.telp = "";
                                            customer_dto.store_id = 0;
                                            storeForm.resetForm();
                                            setOpenDialogCust(true);
                                        }}
                                        className="h-100"
                                    >
                                        Tambah Pelanggan
                                    </Button>
                                    <Autocomplete
                                        onChange={(event, customerSelected) => {
                                            storeFormTransaction.values.customer =
                                                customerSelected?.id!;
                                        }}
                                        autoHighlight
                                        id="customer"
                                        getOptionLabel={(option) =>
                                            option.name + " - " + option.address
                                        }
                                        options={customers?.data ?? []}
                                        renderOption={(props, option) => (
                                            <Box
                                                component="li"
                                                {...props}
                                                key={option.id}
                                            >
                                                {option.name} - {option.address}
                                            </Box>
                                        )}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Pilih Pelanggan"
                                            />
                                        )}
                                    />
                                    <TextField
                                        type="text"
                                        id="shipment"
                                        name="shipment"
                                        label="Ongkos Kirim"
                                        variant="outlined"
                                        value={
                                            storeFormTransaction.values.shipment
                                        }
                                        onChange={
                                            storeFormTransaction.handleChange
                                        }
                                        error={
                                            storeFormTransaction.touched
                                                .shipment &&
                                            Boolean(
                                                storeFormTransaction.errors
                                                    .shipment
                                            )
                                        }
                                    />
                                    <TextField
                                        type="text"
                                        id="paid"
                                        name="paid"
                                        label="Nominal Pembayaran"
                                        variant="outlined"
                                        value={storeFormTransaction.values.paid}
                                        onChange={
                                            storeFormTransaction.handleChange
                                        }
                                        error={
                                            storeFormTransaction.touched.paid &&
                                            Boolean(
                                                storeFormTransaction.errors.paid
                                            )
                                        }
                                    />
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        color="success"
                                    >
                                        Submit
                                    </Button>
                                </Stack>
                            </Grid>
                            <Grid md={7}>
                                <table
                                    style={{ width: "100%" }}
                                    className="summary-price"
                                >
                                    <tbody>
                                        <tr>
                                            <td>Total</td>
                                            <td>:</td>
                                            <td>
                                                {formatRp(
                                                    Number(totalPrice) ?? 0
                                                )}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Ongkos Kirim</td>
                                            <td>:</td>
                                            <td>
                                                {formatRp(
                                                    Number(
                                                        storeFormTransaction
                                                            .values.shipment
                                                    ) ?? 0
                                                )}
                                            </td>
                                        </tr>
                                        <tr className="grand-total">
                                            <td>Total NET</td>
                                            <td>:</td>
                                            <td>
                                                {formatRp(
                                                    (Number(totalPrice) ?? 0) +
                                                        Number(
                                                            storeFormTransaction
                                                                .values.shipment
                                                        )
                                                )}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Pembayaran</td>
                                            <td>:</td>
                                            <td>
                                                {formatRp(
                                                    Number(
                                                        storeFormTransaction
                                                            .values.paid
                                                    ) ?? 0
                                                )}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Kembalian</td>
                                            <td>:</td>
                                            <td>
                                                {formatRp(
                                                    Number(
                                                        storeFormTransaction
                                                            .values.paid
                                                    ) -
                                                        (Number(totalPrice) +
                                                            Number(
                                                                storeFormTransaction
                                                                    .values
                                                                    .shipment
                                                            ))
                                                )}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </Grid>
                        </Grid>
                    </form>
                </Grid>
            </Grid>
            <Dialog
                open={openDialog}
                onClose={() => {
                    setOpenDialog(false);
                }}
                aria-labelledby="payment-dialog"
                fullWidth={true}
                maxWidth="sm"
                keepMounted
            >
                <DialogTitle id="payment-dialog">{"Pilih Harga"}</DialogTitle>
                <DialogContent dividers>
                    <form onSubmit={storeForm.handleSubmit}>
                        <Stack spacing={2}>
                            <TextField
                                type="text"
                                id="amount"
                                name="amount"
                                label="Jumlah"
                                variant="outlined"
                                value={storeForm.values.amount}
                                onChange={storeForm.handleChange}
                                error={
                                    storeForm.touched.amount &&
                                    Boolean(storeForm.errors.amount)
                                }
                            />
                            <Grid container spacing={2}>
                                <Grid md={6}>
                                    <Button
                                        type="submit"
                                        onClick={() => {
                                            storeForm.values.price =
                                                price_list.price_1;
                                        }}
                                        variant="contained"
                                        size="large"
                                        color="success"
                                        fullWidth={true}
                                    >
                                        Harga 1 (
                                        {price_list.price_1.toLocaleString(
                                            "id-ID",
                                            {
                                                style: "currency",
                                                currency: "IDR",
                                                minimumFractionDigits: 0,
                                                maximumFractionDigits: 3,
                                            }
                                        )}
                                        )
                                    </Button>
                                </Grid>
                                <Grid md={6}>
                                    <Button
                                        type="submit"
                                        onClick={() => {
                                            storeForm.values.price =
                                                price_list.price_2;
                                        }}
                                        variant="contained"
                                        size="large"
                                        color="primary"
                                        fullWidth={true}
                                    >
                                        Harga 2 (
                                        {price_list.price_2.toLocaleString(
                                            "id-ID",
                                            {
                                                style: "currency",
                                                currency: "IDR",
                                                minimumFractionDigits: 0,
                                                maximumFractionDigits: 3,
                                            }
                                        )}
                                        )
                                    </Button>
                                </Grid>
                            </Grid>
                            <Divider />
                            <TextField
                                type="text"
                                id="price"
                                name="price"
                                label="Harga Custom"
                                variant="outlined"
                                value={storeForm.values.price}
                                onChange={storeForm.handleChange}
                                error={
                                    storeForm.touched.price &&
                                    Boolean(storeForm.errors.price)
                                }
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                color="warning"
                            >
                                Harga Custom
                            </Button>
                        </Stack>
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Batal</Button>
                </DialogActions>
            </Dialog>
            <Dialog
                open={openDialogEdit}
                onClose={() => {
                    setOpenDialogEdit(false);
                }}
                fullWidth={true}
                maxWidth="xs"
                aria-labelledby="payment-dialog-edit"
                keepMounted
            >
                <DialogTitle id="payment-dialog-edit">
                    {"Edit Jumlah"}
                </DialogTitle>
                <DialogContent dividers>
                    <form onSubmit={storeFormEdit.handleSubmit}>
                        <Stack spacing={2}>
                            <TextField
                                type="text"
                                id="amountEdit"
                                name="amount"
                                label="Jumlah"
                                variant="outlined"
                                value={storeFormEdit.values.amount}
                                onChange={storeFormEdit.handleChange}
                                error={
                                    storeFormEdit.touched.amount &&
                                    Boolean(storeFormEdit.errors.amount)
                                }
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                color="info"
                            >
                                Update
                            </Button>
                        </Stack>
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialogEdit(false)}>
                        Batal
                    </Button>
                </DialogActions>
            </Dialog>
            <Dialog
                open={openProfile}
                onClose={() => {
                    setOpenProfile(false);
                }}
                fullWidth={true}
                maxWidth="xs"
                aria-labelledby="profile-edit"
                keepMounted
            >
                <DialogTitle id="profile-edit">{"Profile"}</DialogTitle>
                <DialogContent dividers>
                    <form onSubmit={storeCashhierForm.handleSubmit}>
                        <Stack spacing={2}>
                            <TextField
                                type="email"
                                id="email"
                                name="email"
                                label="Email"
                                variant="outlined"
                                value={storeCashhierForm.values.email}
                                onChange={storeCashhierForm.handleChange}
                                error={
                                    storeCashhierForm.touched.email &&
                                    Boolean(storeCashhierForm.errors.email)
                                }
                            />
                            <TextField
                                type="text"
                                id="name"
                                name="name"
                                label="Nama"
                                variant="outlined"
                                value={storeCashhierForm.values.name}
                                onChange={storeCashhierForm.handleChange}
                                error={
                                    storeCashhierForm.touched.name &&
                                    Boolean(storeCashhierForm.errors.name)
                                }
                            />
                            <TextField
                                type="telp"
                                id="telp"
                                name="telp"
                                label="No. Telp"
                                variant="outlined"
                                value={storeCashhierForm.values.telp}
                                onChange={storeCashhierForm.handleChange}
                                error={
                                    storeCashhierForm.touched.telp &&
                                    Boolean(storeCashhierForm.errors.telp)
                                }
                            />
                            <TextField
                                type="text"
                                id="address"
                                name="address"
                                label="Alamat"
                                variant="outlined"
                                value={storeCashhierForm.values.address}
                                onChange={storeCashhierForm.handleChange}
                                error={
                                    storeCashhierForm.touched.address &&
                                    Boolean(storeCashhierForm.errors.address)
                                }
                            />
                            <TextField
                                type="password"
                                id="password"
                                name="password"
                                label="Password"
                                variant="outlined"
                                value={storeCashhierForm.values.password}
                                onChange={storeCashhierForm.handleChange}
                                error={
                                    storeCashhierForm.touched.password &&
                                    Boolean(storeCashhierForm.errors.password)
                                }
                            />
                            <TextField
                                type="password"
                                id="password_confirmation"
                                name="password_confirmation"
                                label="Konfirmasi Password"
                                variant="outlined"
                                value={
                                    storeCashhierForm.values
                                        .password_confirmation
                                }
                                onChange={storeCashhierForm.handleChange}
                                error={
                                    storeCashhierForm.touched
                                        .password_confirmation &&
                                    Boolean(
                                        storeCashhierForm.errors
                                            .password_confirmation
                                    )
                                }
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                color="warning"
                            >
                                Update
                            </Button>
                        </Stack>
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenProfile(false)}>Batal</Button>
                </DialogActions>
            </Dialog>
            <Dialog
                open={openDialogCust}
                onClose={() => setOpenDialogCust(false)}
                keepMounted
                fullWidth={true}
                maxWidth="xs"
            >
                <AppBar sx={{ position: "relative" }}>
                    <Toolbar>
                        <Typography
                            sx={{ ml: 2, flex: 1 }}
                            variant="h6"
                            component="div"
                        >
                            Tambah Pelanggan
                        </Typography>
                        <IconButton
                            edge="start"
                            color="inherit"
                            onClick={() => setOpenDialogCust(false)}
                            aria-label="close"
                        ></IconButton>
                    </Toolbar>
                </AppBar>
                <Box sx={{ py: 5, px: 10 }}>
                    <form onSubmit={custForm.handleSubmit}>
                        <Stack spacing={3}>
                            <TextField
                                type="text"
                                id="name"
                                name="name"
                                label="Nama"
                                variant="outlined"
                                value={custForm.values.name}
                                onChange={custForm.handleChange}
                                error={
                                    custForm.touched.name &&
                                    Boolean(custForm.errors.name)
                                }
                            />
                            <TextField
                                type="text"
                                id="address"
                                name="address"
                                label="Alamat"
                                variant="outlined"
                                value={custForm.values.address}
                                onChange={custForm.handleChange}
                                error={
                                    custForm.touched.address &&
                                    Boolean(custForm.errors.address)
                                }
                            />
                            <TextField
                                type="text"
                                id="telp"
                                name="telp"
                                label="No. HP"
                                variant="outlined"
                                value={custForm.values.telp}
                                onChange={custForm.handleChange}
                                error={
                                    custForm.touched.telp &&
                                    Boolean(custForm.errors.telp)
                                }
                            />
                            <Button
                                color="primary"
                                variant="contained"
                                type="submit"
                            >
                                Simpan
                            </Button>
                        </Stack>
                    </form>
                </Box>
            </Dialog>
            <Snackbar
                open={openAlert}
                autoHideDuration={1000}
                onClose={() => setOpenAlert(false)}
                message="Berhasil Dihapus"
                key={"top" + "right"}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <Alert severity="success">Berhasil Dihapus</Alert>
            </Snackbar>
        </>
    );
};

export default memo(CashierStore);
