import React, { useMemo, useState, memo } from "react";

//Component
import MaterialReactTable, { MRT_ColumnDef } from "material-react-table";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import DeleteSweepRoundedIcon from "@mui/icons-material/DeleteSweepRounded";
import Stack from "@mui/material/Stack";
import DriveFileRenameOutlineRoundedIcon from "@mui/icons-material/DriveFileRenameOutlineRounded";
import Dialog from "@mui/material/Dialog";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

//Dependency
import {
    useDeleteUsersMutation,
    useEditUserMutation,
    useGetUsersQuery,
    useStoreUserMutation,
} from "../api.user";
import { user_response } from "../interface.user";
import { TransitionUp } from "../../components/transition-up";
import Appbar from "../../components/appbar";
import { ConfirmModal } from "../../util/api";
import { getCookie } from "../../util/cookies";
import { useForm, SubmitHandler, Controller } from "react-hook-form";


interface user_input {
    id: string;
    email: string;
    name: string;
    password: string;
    password_confirmation: string;
    access: number;
}

const User = () => {
    const [rowSelection, setRowSelection] = useState({});
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [dialogTitle, setdialogTitle] = useState<string>("Tambah Admin");

    const { data, isLoading, isFetching } = useGetUsersQuery();

    const [store, { isLoading: isStoring }] = useStoreUserMutation();
    const [edit, { isLoading: isEditing }] = useEditUserMutation();
    const [removes, { isLoading: isRemoving }] = useDeleteUsersMutation();

    const columns = useMemo<MRT_ColumnDef<user_response>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
                enableColumnFilter: false,
            },
            {
                accessorKey: "email",
                header: "Email",
                filterFn: "contains",
                enableClickToCopy: true,
            },
            {
                accessorKey: "name",
                header: "Nama",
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
    } = useForm<user_input>();
    const onSubmit: SubmitHandler<user_input> = async (data) => {
        if (data.password === data.password_confirmation) {
            try {
                if (dialogTitle === "Tambah Admin") {
                    await store(data).unwrap();
                } else {
                    await edit(data).unwrap();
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
                Data Administrator
            </Typography>
            <br />
            <>
                {getCookie("access_role") === "1" && (
                    <>
                        <Button
                            variant="contained"
                            onClick={() => {
                                reset();
                                setValue("access", 1);
                                setOpenDialog(true);
                                setdialogTitle("Tambah Admin");
                            }}
                        >
                            Tambah Admin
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
                                            text: `Anda Yakin Hapus Admin?`,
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
                                    setValue("access", row.original.access);
                                    setdialogTitle("Edit Admin");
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
                                name="access"
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <Select
                                        onChange={onChange as any}
                                        value={value}
                                    >
                                        <MenuItem value={1} key={1}>
                                            Administrator
                                        </MenuItem>
                                        <MenuItem value={0} key={0}>
                                            Monitoring
                                        </MenuItem>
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

export default memo(User);
