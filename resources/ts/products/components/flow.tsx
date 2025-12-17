import React, { useMemo, useState, memo } from "react";

//Component
import MaterialReactTable, { MRT_ColumnDef } from "material-react-table";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Unstable_Grid2";
import Typography from "@mui/material/Typography";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

//Dependency
import { useGetFlowQuery } from "../api.product";
import { product_flow_response } from "../interface.product";
import { useGetStoresQuery } from "../../stores/api.store";
import moment from "moment";
import Appbar from "../../components/appbar";
import { formatRp } from "../../util/cookies";

const ProductFlow = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");
    const [dateFrom, setDateFrom] = useState<string>(
        moment().startOf("month").format("YYYY-MM-DD")
    );
    const [dateTo, setDateTo] = useState<string>(
        moment().endOf("month").format("YYYY-MM-DD")
    );

    const { data, isLoading, isFetching } = useGetFlowQuery({
        fromDate: dateFrom,
        toDate: dateTo,
        storeID: selectedStore,
    });
    const { data: stores } = useGetStoresQuery();
    
    const columns = useMemo<MRT_ColumnDef<product_flow_response>[]>(
        () => [
            {
                accessorFn: (row) =>
                    row.transaction !== null
                        ? row.transaction.date
                        : "Transaksi telah dihapus",
                header: "Waktu",
                filterFn: "contains",
                enableClickToCopy: true,
            },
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
                aggregationFn: "sum",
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
                aggregationFn: "sum",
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
                aggregationFn: "sum",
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

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                Laporan Produk Keluar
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
                            <TextField {...params} label="Pilih Toko" />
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
                data={data?.data.filter((v) => v.transaction !== null) ?? []}
                state={{
                    isLoading: isLoading || isFetching,
                }}
                enablePinning
                initialState={{
                    density: "compact",
                }}
                enableStickyHeader
                enableStickyFooter
                selectAllMode="all"
            />
        </Appbar>
    );
};

export default memo(ProductFlow);
