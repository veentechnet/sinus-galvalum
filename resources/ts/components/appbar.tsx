import React, { memo } from "react";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import Link from "@mui/material/Link";

const pages = [
    "Dashboard",
    "Produk",
    "Proyek",
    "Admin",
    "Kasir",
    "Toko",
    "Pelanggan",
    "Hutang/Piutang",
    "Produk Keluar",
    "Transaksi",
    "Pengeluaran",
];
const accounts = ["Profil", "Logout"];

type Props = {
    children?: JSX.Element | JSX.Element[];
    window?: () => Window;
};

const Appbar: React.FC<Props> = (props: Props) => {
    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
        null
    );
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
        null
    );
    const [anchorElTransaction, setAnchorElTransaction] =
        React.useState<null | HTMLElement>(null);
    const [anchorElData, setAnchorElData] = React.useState<null | HTMLElement>(
        null
    );

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };
    const handleOpenTransactionMenu = (
        event: React.MouseEvent<HTMLElement>
    ) => {
        setAnchorElTransaction(event.currentTarget);
    };
    const handleOpenDataMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElData(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    const handleCloseTransactionMenu = () => {
        setAnchorElTransaction(null);
    };
    const handleCloseDataMenu = () => {
        setAnchorElData(null);
    };

    return (
        <>
            <CssBaseline />
            <AppBar>
                <Container maxWidth="xl">
                    <Toolbar disableGutters>
                        <Typography
                            variant="h6"
                            noWrap
                            sx={{
                                mr: 2,
                                display: { xs: "none", md: "flex" },
                                fontWeight: 600,
                                letterSpacing: ".3rem",
                                color: "inherit",
                                textDecoration: "none",
                            }}
                        >
                            <Link
                                href="/admin/dashboard"
                                underline="none"
                                color="inherit"
                            >
                                Back Office
                            </Link>
                        </Typography>

                        <Box
                            sx={{
                                flexGrow: 1,
                                display: { xs: "flex", md: "none" },
                            }}
                        >
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleOpenNavMenu}
                                color="inherit"
                            >
                                <MenuIcon />
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorElNav}
                                anchorOrigin={{
                                    vertical: "bottom",
                                    horizontal: "left",
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: "top",
                                    horizontal: "left",
                                }}
                                open={Boolean(anchorElNav)}
                                onClose={handleCloseNavMenu}
                                sx={{
                                    display: { xs: "block", md: "none" },
                                }}
                            >
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/dashboard"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Dashboard
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/transaction"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Transaksi
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/spend"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Pengeluaran
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/product_flow"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Produk Keluar
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/user"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Admin
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/cashier"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Kasir
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/product"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Produk
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/customer"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Pelanggan
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/store"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Toko
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/credit"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Hutang/Piutang
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/project"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Proyek
                                        </Link>
                                    </Typography>
                                </MenuItem>
                            </Menu>
                        </Box>
                        <Typography
                            variant="h5"
                            noWrap
                            component="a"
                            href=""
                            sx={{
                                mr: 2,
                                display: { xs: "flex", md: "none" },
                                flexGrow: 1,
                                fontWeight: 500,
                                letterSpacing: ".3rem",
                                color: "inherit",
                                textDecoration: "none",
                            }}
                        >
                            Back Office
                        </Typography>

                        <Box
                            sx={{
                                flexGrow: 1,
                                display: { xs: "none", md: "flex" },
                            }}
                        >
                            <Button
                                sx={{
                                    color: "white",
                                    textTransform: "capitalize",
                                    fontSize: 18,
                                    fontWeight: 500,
                                    mr: 1,
                                    mt: 0.1,
                                }}
                            >
                                <Link
                                    href="/admin/dashboard"
                                    underline="none"
                                    color="inherit"
                                >
                                    Dashboard
                                </Link>
                            </Button>
                            <Box>
                                <IconButton
                                    aria-label="account of current user"
                                    aria-controls="menu-laporan"
                                    aria-haspopup="true"
                                    onClick={handleOpenTransactionMenu}
                                    color="inherit"
                                    sx={{
                                        fontSize: 18,
                                        fontWeight: 500,
                                        mt: 0.2,
                                    }}
                                >
                                    Laporan <ArrowDropDownIcon />
                                </IconButton>
                                <Menu
                                    sx={{ mt: "45px" }}
                                    id="menu-report"
                                    anchorEl={anchorElTransaction}
                                    anchorOrigin={{
                                        vertical: "top",
                                        horizontal: "right",
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: "top",
                                        horizontal: "right",
                                    }}
                                    open={Boolean(anchorElTransaction)}
                                    onClose={handleCloseTransactionMenu}
                                >
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/transaction"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Transaksi
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/spend"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Pengeluaran
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/product_flow"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Produk Keluar
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                </Menu>
                            </Box>
                            <Box>
                                <IconButton
                                    aria-label="account of current user"
                                    aria-controls="menu-laporan"
                                    aria-haspopup="true"
                                    onClick={handleOpenDataMenu}
                                    color="inherit"
                                    sx={{
                                        fontSize: 18,
                                        fontWeight: 500,
                                        mt: 0.2,
                                    }}
                                >
                                    Pendataan <ArrowDropDownIcon />
                                </IconButton>
                                <Menu
                                    sx={{ mt: "45px" }}
                                    id="menu-report"
                                    anchorEl={anchorElData}
                                    anchorOrigin={{
                                        vertical: "top",
                                        horizontal: "right",
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: "top",
                                        horizontal: "right",
                                    }}
                                    open={Boolean(anchorElData)}
                                    onClose={handleCloseDataMenu}
                                >
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/user"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Admin
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/cashier"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Kasir
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/product"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Produk
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/customer"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Pelanggan
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/store"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Toko
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/credit"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Hutang/Piutang
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                    <MenuItem>
                                        <Typography textAlign="center">
                                            <Link
                                                href="/admin/project"
                                                underline="none"
                                                color="inherit"
                                            >
                                                Proyek
                                            </Link>
                                        </Typography>
                                    </MenuItem>
                                </Menu>
                            </Box>
                        </Box>

                        <Box sx={{ flexGrow: 0 }}>
                            <Tooltip title="Open Account">
                                <IconButton
                                    onClick={handleOpenUserMenu}
                                    sx={{ p: 0 }}
                                >
                                    <Avatar alt="P" />
                                </IconButton>
                            </Tooltip>
                            <Menu
                                sx={{ mt: "45px" }}
                                id="menu-appbar"
                                anchorEl={anchorElUser}
                                anchorOrigin={{
                                    vertical: "top",
                                    horizontal: "right",
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: "top",
                                    horizontal: "right",
                                }}
                                open={Boolean(anchorElUser)}
                                onClose={handleCloseUserMenu}
                            >
                                <MenuItem>
                                    <Typography textAlign="center">
                                        <Link
                                            href="/admin/profile"
                                            underline="none"
                                            color="inherit"
                                        >
                                            Profil
                                        </Link>
                                    </Typography>
                                </MenuItem>
                                <MenuItem>
                                    <Typography
                                        textAlign="center"
                                        onClick={() => {
                                            window.location.href =
                                                "/admin/logout/admin";
                                        }}
                                    >
                                        Logout
                                    </Typography>
                                </MenuItem>
                            </Menu>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
            <Container maxWidth="xl" sx={{ py: 10 }}>
                {props.children}
            </Container>
        </>
    );
};

export default memo(Appbar);
