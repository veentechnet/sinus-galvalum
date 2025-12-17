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
import { useGetStoresQuery } from "../../stores/api.store";
import { TransitionUp } from "../../components/transition-up";
import {
    useDeleteCashierMutation,
    useEditCashierMutation,
    useGetCashiersQuery,
    useStoreCashierMutation,
} from "../api.cashier";
import { cashier_response } from "../interface.cashier";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { getCookie } from "../../util/cookies";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

interface cashier_input {
    id: string;
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    telp: string;
    address: string;
    store_id: number;
}

const Cashier = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");
    const [rowSelection, setRowSelection] = useState({});
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [dialogTitle, setdialogTitle] = useState<string>("Tambah Kasir");

    const { data, isLoading, isFetching } = useGetCashiersQuery(selectedStore);
    const { data: stores } = useGetStoresQuery();

    const [storeCashier, { isLoading: isStoring }] = useStoreCashierMutation();
    const [editCashier, { isLoading: isEditing }] = useEditCashierMutation();
    const [removes, { isLoading: isRemoving }] = useDeleteCashierMutation();

    const columns = useMemo<MRT_ColumnDef<cashier_response>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
                enableColumnFilter: false,
            },
            {
                accessorKey: "name",
                header: "Nama",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "email",
                header: "Email",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "telp",
                header: "No. Telp",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "address",
                header: "Alamat",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "store.name",
                header: "Toko",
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
    } = useForm<cashier_input>();
    const onSubmit: SubmitHandler<cashier_input> = async (data) => {
        if (data.password === data.password_confirmation) {
            try {
                if (dialogTitle === "Tambah Kasir") {
                    await storeCashier(data).unwrap();
                } else {
                    await editCashier(data).unwrap();
                }
                reset();
                setOpenDialog(false);
            } catch (error) {
                console.log(error.status);
            }
        } else {
            alert("Konfirmasi Password tidak sesuai");
        }
    };

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Data Kasir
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
                                setValue("store_id", 0);
                                setOpenDialog(true);
                                setdialogTitle("Tambah Kasir");
                            }}
                            className="h-100 w-100"
                        >
                            Tambah Kasir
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
                                            text: `Anda Yakin Hapus Kasir?`,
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
                                    setValue("email", row.original.email);
                                    setValue("name", row.original.name);
                                    setValue("telp", row.original.telp);
                                    setValue("address", row.original.address);
                                    setValue("store_id", row.original.store_id);
                                    setdialogTitle("Edit Kasir");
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
                                type="email"
                                id="email"
                                label="Email"
                                variant="outlined"
                                error={errors.email ? true : false}
                                {...register("email", {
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
                                type="telp"
                                id="telp"
                                label="No. Telp"
                                variant="outlined"
                                error={errors.telp ? true : false}
                                {...register("telp", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="address"
                                label="Alamat"
                                variant="outlined"
                                error={errors.address ? true : false}
                                {...register("address", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="password"
                                id="password"
                                label="Password"
                                variant="outlined"
                                error={errors.password ? true : false}
                                {...register("password", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="password"
                                id="password_confirmation"
                                label="Konfirmasi Password"
                                variant="outlined"
                                error={
                                    errors.password_confirmation ? true : false
                                }
                                {...register("password_confirmation", {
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

export default memo(Cashier);
