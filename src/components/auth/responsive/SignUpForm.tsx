import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
    TextField,
    Button,
    IconButton,
    InputAdornment,
    Box,
    Grid,
    MenuItem,
    Select,
    FormControl,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import GoogleIcon from "../../../../public/auth/googleLogo.svg";
import Image from "next/image";
import { useReferUserMutation, useSignupMutation, useVerifyEmailMutation, useVerifyPhoneNumberMutation } from "../../../store/api/authApi";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import OtpResponsiveCustom from "./OtpResponsiveCustom";

const SignupSchema = Yup.object().shape({
    name: Yup.string()
        .min(3, "Name must be at least 3 characters")
        .required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Required"),
    phoneNumber: Yup.string()
        .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
        .required("Required"),
    referCode: Yup.string(),
});

const currencies = [{ code: "IN", countryCode: "+91" }];

interface SignUpFormProps {
    setType: (type: "signIn" | "signUp") => void;
}
const SignUpForm: React.FC<SignUpFormProps> = ({ setType }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [countryCode, setCountryCode] = useState("IN");
    const [signup, { isLoading }] = useSignupMutation();
    const [postRefer] = useReferUserMutation()
    const router = useRouter();
    const [isOtpStep, setIsOtpStep] = useState(false);
    const [verifyEmail] = useVerifyEmailMutation();
    const [verifyPhoneNumber] = useVerifyPhoneNumberMutation();

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
            phoneNumber: "",
            referCode: "",
        },
        validationSchema: SignupSchema,
        onSubmit: (values, { setSubmitting, resetForm }) => {
            signup(values).unwrap()
                .then((res) => {
                    toast.success('SignUp Successfully')

                    console.log(res);
                    verifyEmail({ userId: res.user._id, email: values.email })
                    verifyPhoneNumber({ userId: res.user._id, phoneNumber: values.phoneNumber })
                    setType("signIn");
                    // Update the URL params
                    if (values.referCode) {
                        postRefer({ userId: res.user._id, referCode: values.referCode })
                            .then((res) => console.log(res))
                            .catch((err) => console.log(err))
                    }
                    if (typeof window !== "undefined") {
                        const params = new URLSearchParams(window.location.search);
                        params.set("login", "true");
                        window.history.pushState(
                            null,
                            "",
                            `${window.location.pathname}?${params.toString()}`
                        );
                    }
                })
                .catch((error) => {

                    toast.error(error?.data?.message);
                });
            setSubmitting(false);
            resetForm();
        },
    });

    const renderMenuItem = (currency: { code: string; countryCode: string }) => (
        <MenuItem key={currency.code} value={currency.code} className="flex">
            <img
                src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                alt={`${currency.countryCode} flag`}
                style={{ marginRight: "10px", width: "24px", height: "24px" }}
            />
            {currency.countryCode}
        </MenuItem>
    );

    const handleGoogleSignup = () => {
        window.location.href = "https://api.epicred.in/api/v1/auth/google";
    };

    return (
        <div>
            <form
                onSubmit={formik.handleSubmit}
                className="h-screen overflow-scroll scroll-hide flex flex-col justify-center items-center"
            >
                {!isOtpStep ?
                    <div className="flex flex-col gap-6 scale-75">
                        <div className="flex flex-col gap-6 text-center">
                            <div className="text-[#525252] flex flex-col gap-3">
                                <div className="font-bold text-4xl">Sign up to get started</div>
                                <div>Enter your details to start your dream journey</div>
                            </div>
                            <div className="flex flex-col gap-6">
                                <button
                                    onClick={handleGoogleSignup}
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
                            <label className="mb-1 text-neutral-600">Name</label>
                            <TextField
                                fullWidth
                                margin="normal"
                                name="name"
                                placeholder="Enter your name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.name && Boolean(formik.errors.name)}
                                helperText={formik.touched.name && formik.errors.name}
                            />
                        </Grid>
                        <Grid item xs={12} className="w-full text-start h-20">
                            <label className="mb-1 text-neutral-600">Email</label>
                            <TextField
                                fullWidth
                                margin="normal"
                                name="email"
                                placeholder="mail@abc.com"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
                            />
                        </Grid>
                        <Grid item xs={12} className="w-full text-start h-20">
                            <label className="mb-1 text-neutral-600">Password</label>
                            <TextField
                                fullWidth
                                margin="normal"
                                name="password"
                                placeholder="Enter Your Password"
                                type={showPassword ? "text" : "password"}
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.password && Boolean(formik.errors.password)}
                                helperText={formik.touched.password && formik.errors.password}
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
                        <div className="h-20 w-full">
                            <Grid item xs={10} className="text-start w-full">
                                <label className="text-neutral-600">Mobile number</label>
                            </Grid>
                            <div className="flex gap-2 w-full">
                                <Grid item xs={4} className="!pt-0 w-40">
                                    <FormControl fullWidth>
                                        <Select
                                            labelId="country-code-label"
                                            id="outlined-select-currency"
                                            value={countryCode}
                                            onChange={(event) =>
                                                setCountryCode(event.target.value as string)
                                            }
                                        >
                                            {currencies.map(renderMenuItem)}
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} className="!pt-0 w-full">
                                    <TextField
                                        required
                                        fullWidth
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        placeholder="Enter your Phone Number"
                                        value={formik.values.phoneNumber}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={
                                            formik.touched.phoneNumber &&
                                            Boolean(formik.errors.phoneNumber)
                                        }
                                        helperText={
                                            formik.touched.phoneNumber && formik.errors.phoneNumber
                                        }
                                    />
                                </Grid>
                            </div>
                        </div>
                        <Grid item xs={12} className="!pt-0 w-full">
                            <TextField
                                fullWidth
                                id="referCode"
                                name="referCode"
                                placeholder="Enter your refer code"
                                value={formik.values.referCode}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={
                                    formik.touched.referCode &&
                                    Boolean(formik.errors.referCode)
                                }
                                helperText={
                                    formik.touched.referCode && formik.errors.referCode
                                }
                            />
                        </Grid>
                        <button
                            className="py-3 bg-custom-effect text-white w-full rounded-lg font-bold"
                            onClick={() => setIsOtpStep(true)}
                            color="primary"
                            disabled={isLoading}
                        >
                            {isLoading ? <>Loading...</> : <>SIGN UP</>}
                        </button>
                    </div>
                    :
                    <div className="">
                        <OtpResponsiveCustom formik={formik} />
                    </div>
                }
            </form>
        </div>
    );
}

export default SignUpForm;
