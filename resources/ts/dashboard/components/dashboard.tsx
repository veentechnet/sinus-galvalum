import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from "chart.js";
import { memo, useState } from "react";
import { Line } from "react-chartjs-2";
import moment from "moment";

import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Unstable_Grid2";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import ImportContactsRoundedIcon from '@mui/icons-material/ImportContactsRounded';

import {
    useGetDailyChartQuery,
    useGetMonthlyChartQuery,
    useGetResumeQuery,
    useGetYearlyChartQuery,
} from "../api.dashboard";
import { useGetStoresQuery } from "../../stores/api.store";
import React from "react";
import Appbar from "../../components/appbar";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

const options = {
    responsive: true,
    plugins: {
        legend: {
            display: false,
        },
    },
};

const Dashboard = () => {
    const [selectedStore, setSelectedStore] = useState<string>("");

    const [dateDaily, setDateDaily] = useState<string>(
        moment().format("YYYY-MM-DD")
    );
    const [dateMonthly, setDateMonthly] = useState<string>(
        moment().format("YYYY-MM-DD")
    );

    const { data: stores } = useGetStoresQuery();
    const { data: resumes } = useGetResumeQuery(selectedStore);
    const { data: dailyCharts } = useGetDailyChartQuery({
        selectedDate: dateDaily.split("-")[1] + "/" + dateDaily.split("-")[0],
        storeID: selectedStore,
    });
    const { data: monthlyCharts } = useGetMonthlyChartQuery({
        selectedMonth: dateMonthly.split("-")[0],
        storeID: selectedStore,
    });
    const { data: yearlyCharts } = useGetYearlyChartQuery(selectedStore);

    const dataChartDailyProfit = {
        labels: dailyCharts?.data?.map(
            (chartLabel) => chartLabel.selected_date
        ),
        datasets: [
            {
                fill: true,
                label: "Keuntungan",
                data: dailyCharts?.data?.map((chartData) => chartData.profit),
                borderColor: "rgba(0, 204, 105, 1)",
                backgroundColor: "rgba(0, 255, 132, 0.5)",
            },
        ],
    };
    const dataChartDailyIncome = {
        labels: dailyCharts?.data?.map(
            (chartLabel) => chartLabel.selected_date
        ),
        datasets: [
            {
                fill: true,
                label: "Pendapatan",
                data: dailyCharts?.data?.map((chartData) => chartData.income),
                borderColor: "rgba(214, 189, 0, 1)",
                backgroundColor: "rgba(255, 225, 0, 0.5)",
            },
        ],
    };

    const dataChartMonthlyProfit = {
        labels: monthlyCharts?.data?.map(
            (chartLabel) => chartLabel.selected_date
        ),
        datasets: [
            {
                fill: true,
                label: "Keuntungan",
                data: monthlyCharts?.data?.map((chartData) => chartData.profit),
                borderColor: "rgba(214, 0, 0, 1)",
                backgroundColor: "rgba(255, 56, 56, 0.5)",
            },
        ],
    };
    const dataChartMonthlyIncome = {
        labels: monthlyCharts?.data?.map(
            (chartLabel) => chartLabel.selected_date
        ),
        datasets: [
            {
                fill: true,
                label: "Pendapatan",
                data: monthlyCharts?.data?.map((chartData) => chartData.income),
                borderColor: "rgba(138, 0, 230, 1)",
                backgroundColor: "rgba(175, 56, 255, 0.5)",
            },
        ],
    };

    const dataChartYearlyProfit = {
        labels: yearlyCharts?.data?.map(
            (chartLabel) => chartLabel.selected_date
        ),
        datasets: [
            {
                fill: true,
                label: "Keuntungan",
                data: yearlyCharts?.data?.map((chartData) => chartData.profit),
                borderColor: "rgba(0, 210, 230, 1)",
                backgroundColor: "rgba(31, 236, 255, 0.5)",
            },
        ],
    };
    const dataChartYearlyIncome = {
        labels: yearlyCharts?.data?.map(
            (chartLabel) => chartLabel.selected_date
        ),
        datasets: [
            {
                fill: true,
                label: "Pendapatan",
                data: yearlyCharts?.data?.map((chartData) => chartData.income),
                borderColor: "rgba(224, 0, 172, 0.5)",
                backgroundColor: "rgba(255, 31, 203, 0.5)",
            },
        ],
    };

    return (
        <Appbar>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>Dashboard</Typography>
            <Card sx={{ p: 0, borderRadius: 6 }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid md={2} xs={12}>
                            <Autocomplete
                                onChange={(event, storeIDSelected) => {
                                    typeof storeIDSelected?.id === "undefined"
                                        ? setSelectedStore("")
                                        : setSelectedStore(
                                            String(storeIDSelected?.id)
                                        );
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
                                    <TextField {...params} label="Toko" />
                                )}
                            />
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.asset_store.toLocaleString(
                                    "id-ID",
                                    {
                                        style: "currency",
                                        currency: "IDR",
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 3,
                                    }
                                )}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Kas Toko <br />
                                <Link
                                    href="/admin/spend"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.asset_car.toLocaleString(
                                    "id-ID",
                                    {
                                        style: "currency",
                                        currency: "IDR",
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 3,
                                    }
                                )}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Kas Mobil <br />
                                <Link
                                    href="/admin/spend"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.income.toLocaleString("id-ID", {
                                    style: "currency",
                                    currency: "IDR",
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 3,
                                })}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Pendapatan <br />
                                <Link
                                    href="/admin/transaction"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.profit.toLocaleString("id-ID", {
                                    style: "currency",
                                    currency: "IDR",
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 3,
                                })}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Keuntungan <br />
                                <Link
                                    href="/admin/transaction"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.debt.toLocaleString("id-ID", {
                                    style: "currency",
                                    currency: "IDR",
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 3,
                                })}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Hutang <br />
                                <Link
                                    href="/admin/credit"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.credit.toLocaleString("id-ID", {
                                    style: "currency",
                                    currency: "IDR",
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 3,
                                })}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Piutang <br />
                                <Link
                                    href="/admin/credit"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.stockValue.toLocaleString(
                                    "id-ID",
                                    {
                                        style: "currency",
                                        currency: "IDR",
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 3,
                                    }
                                )}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Nilai Stok <br />
                                <Link
                                    href="/admin/product"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid md={6} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.projectValue.toLocaleString(
                                    "id-ID",
                                    {
                                        style: "currency",
                                        currency: "IDR",
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 3,
                                    }
                                )}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Nilai Proyek <br />
                                <Link
                                    href="/admin/project"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ my: 2 }}>
                <Grid md={4} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.totalTransaction}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Transaksi <br />
                                <Link
                                    href="/admin/transaction"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid md={4} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.totalTransactionProduct}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Transaksi Produk <br />
                                <Link
                                    href="/admin/product_flow"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid md={4} xs={12}>
                    <Card sx={{ p: 0, borderRadius: 6 }}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                {resumes?.data?.totalCustomer}
                            </Typography>
                            <Typography variant="h6" align="center">
                                Total Customer <br />
                                <Link
                                    href="/admin/customer"
                                    underline="none"
                                    color="primary"
                                    align="center"
                                >
                                    <ImportContactsRoundedIcon sx={{ mt: 1 }} />  Laporan
                                </Link>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Card sx={{ p: 2, borderRadius: 6 }}>
                <CardContent>
                    <Typography variant="h6" sx={{ mt: 0, mb: 3 }}>
                        Laporan Harian
                    </Typography>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                        <DatePicker
                            label="Bulan/Tahun"
                            value={dateDaily}
                            onChange={(dailyDate) => {
                                setDateDaily(
                                    moment(dailyDate).format("YYYY-MM-DD") ?? ""
                                );
                            }}
                            inputFormat="MM/YYYY"
                            views={["month", "year"]}
                            renderInput={(params) => <TextField {...params} />}
                        />
                    </LocalizationProvider>
                    <Grid container spacing={2} sx={{ mt: 3 }}>
                        <Grid md={6}>
                            <Typography variant="h6" sx={{ mb: 3 }}>
                                Keuntungan
                            </Typography>
                            <Line
                                options={options}
                                data={dataChartDailyProfit}
                            />
                        </Grid>
                        <Grid md={6}>
                            <Typography variant="h6" sx={{ mb: 3 }}>
                                Pendapatan
                            </Typography>
                            <Line
                                options={options}
                                data={dataChartDailyIncome}
                            />
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Card sx={{ my: 5, p: 2, borderRadius: 6 }}>
                <CardContent>
                    <Typography variant="h6" sx={{ mt: 0, mb: 3 }}>
                        Laporan Bulanan
                    </Typography>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                        <DatePicker
                            label="Tahun"
                            value={dateMonthly}
                            onChange={(monthlyDate) => {
                                setDateMonthly(
                                    moment(monthlyDate).format("YYYY-MM-DD") ??
                                    ""
                                );
                            }}
                            inputFormat="YYYY"
                            views={["year"]}
                            renderInput={(params) => <TextField {...params} />}
                        />
                    </LocalizationProvider>
                    <Grid container spacing={2} sx={{ mt: 3 }}>
                        <Grid md={6}>
                            <Typography variant="h6" sx={{ mb: 3 }}>
                                Keuntungan
                            </Typography>
                            <Line
                                options={options}
                                data={dataChartMonthlyProfit}
                            />
                        </Grid>
                        <Grid md={6}>
                            <Typography variant="h6" sx={{ mb: 3 }}>
                                Pendapatan
                            </Typography>
                            <Line
                                options={options}
                                data={dataChartMonthlyIncome}
                            />
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Card sx={{ p: 2, borderRadius: 6 }}>
                <CardContent>
                    <Typography variant="h6" sx={{ mt: 0 }}>
                        Laporan Tahunan
                    </Typography>
                    <Grid container spacing={2} sx={{ mt: 2 }}>
                        <Grid md={6}>
                            <Typography variant="h6" sx={{ mb: 3 }}>
                                Keuntungan
                            </Typography>
                            <Line
                                options={options}
                                data={dataChartYearlyProfit}
                            />
                        </Grid>
                        <Grid md={6}>
                            <Typography variant="h6" sx={{ mb: 3 }}>
                                Pendapatan
                            </Typography>
                            <Line
                                options={options}
                                data={dataChartYearlyIncome}
                            />
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Appbar>
    );
};

export default memo(Dashboard);
