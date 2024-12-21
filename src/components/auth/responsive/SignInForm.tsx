import React, { useEffect, useState } from "react";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";
import {
    TextField,
    Checkbox,
    FormControlLabel,
    IconButton,
    InputAdornment,
    Box,
    Grid,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import GoogleIcon from "../../../../public/auth/googleLogo.svg";
import Image from "next/image";
import ForgotPasswordForm from "../ForgotPasswordForm";
import { useLoginMutation } from "../../../store/api/authApi";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import CreatePasswordComponent from '../CreatePassword';

const SignupSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Required"),
    rememberMe: Yup.boolean(),
});

interface SignUpFormProps {
    showForgotPassword: boolean;
    setShowForgotPassword: (prev: any) => void;
}

interface FormValues {
    email: string;
    password: string;
    rememberMe: boolean;
}

const SignUpForm: React.FC<SignUpFormProps> = ({
    showForgotPassword,
    setShowForgotPassword,
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const [login, { isLoading }] = useLoginMutation();
    const searchParams = useSearchParams()
    const createPassword = searchParams.get('create-password');

    const [initialValues, setInitialValues] = useState<FormValues>({
        email: "",
        password: "",
        rememberMe: false,
    });

    const router = useRouter();

    useEffect(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            const forgot = params.get("forgot");
            setShowForgotPassword(forgot === "true");

            // Pre-fill email from localStorage
            const savedCredentials = localStorage.getItem("rememberedCredentials");
            if (savedCredentials) {
                const { email, password } = JSON.parse(savedCredentials);
                setInitialValues((prev) => ({ ...prev, email, password }));
            }
        }
    }, []);

    const handleSubmit = (
        values: FormValues,
        { setSubmitting }: FormikHelpers<FormValues>
    ) => {
        login({ email: values.email, password: values.password }).unwrap()
            .then((res) => {

                toast.success('Login Successfully');

                if (res?.accessToken) {
                    localStorage.setItem("token", res?.accessToken);
                    localStorage.setItem("refresh", res?.refreshToken);
                    localStorage.setItem('userImage', res?.user?.profilePicUrl);
                    localStorage.setItem('user', JSON.stringify(res));

                    // Handle Remember Me
                    if (values.rememberMe) {
                        const credentials = JSON.stringify({
                            email: values.email,
                            password: values.password,
                        });
                        localStorage.setItem('rememberedCredentials', credentials);
                    } else {
                        localStorage.removeItem('rememberedCredentials');
                    }

                    if (!res?.user?.personalDetails && !res?.user?.acadmicDetails) {
                        router.push('/dashboard/profile');
                    } else {
                        router.push("/dashboard");
                    }
                }
            })
            .catch((error) => {

                toast.error(error?.data?.message);
            });
        setSubmitting(false);
    };

    const toggolForgotPassword = () => {
        setShowForgotPassword((prev: any) => !prev);

        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            params.set("forgot", !showForgotPassword ? "true" : "false");
            window.history.pushState(
                null,
                "",
                `${window.location.pathname}?${params.toString()}`
            );
        }
    };
    if (showForgotPassword && createPassword !== 'true') {
        return <ForgotPasswordForm onBack={toggolForgotPassword} />;
    }

    if (!showForgotPassword && createPassword === 'true') {
        return <CreatePasswordComponent onBack={toggolForgotPassword} />
    }

    const handleGoogleLogin = () => {
        window.location.href = `https://api.epicred.in/api/v1/auth/google`;
    };

    return (
        <div>
            <Formik
                initialValues={initialValues}
                enableReinitialize
                validationSchema={SignupSchema}
                onSubmit={handleSubmit}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form className="h-screen overflow-scroll scroll-hide flex flex-col justify-center items-center">
                        <div className="flex flex-col gap-6 w-[390px] scale-75">
                            <div className="flex flex-col gap-6 text-center">
                                <div className="text-[#525252] flex flex-col gap-3">
                                    <div className="font-bold text-4xl">Welcome Back !</div>
                                    <div>Enter your details to access your account </div>
                                </div>
                                <div className="flex flex-col gap-6">
                                    <button
                                        onClick={handleGoogleLogin}
                                        type="button"
                                        className="flex py-3 w-full justify-center items-center gap-3 border border-[#E8E8E8] bg-white rounded-md"
                                    >
                                        <Image src={GoogleIcon} alt="googleIcon" />
                                        Continue with Google
                                    </button>
                                    <div className="text-neutral-600">
                                        ------------- or Log in with Email -------------
                                    </div>
                                </div>
                            </div>
                            <Grid item xs={12} className="w-full text-start h-20">
                                <label className="mb-1 text-neutral-600">Email</label>
                                <Field
                                    as={TextField}
                                    fullWidth
                                    margin="normal"
                                    name="email"
                                    placeholder="mail@abc.com"
                                    error={touched.email && errors.email}
                                    helperText={touched.email && errors.email}
                                />
                            </Grid>
                            <Grid item xs={12} className="w-full text-start h-20">
                                <label className="mb-1 text-neutral-600">Password</label>
                                <Field
                                    as={TextField}
                                    fullWidth
                                    margin="normal"
                                    name="password"
                                    placeholder="Enter Your Password"
                                    type={showPassword ? "text" : "password"}
                                    error={touched.password && errors.password}
                                    helperText={touched.password && errors.password}
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    edge="end"
                                                    title={showPassword ? "Hide password" : "Show password"}

                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </Grid>
                            <div className="w-full text-center flex justify-between text-neutral-600 !text-xs">
                                <FormControlLabel
                                    control={
                                        <Field as={Checkbox} name="rememberMe" color="primary" />
                                    }
                                    label="Remember me"
                                    className=" -ml-7"
                                />
                                <button
                                    type="button"
                                    onClick={toggolForgotPassword}
                                    className="text-[#1A54FF] font-semibold"
                                >
                                    Forgot Password?
                                </button>
                            </div>
                            <button
                                className="py-3 bg-custom-effect text-white w-full rounded-lg font-bold"
                                type="submit"
                                color="primary"
                                disabled={isLoading}
                            >
                                {isLoading ? <>Loading...</> : <>SIGN IN</>}
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
            <style>{`
            .MuiFormControl-root.MuiTextField-root{
            margin-top: 0px;
            }
            `}</style>
        </div>
    );
};

export default SignUpForm;
