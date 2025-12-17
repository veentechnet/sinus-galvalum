import React, { useMemo, useState, memo } from "react";

//Component
import MaterialReactTable, { MRT_ColumnDef } from "material-react-table";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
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
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

//Dependency
import { useGetStoresQuery } from "../../stores/api.store";
import { TransitionUp } from "../../components/transition-up";
import moment from "moment";
import {
    useDeleteSpendsMutation,
    useGetAssetsQuery,
    useGetSpendsQuery,
    useStoreSpendMutation,
} from "../api.spend";
import { spend_response } from "../interface.spend";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { formatRp, getCookie } from "../../util/cookies";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

interface spend_input {
    id: string;
    name: string;
    category: string;
    quantity: number;
    total: number;
    store_id: number;
}

const Spend = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");
    const [rowSelection, setRowSelection] = useState({});
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [dateFrom, setDateFrom] = useState<string>(
        moment().startOf("month").format("YYYY-MM-DD")
    );
    const [dateTo, setDateTo] = useState<string>(
        moment().endOf("month").format("YYYY-MM-DD")
    );

    const { data: assets, isLoading: loadAsset } = useGetAssetsQuery({
        storeID: selectedStore,
    });
    const { data, isLoading, isFetching } = useGetSpendsQuery({
        fromDate: dateFrom,
        toDate: dateTo,
        storeID: selectedStore,
    });
    const { data: stores } = useGetStoresQuery();
    const [storeSpend, { isLoading: isStoring }] = useStoreSpendMutation();
    const [removes, { isLoading: isRemoving }] = useDeleteSpendsMutation();

    const totalSpend = useMemo(
        () =>
            data?.data?.reduce((acc, curr) => (acc + curr.total) as number, 0),
        [data?.data]
    );
    const totalQty = useMemo(
        () =>
            data?.data?.reduce(
                (acc, curr) => (acc + curr.quantity) as number,
                0
            ),
        [data?.data]
    );
    const columns = useMemo<MRT_ColumnDef<spend_response>[]>(
        () => [
            {
                accessorKey: "id",
                header: "Kode",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "date",
                header: "Waktu",
                filterFn: "contains",
                enableClickToCopy: true,
                // Footer: () => <>Total</>,
            },
            {
                accessorKey: "name",
                header: "Nama",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "category",
                header: "Kategori",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "quantity",
                header: "Jumlah",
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
                // Footer: () => {
                //     return <>{Number(totalQty)}</>;
                // },
            },
            {
                accessorFn: (row) => formatRp(row.total),
                header: "Total",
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
        [totalSpend, totalQty]
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        control,
        reset,
    } = useForm<spend_input>();
    const onSubmit: SubmitHandler<spend_input> = async (data) => {
        try {
            await storeSpend(data).unwrap();
            reset();
            setOpenDialog(false);
        } catch (error) {
            alert(`Error: ${error.status}`);
        }
    };

    const assetStore: number | undefined = assets?.data?.asset_store;
    const assetCar: number | undefined = assets?.data?.asset_car;
    const assetTotal: number | undefined = assets?.data?.asset_total;

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Laporan Pengeluaran
            </Typography>
            <br />
            <Grid container spacing={2}>
                <Grid md={3} xs={12}>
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
            </Grid>
            <br />
            <Grid container spacing={2}>
                <Grid md={4} xs={12}>
                    <Typography className="text-reg">
                        Total Kas : {loadAsset && "Loading"}
                        {Number(assetTotal)?.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                    <Typography className="text-reg">
                        Modal : {loadAsset && "Loading"}
                        {assets?.data?.modal.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                    <Typography className="text-reg">
                        Pendapatan : {loadAsset && "Loading"}
                        {assets?.data?.income.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                </Grid>
                <Grid md={4} xs={12}>
                    <Typography className="text-reg">
                        Kas Toko : {loadAsset && "Loading"}
                        {Number(assetStore)?.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                    <Typography className="text-reg">
                        Pengeluaran Toko : {loadAsset && "Loading"}
                        {assets?.data?.spend_store.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                </Grid>
                <Grid md={4} xs={12}>
                    <Typography className="text-reg">
                        Kas Mobil : {loadAsset && "Loading"}
                        {assetCar?.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                    <Typography className="text-reg">
                        Total Ongkos Kirim : {loadAsset && "Loading"}
                        {assets?.data?.shipment.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                    <Typography className="text-reg">
                        Pengeluaran Mobil : {loadAsset && "Loading"}
                        {assets?.data?.spend_car.toLocaleString("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 3,
                        })}
                    </Typography>
                </Grid>
            </Grid>
            <br />
            <br />
            <Grid container spacing={2}>
                <Grid md={2} xs={12}>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                        <DatePicker
                            label="Dari Tanggal"
                            value={dateFrom}
                            onChange={(fromDate) => {
                                setDateFrom(
                                    moment(fromDate).format("YYYY-MM-DD") ?? ""
                                );
                            }}
                            inputFormat="DD/MM/YYYY"
                            views={["year", "month", "day"]}
                            renderInput={(params) => <TextField {...params} />}
                            className="w-100"
                        />
                    </LocalizationProvider>
                </Grid>
                <Grid md={2} xs={12}>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                        <DatePicker
                            label="Sampai Tanggal"
                            value={dateTo}
                            onChange={(toDate) => {
                                setDateTo(
                                    moment(toDate).format("YYYY-MM-DD") ?? ""
                                );
                            }}
                            inputFormat="DD/MM/YYYY"
                            views={["year", "month", "day"]}
                            renderInput={(params) => <TextField {...params} />}
                            className="w-100"
                        />
                    </LocalizationProvider>
                </Grid>
                {getCookie("access_role") === "1" && (
                    <Grid md={2} xs={12}>
                        <Button
                            variant="contained"
                            onClick={() => {
                                reset();
                                setValue("category", "-");
                                setValue("total", 0);
                                setValue("quantity", 0);
                                setValue("store_id", 0);
                                setOpenDialog(true);
                            }}
                            className="h-100 w-100"
                        >
                            Tambah Pengeluaran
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
                        isLoading || isFetching || isRemoving || isStoring,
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
                                            text: `Anda Yakin Hapus Laporan?`,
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
                            Tambah Pengeluaran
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
                            <Controller
                                name="category"
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <Select
                                        onChange={onChange as any}
                                        value={value}
                                    >
                                        <MenuItem value="-" disabled>
                                            Pilih Kategori
                                        </MenuItem>
                                        <MenuItem value="Toko">Toko</MenuItem>
                                        <MenuItem value="Mobil">Mobil</MenuItem>
                                    </Select>
                                )}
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
                                label="Jumlah"
                                variant="outlined"
                                error={errors.quantity ? true : false}
                                {...register("quantity", {
                                    required: true,
                                })}
                            />
                            <TextField
                                type="text"
                                id="total"
                                label="Total"
                                variant="outlined"
                                error={errors.total ? true : false}
                                {...register("total", {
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

export default memo(Spend);
