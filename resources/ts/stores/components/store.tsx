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
import Grid from "@mui/material/Unstable_Grid2";
import DeleteSweepRoundedIcon from "@mui/icons-material/DeleteSweepRounded";
import Stack from "@mui/material/Stack";
import DriveFileRenameOutlineRoundedIcon from "@mui/icons-material/DriveFileRenameOutlineRounded";

//Dependency
import {
    useDeleteStoreMutation,
    useEditStoreMutation,
    useGetStoresQuery,
    useStoreStoreMutation,
} from "../../stores/api.store";
import { TransitionUp } from "../../components/transition-up";
import { store_response } from "../interface.store";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { formatRp, getCookie } from "../../util/cookies";
import { useForm, SubmitHandler } from "react-hook-form";

interface store_input {
    id: string;
    name: string;
    address: string;
    capital: number;
}

const Store = () => {
    const [rowSelection, setRowSelection] = useState({});
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [dialogTitle, setdialogTitle] = useState<string>("Tambah Toko");

    const { data, isLoading, isFetching } = useGetStoresQuery();

    const [storeStore, { isLoading: isStoring }] = useStoreStoreMutation();
    const [editStore, { isLoading: isEditing }] = useEditStoreMutation();
    const [removes, { isLoading: isRemoving }] = useDeleteStoreMutation();

    const columns = useMemo<MRT_ColumnDef<store_response>[]>(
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
                accessorKey: "address",
                header: "Alamat",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorFn: (row) => formatRp(row.asset.modal),
                header: "Modal",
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

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<store_input>();
    const onSubmit: SubmitHandler<store_input> = async (data) => {
        try {
            if (dialogTitle === "Tambah Toko") {
                await storeStore(data).unwrap();
            } else {
                await editStore(data).unwrap();
            }
            reset();
            setOpenDialog(false);
        } catch (error) {
            console.log(error.status);
        }
    };

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Data Toko
            </Typography>
            <br />
            <>
                {getCookie("access_role") === "1" && (
                    <>
                        <Button
                            variant="contained"
                            onClick={() => {
                                reset();
                                setValue("capital", 0);
                                setOpenDialog(true);
                                setdialogTitle("Tambah Toko");
                            }}
                        >
                            Tambah Toko
                        </Button>
                        <br />
                    </>
                )}
            </>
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
                                            text: `Anda Yakin Hapus Toko?`,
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
                                    setValue("name", row.original.name);
                                    setValue("address", row.original.address);
                                    setValue(
                                        "capital",
                                        row.original.asset.modal
                                    );
                                    setdialogTitle("Edit Toko");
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
                                id="address"
                                label="Alamat"
                                variant="outlined"
                                error={errors.address ? true : false}
                                {...register("address", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="capital"
                                label="Modal"
                                variant="outlined"
                                error={errors.capital ? true : false}
                                {...register("capital", {
                                    required: true,
                                })}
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

export default memo(Store);
