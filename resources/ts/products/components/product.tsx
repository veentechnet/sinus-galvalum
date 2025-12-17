import React, { useMemo, useState, memo } from "react";

//Component
import MaterialReactTable, { MRT_ColumnDef } from "material-react-table";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Grid from "@mui/material/Unstable_Grid2";
import DeleteSweepRoundedIcon from "@mui/icons-material/DeleteSweepRounded";
import Stack from "@mui/material/Stack";
import DriveFileRenameOutlineRoundedIcon from "@mui/icons-material/DriveFileRenameOutlineRounded";

//Dependency
import {
    useDeleteMutation,
    useEditMutation,
    useGetQuery,
    useStoreMutation,
} from "../api.product";
import { product_response } from "../interface.product";
import { useGetStoresQuery } from "../../stores/api.store";
import { TransitionUp } from "../../components/transition-up";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { formatRp, getCookie } from "../../util/cookies";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

interface product_input {
    id: string;
    code: string;
    name: string;
    quantity: number;
    purchase: number;
    price: number;
    price_other: number;
    store_id: number;
}

const Product = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");
    const [rowSelection, setRowSelection] = useState({});
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [dialogTitle, setdialogTitle] = useState<string>("Tambah Produk");

    const { data, isLoading, isFetching } = useGetQuery(selectedStore);
    const { data: stores } = useGetStoresQuery();

    const [storeProduct, { isLoading: isStoring }] = useStoreMutation();
    const [editProduct, { isLoading: isEditing }] = useEditMutation();
    const [removes, { isLoading: isRemoving }] = useDeleteMutation();

    const totalStockValue = useMemo(
        () =>
            data?.data?.reduce(
                (acc, curr) => (acc + curr.purchase * curr.quantity) as number,
                0
            ),
        [data?.data]
    );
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
            {
                accessorFn: (row) => formatRp(row.purchase * row.quantity),
                header: "Harga Stok",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
            },
            {
                accessorKey: "store.name",
                header: "Toko",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "user.name",
                header: "Admin",
                filterFn: "contains",
                enableClickToCopy: true,
            },
        ],
        []
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        control,
        reset,
    } = useForm<product_input>();
    const onSubmit: SubmitHandler<product_input> = async (data) => {
        try {
            if (dialogTitle === "Tambah Produk") {
                await storeProduct(data).unwrap();
            } else {
                await editProduct(data).unwrap();
            }
            reset();
            setOpenDialog(false);
        } catch (error) {
            alert(
                "Terjadi Kesalahan! Silahkan Cek Kembali Data yang Anda Inputkan!"
            );
        }
    };

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Data Produk
            </Typography>
            <br />
            <Typography className="text-reg">
                Total Harga Stok:
                {data &&
                    Number(totalStockValue)?.toLocaleString("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 3,
                    })}
            </Typography>
            <br />
            <Grid container spacing={2}>
                <Grid md={2} xs={12}>
                    <Autocomplete
                        onChange={(event, storeIDSelected) => {
                            typeof storeIDSelected?.id === "undefined"
                                ? setSelectedStore("")
                                : setSelectedStore(String(storeIDSelected?.id));
                        }}
                        autoHighlight
                        id="store-list"
                        getOptionLabel={(option) => option.name}
                        options={stores?.data ?? []}
                        renderOption={(props, option) => (
                            <Box component="li" {...props}>
                                {option.name}
                            </Box>
                        )}
                        renderInput={(params) => (
                            <TextField {...params} label="Pilih Toko" />
                        )}
                    />
                </Grid>
                {getCookie("access_role") === "1" && (
                    <Grid md={2} xs={12}>
                        <Button
                            variant="contained"
                            onClick={() => {
                                reset();
                                setValue("quantity", 0);
                                setValue("purchase", 0);
                                setValue("price", 0);
                                setValue("price_other", 0);
                                setValue("store_id", 0);
                                setOpenDialog(true);
                                setdialogTitle("Tambah Produk");
                            }}
                            className="h-100"
                        >
                            Tambah Produk
                        </Button>
                    </Grid>
                )}
            </Grid>
            <br />
            <MaterialReactTable
                muiTablePaperProps={{
                    sx: {
                        borderRadius: 4,
                        padding: 2,
                    },
                }}
                columns={columns}
                data={data?.data ?? []}
                getRowId={(row) => row.id}
                enableRowSelection
                onRowSelectionChange={setRowSelection}
                state={{
                    isLoading:
                        isLoading ||
                        isRemoving ||
                        isFetching ||
                        isStoring ||
                        isEditing,
                    rowSelection,
                    columnVisibility: { id: false },
                }}
                enablePinning
                initialState={{
                    density: "compact",
                }}
                enableStickyHeader
                enableStickyFooter
                selectAllMode="all"
                renderTopToolbarCustomActions={({ table }) => {
                    return (
                        <>
                            {getCookie("access_role") === "1" && (
                                <Button
                                    color="error"
                                    disabled={
                                        table.getSelectedRowModel().flatRows
                                            .length === 0
                                    }
                                    onClick={() => {
                                        ConfirmModal.fire({
                                            text: `Anda Yakin Hapus Produk?`,
                                            icon: "warning",
                                            showDenyButton: true,
                                            confirmButtonText: "Iya",
                                            confirmButtonColor: "red",
                                            denyButtonText: `Tidak`,
                                            denyButtonColor: "blue",
                                        }).then((result) => {
                                            if (result.isConfirmed) {
                                                removes(
                                                    Object.keys(rowSelection)
                                                );
                                            }
                                        });
                                    }}
                                    variant="contained"
                                >
                                    <DeleteSweepRoundedIcon />
                                </Button>
                            )}
                        </>
                    );
                }}
                enableRowActions
                positionActionsColumn="last"
                renderRowActions={({ row }) => (
                    <>
                        {getCookie("access_role") === "1" && (
                            <Button
                                onClick={() => {
                                    reset();
                                    setValue("id", row.original.id);
                                    setValue("code", row.original.code);
                                    setValue("name", row.original.name);
                                    setValue("quantity", row.original.quantity);
                                    setValue("purchase", row.original.purchase);
                                    setValue("price", row.original.price);
                                    setValue(
                                        "price_other",
                                        row.original.price_other
                                    );
                                    setValue("store_id", row.original.store_id);
                                    setdialogTitle("Edit Produk");
                                    setOpenDialog(true);
                                }}
                            >
                                <DriveFileRenameOutlineRoundedIcon color="warning" />
                            </Button>
                        )}
                    </>
                )}
            />
            <Dialog
                fullScreen
                open={openDialog}
                onClose={() => setOpenDialog(false)}
                TransitionComponent={TransitionUp}
            >
                <AppBar sx={{ position: "relative" }}>
                    <Toolbar>
                        <Typography
                            sx={{ ml: 2, flex: 1 }}
                            variant="h6"
                            component="div"
                        >
                            {dialogTitle}
                        </Typography>
                        <IconButton
                            edge="start"
                            color="inherit"
                            onClick={() => setOpenDialog(false)}
                            aria-label="close"
                        >
                            <CloseIcon />
                        </IconButton>
                    </Toolbar>
                </AppBar>
                <Box sx={{ py: 5, px: 10 }}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Stack spacing={3}>
                            <TextField
                                type="text"
                                id="code"
                                label="Kode"
                                variant="outlined"
                                error={errors.code ? true : false}
                                {...register("code", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="name"
                                label="Nama"
                                variant="outlined"
                                error={errors.name ? true : false}
                                {...register("name", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="quantity"
                                label="Stok"
                                variant="outlined"
                                error={errors.quantity ? true : false}
                                {...register("quantity", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="purchase"
                                label="Harga Beli"
                                variant="outlined"
                                error={errors.purchase ? true : false}
                                {...register("purchase", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="price"
                                label="Harga Jual 1"
                                variant="outlined"
                                error={errors.price ? true : false}
                                {...register("price", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="price_other"
                                label="Harga Jual 2"
                                variant="outlined"
                                error={errors.price_other ? true : false}
                                {...register("price_other", {
                                    required: true,
                                })}
                            />
                            <Controller
                                name="store_id"
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <Select
                                        onChange={onChange as any}
                                        value={value}
                                    >
                                        <MenuItem value={0} disabled>
                                            Pilih Toko
                                        </MenuItem>
                                        {stores?.data.map((store) => (
                                            <MenuItem
                                                value={store.id}
                                                key={store.id}
                                            >
                                                {store.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                )}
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
        </Appbar>
    );
};

export default memo(Product);
