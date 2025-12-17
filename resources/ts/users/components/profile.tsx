import React, { useMemo, useState, memo } from "react";

//Component
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";

//Dependency
import { TransitionUp } from "../../components/transition-up";
import { useEditUserMutation, useFindUserQuery } from "../api.user";
import Appbar from "../../components/appbar";
import { useForm, SubmitHandler } from "react-hook-form";

interface user_input {
    id: string;
    email: string;
    name: string;
    password: string;
    password_confirmation: string;
}

const Profile = () => {
    const [openDialog, setOpenDialog] = useState<boolean>(false);

    const { data } = useFindUserQuery("0");
    const [edit] = useEditUserMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<user_input>();
    const onSubmit: SubmitHandler<user_input> = async (data) => {
        if (data.password === data.password_confirmation) {
            try {
                await edit(data).unwrap();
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
            <h3>Nama : {data?.data?.name}</h3>
            <h3>Email : {data?.data?.email}</h3>
            <Button
                onClick={() => {
                    reset();
                    setValue("id", "0");
                    setValue("email", data?.data?.email!);
                    setValue("name", data?.data?.name!);
                    setOpenDialog(true);
                }}
                color="warning"
                variant="contained"
            >
                Edit
            </Button>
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
                            Edit Profile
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

export default memo(Profile);
