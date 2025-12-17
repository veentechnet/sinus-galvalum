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
import PriceChangeRoundedIcon from "@mui/icons-material/PriceChangeRounded";

//Dependency
import { TransitionUp } from "../../components/transition-up";
import { useGetStoresQuery } from "../../stores/api.store";
import {
    useDeleteProjectExpenseMutation,
    useDeleteProjectsMutation,
    useEditProjectMutation,
    useGetProjectExpensesQuery,
    useGetProjectExpensesTotalQuery,
    useGetProjectsQuery,
    useStoreProjectExpenseMutation,
    useStoreProjectMutation,
} from "../api.project";
import {
    project_expense_response,
    project_response,
} from "../interface.project";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { formatRp, getCookie } from "../../util/cookies";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

interface project_input {
    id: string;
    number: number;
    name: string;
    address: string;
    type: string;
    size: string;
    value: number;
    store_id: number;
}

interface project_expenses_input {
    desc: string;
    quantity: number;
    price: number;
    store_id: number;
    project_id: string;
}

const Project = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");
    const [selectedProject, setSelectedProject] = useState<string>("0");
    const [rowSelection, setRowSelection] = useState({});
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [openExpenseDialog, setOpenExpenseDialog] = useState<boolean>(false);
    const [dialogTitle, setdialogTitle] = useState<string>("Tambah Proyek");
    const [projectValue, setProjectValue] = useState<number>(0);

    const { data, isLoading, isFetching } = useGetProjectsQuery(selectedStore);
    const {
        data: projectExpenses,
        isLoading: isLoadExpense,
        isFetching: isFetchExpense,
    } = useGetProjectExpensesQuery(selectedProject);
    const { data: dataExpenses } =
        useGetProjectExpensesTotalQuery(selectedProject);
    const { data: stores } = useGetStoresQuery();

    const [storeProject, { isLoading: isStoring }] = useStoreProjectMutation();
    const [editProject, { isLoading: isEditing }] = useEditProjectMutation();
    const [removes, { isLoading: isRemoving }] = useDeleteProjectsMutation();
    const [storeProjectExpense, { isLoading: isStoringExpense }] =
        useStoreProjectExpenseMutation();
    const [removeExpense, { isLoading: isRemovingExpense }] =
        useDeleteProjectExpenseMutation();

    const totalValue = useMemo(
        () =>
            data?.data?.reduce((acc, curr) => (acc + curr.value) as number, 0),
        [data?.data]
    );
    const columns = useMemo<MRT_ColumnDef<project_response>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
                enableColumnFilter: false,
            },
            {
                accessorKey: "number",
                header: "Ke-",
                filterFn: "contains",
                size: 60,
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
            },
            {
                accessorKey: "type",
                header: "Jenis",
                filterFn: "contains",
            },
            {
                accessorKey: "size",
                header: "Luas",
                filterFn: "contains",
            },
            {
                accessorFn: (row) => formatRp(row.value),
                header: "Nilai",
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
        [totalValue]
    );
    const totalPriceExpense = useMemo(
        () =>
            projectExpenses?.data?.reduce(
                (acc, curr) => (acc + curr.price) as number,
                0
            ),
        [projectExpenses?.data]
    );
    const columnsExpense = useMemo<MRT_ColumnDef<project_expense_response>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
                enableColumnFilter: false,
            },
            {
                accessorKey: "quantity",
                header: "Jumlah",
                filterFn: "contains",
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
                muiTableFooterCellProps: {
                    align: "right",
                },
            },
            {
                accessorKey: "desc",
                header: "Keterangan",
                filterFn: "contains",
                enableClickToCopy: true,
            },
        ],
        [totalPriceExpense]
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        control,
        reset,
    } = useForm<project_input>();
    const onSubmit: SubmitHandler<project_input> = async (data) => {
        try {
            if (dialogTitle === "Tambah Proyek") {
                await storeProject(data).unwrap();
            } else {
                await editProject(data).unwrap();
            }
            reset();
            setOpenDialog(false);
        } catch (error) {
            alert(`Error: ${error.status}`);
        }
    };

    const {
        register: registerExpense,
        handleSubmit: handleSubmitExpense,
        formState: { errors: errorsExpense },
        setValue: setValueExpense,
        reset: resetExpense,
        resetField,
    } = useForm<project_expenses_input>();
    const onSubmitExpense: SubmitHandler<project_expenses_input> = async (
        data
    ) => {
        try {
            await storeProjectExpense(data).unwrap();
        } catch (error) {
            alert(`Error: ${error.status}`);
        } finally {
            resetField("desc");
            resetField("quantity");
            resetField("price");
        }
    };

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Data Proyek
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
                                setValue("number", 0);
                                setValue("value", 0);
                                setValue("store_id", 0);
                                setdialogTitle("Tambah Proyek");
                                setOpenDialog(true);
                            }}
                            className="h-100"
                        >
                            Tambah Proyek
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
                                            text: `Anda Yakin Hapus Proyek?`,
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
                                    setValue("number", row.original.number);
                                    setValue("name", row.original.name);
                                    setValue("address", row.original.address);
                                    setValue("type", row.original.type);
                                    setValue("size", row.original.size);
                                    setValue("value", row.original.value);
                                    setValue("store_id", row.original.store_id);
                                    setdialogTitle("Edit Proyek");
                                    setOpenDialog(true);
                                }}
                            >
                                <DriveFileRenameOutlineRoundedIcon color="warning" />
                            </Button>
                        )}
                        <Button
                            onClick={() => {
                                resetExpense();
                                setValueExpense(
                                    "store_id",
                                    row.original.store_id
                                );
                                setValueExpense("project_id", row.id);
                                setOpenExpenseDialog(true);
                                setSelectedProject(row.id);
                                setProjectValue(row.original.value);
                            }}
                        >
                            <PriceChangeRoundedIcon color="error" />
                        </Button>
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
                                id="number"
                                label="Ke-"
                                variant="outlined"
                                error={errors.number ? true : false}
                                {...register("number", {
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
                                id="type"
                                label="Jenis"
                                variant="outlined"
                                error={errors.type ? true : false}
                                {...register("type", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="size"
                                label="Luas"
                                variant="outlined"
                                error={errors.size ? true : false}
                                {...register("size", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="value"
                                label="Nilai"
                                variant="outlined"
                                error={errors.value ? true : false}
                                {...register("value", {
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
            <Dialog
                fullScreen
                open={openExpenseDialog}
                onClose={() => setOpenExpenseDialog(false)}
                TransitionComponent={TransitionUp}
            >
                <AppBar sx={{ position: "relative" }}>
                    <Toolbar>
                        <Typography
                            sx={{ ml: 2, flex: 1 }}
                            variant="h6"
                            component="div"
                        >
                            Pengeluaran
                        </Typography>
                        <IconButton
                            edge="start"
                            color="inherit"
                            onClick={() => setOpenExpenseDialog(false)}
                            aria-label="close"
                        >
                            <CloseIcon />
                        </IconButton>
                    </Toolbar>
                </AppBar>
                <Box sx={{ py: 5, px: 10 }}>
                    {getCookie("access_role") === "1" && (
                        <>
                            <form
                                onSubmit={handleSubmitExpense(onSubmitExpense)}
                            >
                                <Stack spacing={3}>
                                    <TextField
                                        type="text"
                                        id="quantity"
                                        label="Jumlah"
                                        variant="outlined"
                                        error={
                                            errorsExpense.quantity
                                                ? true
                                                : false
                                        }
                                        {...registerExpense("quantity", {
                                            required: true,
                                        })}
                                    />
                                    <TextField
                                        type="text"
                                        id="price"
                                        label="Harga"
                                        variant="outlined"
                                        error={
                                            errorsExpense.price ? true : false
                                        }
                                        {...registerExpense("price", {
                                            required: true,
                                        })}
                                    />
                                    <TextField
                                        multiline
                                        type="text"
                                        id="desc"
                                        label="Keterangan"
                                        variant="outlined"
                                        error={
                                            errorsExpense.desc ? true : false
                                        }
                                        {...registerExpense("desc", {
                                            required: true,
                                        })}
                                    />
                                    <Button
                                        color="primary"
                                        variant="contained"
                                        type="submit"
                                    >
                                        Tambah
                                    </Button>
                                </Stack>
                            </form>
                            <br />
                        </>
                    )}
                    <h3>
                        Nilai Proyek:{" "}
                        {Number(projectValue).toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </h3>
                    <h3>
                        Sisa/Hasil:{" "}
                        {Number(dataExpenses?.data).toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </h3>
                    <MaterialReactTable
                        columns={columnsExpense}
                        data={projectExpenses?.data ?? []}
                        getRowId={(row) => row.id}
                        state={{
                            isLoading:
                                isLoadExpense ||
                                isStoringExpense ||
                                isFetchExpense ||
                                isRemovingExpense,
                            columnVisibility: { id: false },
                        }}
                        initialState={{
                            density: "compact",
                        }}
                        enableStickyHeader
                        enableStickyFooter
                        enableRowActions
                        positionActionsColumn="last"
                        renderRowActions={({ row }) => (
                            <>
                                {getCookie("access_role") === "1" && (
                                    <Button
                                        onClick={() => {
                                            removeExpense(row.id);
                                        }}
                                    >
                                        Hapus
                                    </Button>
                                )}
                            </>
                        )}
                    />
                </Box>
            </Dialog>
        </Appbar>
    );
};

export default memo(Project);
