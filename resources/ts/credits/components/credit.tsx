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
    useDeleteCreditMutation,
    useEditCreditMutation,
    useGetCreditsQuery,
    useGetTotalCreditsQuery,
    useStoreCreditMutation,
} from "../api.credit";
import { credit_response } from "../interface.credit";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { formatRp, getCookie } from "../../util/cookies";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

interface credit_input {
    id: string;
    name: string;
    debt: number;
    credit: number;
    desc: string;
    store_id: number;
}

const Credit = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");
    const [rowSelection, setRowSelection] = useState({});
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [dialogTitle, setdialogTitle] = useState<string>(
        "Tambah Hutang/Piutang"
    );

    const { data, isLoading, isFetching } = useGetCreditsQuery(selectedStore);
    const { data: value, isLoading: loadValue } =
        useGetTotalCreditsQuery(selectedStore);
    const { data: stores } = useGetStoresQuery();

    const [storeCredit, { isLoading: isStoring }] = useStoreCreditMutation();
    const [editCredit, { isLoading: isEditing }] = useEditCreditMutation();
    const [removes, { isLoading: isRemoving }] = useDeleteCreditMutation();

    const totalDebt = useMemo(
        () => data?.data?.reduce((acc, curr) => (acc + curr.debt) as number, 0),
        [data?.data]
    );
    const totalCredit = useMemo(
        () =>
            data?.data?.reduce((acc, curr) => (acc + curr.credit) as number, 0),
        [data?.data]
    );
    const columns = useMemo<MRT_ColumnDef<credit_response>[]>(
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
                accessorFn: (row) => formatRp(row.debt),
                header: "Hutang",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
                muiTableFooterCellProps: {
                    align: "right",
                },
                aggregationFn: "sum",
            },
            {
                accessorFn: (row) => formatRp(row.credit),
                header: "Piutang",
                filterFn: "contains",
                muiTableHeadCellProps: {
                    align: "right",
                },
                muiTableBodyCellProps: {
                    align: "right",
                },
                muiTableFooterCellProps: {
                    align: "right",
                },
                aggregationFn: "sum",
            },
            {
                accessorKey: "desc",
                header: "Keterangan",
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
        [totalDebt, totalCredit]
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        control,
        reset,
    } = useForm<credit_input>();
    const onSubmit: SubmitHandler<credit_input> = async (data) => {
        try {
            if (dialogTitle === "Tambah Hutang/Piutang") {
                await storeCredit(data).unwrap();
            } else {
                await editCredit(data).unwrap();
            }
            reset();
            setOpenDialog(false);
        } catch (error) {
            alert(`Error: ${error.status}`);
        }
    };

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Data Hutang/Piutang
            </Typography>
            <Typography className="text-reg">
                Total Hutang : {loadValue && "Loading"}
                {Number(value?.data?.total_debt)?.toLocaleString("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 3,
                })}
            </Typography>
            <Typography className="text-reg">
                Total Piutang : {loadValue && "Loading"}
                {Number(value?.data?.total_credit)?.toLocaleString("id-ID", {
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
                                setValue("store_id", 0);
                                setOpenDialog(true);
                                setdialogTitle("Tambah Hutang/Piutang");
                            }}
                            className="h-100"
                        >
                            Tambah Hutang/Piutang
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
                                            text: `Anda Yakin Hapus Hutang/Piutang?`,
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
                                    setValue("debt", row.original.debt);
                                    setValue("credit", row.original.credit);
                                    setValue("desc", row.original.desc);
                                    setValue("store_id", row.original.store_id);
                                    setdialogTitle("Edit Hutang/Piutang");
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
                                id="debt"
                                label="Hutang"
                                variant="outlined"
                                error={errors.debt ? true : false}
                                {...register("debt", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="credit"
                                label="Piutang"
                                variant="outlined"
                                error={errors.credit ? true : false}
                                {...register("credit", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="desc"
                                label="Keterangan"
                                variant="outlined"
                                error={errors.desc ? true : false}
                                {...register("desc", {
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

export default memo(Credit);
