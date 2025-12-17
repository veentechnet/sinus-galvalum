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
import Grid from "@mui/material/Unstable_Grid2";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

//Dependency
import { useGetStoresQuery } from "../../stores/api.store";
import {
    useDeleteTransactionMutation,
    useFindTransactionQuery,
    useGetTransactionsQuery,
} from "../api.transaction";
import {
    transaction_detail_response,
    transaction_response,
} from "../interface.transaction";
import { TransitionUp } from "../../components/transition-up";
import moment from "moment";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { formatRp, getCookie } from "../../util/cookies";

const Transaction = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");
    const [selectedTransaction, setSelectedTransaction] = useState<string>("0");
    const [customer, setCustomer] = useState<{
        name: string;
        address: string;
        telp: string;
    }>({
        name: "",
        address: "",
        telp: "",
    });
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [dateFrom, setDateFrom] = useState<string>(
        moment().startOf("month").format("YYYY-MM-DD")
    );
    const [dateTo, setDateTo] = useState<string>(
        moment().endOf("month").format("YYYY-MM-DD")
    );

    const { data, isLoading, isFetching } = useGetTransactionsQuery({
        fromDate: dateFrom,
        toDate: dateTo,
        storeID: selectedStore,
    });
    const {
        data: dataDetail,
        isLoading: isLoadDetail,
        isFetching: isFetchDetail,
    } = useFindTransactionQuery(selectedTransaction);
    const { data: stores } = useGetStoresQuery();
    const [removes, { isLoading: isRemoving }] = useDeleteTransactionMutation();

    const totalIncome = useMemo(
        () => data?.data?.reduce((acc, curr) => (acc + curr.total_price) as number, 0),
        [data?.data]
    );
    const totalProfit = useMemo(
        () =>
            data?.data?.reduce(
                (acc, curr) => (acc + curr.total_profit) as number,
                0
            ),
        [data?.data]
    );
    const totalShipment = useMemo(
        () =>
            data?.data?.reduce(
                (acc, curr) => (acc + curr.shipment) as number,
                0
            ),
        [data?.data]
    );
    const totalQty = useMemo(
        () =>
            dataDetail?.data?.reduce(
                (acc, curr) => (acc + curr.quantity) as number,
                0
            ),
        [dataDetail?.data]
    );
    const totalPurchase = useMemo(
        () =>
            dataDetail?.data?.reduce(
                (acc, curr) => (acc + curr.purchase) as number,
                0
            ),
        [dataDetail?.data]
    );
    const totalPrice = useMemo(
        () =>
            dataDetail?.data?.reduce(
                (acc, curr) => (acc + curr.price) as number,
                0
            ),
        [dataDetail?.data]
    );
    const totalProfitDetail = useMemo(
        () =>
            dataDetail?.data?.reduce(
                (acc, curr) => (acc + curr.profit) as number,
                0
            ),
        [dataDetail?.data]
    );
    const totalPriceQty = useMemo(
        () =>
            dataDetail?.data?.reduce(
                (acc, curr) => (acc + curr.price * curr.quantity) as number,
                0
            ),
        [dataDetail?.data]
    );
    const columns = useMemo<MRT_ColumnDef<transaction_response>[]>(
        () => [
            {
                accessorKey: "date",
                header: "Waktu",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "id",
                header: "Kode",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorFn: (row) => formatRp(row.total_price),
                header: "Pendapatan",
                filterFn: "contains",
            },
            {
                accessorFn: (row) => formatRp(row.total_profit),
                header: "Keuntungan",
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
                accessorFn: (row) => formatRp(row.shipment),
                header: "Ongkir",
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
                header: "Kasir",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "customer.name",
                header: "Pelanggan",
                filterFn: "contains",
                enableClickToCopy: true,
            },
        ],
        [totalIncome, totalProfit, totalShipment]
    );
    const columnsDetail = useMemo<MRT_ColumnDef<transaction_detail_response>[]>(
        () => [
            {
                accessorKey: "code",
                header: "Kode",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "product",
                header: "Nama",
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
                muiTableFooterCellProps: {
                    align: "right",
                },
            },
            {
                accessorFn: (row) => formatRp(row.price),
                header: "Harga Jual",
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
                accessorFn: (row) => formatRp(row.price * row.quantity),
                header: "Harga Total",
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
                accessorFn: (row) => formatRp(row.profit),
                header: "Keuntungan",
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
        ],
        [totalQty, totalPurchase, totalPrice, totalProfitDetail, totalPriceQty]
    );

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Laporan Transaksi
            </Typography>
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
                            <TextField {...params} label="Filter Toko" />
                        )}
                    />
                </Grid>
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
                state={{
                    isLoading: isLoading || isFetching || isRemoving,
                }}
                enablePinning
                initialState={{
                    density: "compact",
                }}
                enableStickyHeader
                enableStickyFooter
                selectAllMode="all"
                enableRowActions
                positionActionsColumn="last"
                renderRowActions={({ row }) => (
                    <>
                        {getCookie("access_role") === "1" && (
                            <Button
                                onClick={() => {
                                    ConfirmModal.fire({
                                        text: `Anda Yakin Retur Transaksi?`,
                                        icon: "warning",
                                        showDenyButton: true,
                                        confirmButtonText: "Iya",
                                        confirmButtonColor: "red",
                                        denyButtonText: `Tidak`,
                                        denyButtonColor: "blue",
                                    }).then((result) => {
                                        if (result.isConfirmed) {
                                            removes(row.id);
                                        }
                                    });
                                }}
                            >
                                <HistoryRoundedIcon color="error" />
                            </Button>
                        )}
                        <Button
                            onClick={() => {
                                setCustomer({
                                    name: row.original.customer.name,
                                    address: row.original.customer.address,
                                    telp: row.original.customer.telp,
                                });
                                setOpenDialog(true);
                                setSelectedTransaction(row.id);
                            }}
                        >
                            <VisibilityRoundedIcon color="info" />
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
                            Detail Produk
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
                <Box sx={{ padding: 5 }}>
                    <Typography sx={{ fontSize: "1.3rem" }}>
                        Pelanggan:
                    </Typography>
                    <Typography sx={{ fontSize: "1.3rem" }}>
                        Nama: {customer.name}
                    </Typography>
                    <Typography sx={{ fontSize: "1.3rem" }}>
                        Alamat: {customer.address}
                    </Typography>
                    <Typography sx={{ fontSize: "1.3rem" }}>
                        No. HP: {customer.telp}
                    </Typography>
                    <br />
                    <MaterialReactTable
                        columns={columnsDetail}
                        data={dataDetail?.data ?? []}
                        getRowId={(row) => row.id}
                        state={{
                            isLoading: isLoadDetail || isFetchDetail,
                            columnVisibility: { id: false },
                        }}
                        initialState={{
                            density: "compact",
                        }}
                        enableStickyHeader
                        enableStickyFooter
                        enableColumnResizing
                    />
                </Box>
            </Dialog>
        </Appbar>
    );
};

export default memo(Transaction);
