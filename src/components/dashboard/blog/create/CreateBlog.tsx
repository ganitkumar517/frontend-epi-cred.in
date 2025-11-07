"use client";

import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { Formik, Form, Field, FormikHelpers } from "formik";
import { Autocomplete, Checkbox, FormControl, TextField } from "@mui/material";
import * as Yup from "yup";
import dynamic from "next/dynamic";
import CloseIcon from '@mui/icons-material/Close';
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import {
    useCreateBlogMutation,
    useGetAllTagQuery,
    useGetAllTopicQuery,
} from "@/store/api/blogApi";
import toast from "react-hot-toast";
import "@/app/blog/[blogId]/style.css";

interface Topic {
    _id: string;
    topic: string;
}

interface FormValues {
    blogTitle: string;
    desc: string;
    slug: string;
    thumbnail: File | null;
    topics: string[];
    tags: string[];
    readTime: string;
    blogCode: string;
    metaTitle: string;
    metaDescription: string;
    thumbnailAlt: string;
}

const DragAndDropFileUpload = dynamic(
    () => import("@/utils/DragAndDropFileUpload"),
    { ssr: false }
);

const ContentEditor = dynamic(
    () => import("@/components/editor/page"),
    { ssr: false, loading: () => <p>Loading editor...</p> }
);
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const validationSchema = Yup.object().shape({
    blogTitle: Yup.string().required("Title is required"),
    slug: Yup.string().required("Slug is required"),
    desc: Yup.string().required("Subtitle is required"),
    thumbnail: Yup.mixed().required("Thumbnail is required").nullable(),
    topics: Yup.array()
        .min(1, "At least one topic is required")
        .required("Topics are required"),
    tags: Yup.array()
        .min(1, "At least one tag is required")
        .required("Tags are required"),
    readTime: Yup.string().required("Read Duration is required"),
    blogCode: Yup.string().required("Meta Description is required"),
    metaTitle: Yup.string().required("Meta Title is required"),
    metaDescription: Yup.string().required("Meta Description is required"),
    thumbnailAlt: Yup.string().required("Blog Thumbnail Alt is required"),
});

const CreateBlog: React.FC = () => {
    const router = useRouter();
    const [createBlog, { isLoading }] = useCreateBlogMutation();
    const { data: topics } = useGetAllTopicQuery(null); // Reusing for both topics and tags
    const { data: tags } = useGetAllTagQuery(null);
    const [blogContent, setBlogContent] = useState<string>("");
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
    const [step, setStep] = useState<number>(1);

    const initialValues: FormValues = {
        blogTitle: "",
        slug: "",
        desc: "",
        thumbnail: null,
        topics: [],
        tags: [],
        readTime: "",
        blogCode: "",
        metaTitle: "",
        metaDescription: "",
        thumbnailAlt: "",
    };

    const onSubmit = async (
        values: FormValues,
        { setSubmitting }: FormikHelpers<FormValues>
    ) => {
        if (blogContent === "<p><br></p>" || blogContent === "<p></p>") {
            toast.error("Blog content is required", {
                style: {
                    marginTop: "80px",
                },
            });
            setSubmitting(false);
            return;
        } else if (!values.thumbnail) {
            toast.error("Please Upload Thumbnail image", {
                style: {
                    marginTop: "80px",
                },
            });
            setSubmitting(false);
            return;
        } else {
            const formData = new FormData();
            formData.append("title", values.blogTitle);
            formData.append("slug_url", values.slug);
            formData.append("content", blogContent);
            formData.append("metaData", values.blogCode);
            formData.append("summary", values.desc);
            formData.append("metaTitle", values.metaTitle);
            formData.append("metaDescription", values.metaDescription);
            formData.append("thumbnailAlt", values.thumbnailAlt);

            if (values.thumbnail) {
                formData.append("thumbnailImage", values.thumbnail);
            }
            values.topics.forEach((topic) => {
                formData.append("blogTopic", topic);
            });
            values.tags.forEach((tag) => {
                formData.append("blogTag", tag);
            });
            formData.append("readTime", values.readTime);

            console.log(formData, "");

            try {
                await createBlog(formData).unwrap();
                toast.success("Blog created successfully!", {
                    style: {
                        marginTop: "80px",
                    },
                });
                router.push("/dashboard/blog");
            } catch (error) {
                toast.error("Failed to create blog. Please try again later.", {
                    style: {
                        marginTop: "80px",
                    },
                });
                console.error("Failed to create blog:", error);
            } finally {
                setSubmitting(false);
            }
        }
    };

    const handleNext = () => {
        setStep((prev) => prev + 1);
    };

    const handleBack = () => {
        setStep((prev) => prev - 1);
    };

    return (
        <>
            <div id="blog-detail" className="home-page">
                <div className="flex flex-col pr-3">
                    {/* Step Indicator Section */}
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-[#000000] mb-4">
                            Create Blog
                        </h2>
                        <div className="flex flex-col md:flex-row md:items-center items-start justify-start md:space-x-4 border-b border-gray-200 pb-2">
                            {/* Step 1 */}
                            <div className="flex items-center space-x-2">
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${step >= 1 ? "bg-[#52DA62]" : "bg-gray-300"
                                        }`}
                                >
                                    1
                                </div>
                                <span
                                    className={`text-sm ${step >= 1 ? "text-[#07007D]]" : "text-gray-500"
                                        }`}
                                >
                                    Blog Context
                                </span>
                            </div>
                            <span className="text-gray-500">&gt;&gt;</span>

                            {/* Step 2 */}
                            <div className="flex items-center space-x-2">
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${step >= 2 ? "bg-[#52DA62]" : "bg-gray-300"
                                        }`}
                                >
                                    2
                                </div>
                                <span
                                    className={`text-sm ${step >= 2 ? "text-[#07007D]" : "text-gray-500"
                                        }`}
                                >
                                    Blog Title & URL
                                </span>
                            </div>
                            <span className="text-gray-500">&gt;&gt;</span>

                            {/* Step 3 */}
                            <div className="flex items-center space-x-2">
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${step >= 3 ? "bg-[#52DA62]" : "bg-gray-300"
                                        }`}
                                >
                                    3
                                </div>
                                <span
                                    className={`text-sm ${step >= 3 ? "text-[#07007D]" : "text-gray-500"
                                        }`}
                                >
                                    Blog Media & Content
                                </span>
                            </div>
                        </div>
                    </div>
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={onSubmit}
                    >
                        {({ setFieldValue, values, errors, touched, isSubmitting }) => (
                            <Form>
                                <div className="flex flex-col gap-10 ">
                                    <div
                                        className={`${step === 1 ? " flex flex-col gap-8" : "hidden"
                                            }`}
                                    >
                                        <div className="flex flex-col lg:flex-row gap-8">
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8 flex flex-col"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="title"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Blog Title
                                                </label>
                                                <Field
                                                    as={TextField}
                                                    required
                                                    fullWidth
                                                    id="title"
                                                    name="blogTitle"
                                                    placeholder="Blog Title Here"
                                                    error={touched.blogTitle && Boolean(errors.blogTitle)}
                                                    helperText={touched.blogTitle && errors.blogTitle}
                                                    InputProps={{
                                                        sx: {
                                                            borderRadius: "16px",
                                                        },
                                                    }}
                                                />
                                            </div>
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8 flex flex-col"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="summary"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Blog Subtitle
                                                </label>
                                                <Field
                                                    as={TextField}
                                                    required
                                                    fullWidth
                                                    id="summary"
                                                    name="desc"
                                                    placeholder="Blog Subtitle Here"
                                                    error={touched.desc && Boolean(errors.desc)}
                                                    helperText={touched.desc && errors.desc}
                                                    InputProps={{
                                                        sx: {
                                                            borderRadius: "16px",
                                                        },
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col lg:flex-row gap-8">
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="thumbnail"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Blog Thumbnail
                                                </label>
                                                {!values.thumbnail ? (
                                                    <div>
                                                        <DragAndDropFileUpload
                                                            onChange={(e: any) => {
                                                                if (e.target.files) {
                                                                    setFieldValue("thumbnail", e.target.files[0]);
                                                                }
                                                            }}
                                                            type={"image/*"}
                                                            name="thumbnail"
                                                        />
                                                        {touched.thumbnail && errors.thumbnail && (
                                                            <span className="ml-2 text-sm text-red-500">
                                                                {errors.thumbnail as string}
                                                            </span>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="h-16 w-full rounded-xl border border-neutral-200 mb-6 flex items-center justify-between px-4 text-[#3A3A3A]">
                                                        {values.thumbnail.name}
                                                        <button
                                                            onClick={() => setFieldValue("thumbnail", null)}
                                                        >
                                                            <CloseIcon className="cursor-pointer w-6 h-6" />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8 flex flex-col"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="thumbnailAlt"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Blog Thumbnail Alt Text
                                                </label>
                                                <Field
                                                    as={TextField}
                                                    required
                                                    fullWidth
                                                    id="thumbnailAlt"
                                                    name="thumbnailAlt"
                                                    placeholder="Blog Thumbnail Alt Here"
                                                    error={touched.thumbnailAlt && Boolean(errors.thumbnailAlt)}
                                                    helperText={touched.thumbnailAlt && errors.thumbnailAlt}
                                                    InputProps={{
                                                        sx: {
                                                            borderRadius: "16px",
                                                        },
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex justify-end my-10">
                                            <button
                                                type="button"
                                                className="py-2 rounded-lg font-bold w-40 bg-custom-effect hover:scale-105 transition-custom  text-white text-base"
                                                onClick={handleNext}
                                            >
                                                Next
                                            </button>
                                        </div>
                                    </div>
                                    <div
                                        className={`${step === 2 ? " flex flex-col gap-8" : "hidden"
                                            }`}
                                    >
                                        <div
                                            className="rounded-2xl p-8 flex flex-col"
                                            style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                        >
                                            <label
                                                htmlFor="topics"
                                                className="text-[#02347D] font-bold mb-3"
                                            >
                                                Blog Topics
                                            </label>
                                            <FormControl fullWidth>
                                                <Autocomplete
                                                    multiple
                                                    id="checkboxes-topics-demo"
                                                    options={topics?.data || []}
                                                    value={
                                                        (topics?.data || []).filter((topic: any) =>
                                                            values.topics?.includes(topic?._id)
                                                        ) || []
                                                    }
                                                    disableCloseOnSelect
                                                    getOptionLabel={(option: any) => option?.topic}
                                                    isOptionEqualToValue={(option: any, value: any) =>
                                                        option?._id === value?._id
                                                    }
                                                    onChange={(event: any, value: any) =>
                                                        setFieldValue(
                                                            "topics",
                                                            value.map((v: any) => v?._id)
                                                        )
                                                    }
                                                    sx={{
                                                        borderRadius: "16px",
                                                    }}
                                                    renderOption={(props, option, { selected }) => {
                                                        return (
                                                            <li {...props} key={option?._id || option?.topic}>
                                                                <Checkbox
                                                                    icon={icon}
                                                                    checkedIcon={checkedIcon}
                                                                    style={{ marginRight: 8 }}
                                                                    checked={selected}
                                                                />
                                                                {option?.topic}
                                                            </li>
                                                        );
                                                    }}
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params}
                                                            placeholder="Select topics"
                                                            error={touched.topics && Boolean(errors.topics)}
                                                            helperText={touched.topics && errors.topics}
                                                        />
                                                    )}
                                                />
                                            </FormControl>
                                            {touched.topics && errors.topics && (
                                                <span className="ml-2 text-sm text-red-500">
                                                    {errors.topics as string}
                                                </span>
                                            )}
                                        </div>
                                        <div
                                            className="rounded-2xl p-8 flex flex-col"
                                            style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                        >
                                            <label
                                                htmlFor="tags"
                                                className="text-[#02347D] font-bold mb-3"
                                            >
                                                Blog Tags
                                            </label>
                                            <FormControl fullWidth>
                                                <Autocomplete
                                                    multiple
                                                    id="checkboxes-tags-demo"
                                                    options={tags?.data || []}
                                                    value={
                                                        (tags?.data || []).filter((tag: any) =>
                                                            values.tags?.includes(tag?._id)
                                                        ) || []
                                                    }
                                                    disableCloseOnSelect
                                                    getOptionLabel={(option: any) => option?.tag}
                                                    isOptionEqualToValue={(option: any, value: any) =>
                                                        option?._id === value?._id
                                                    }
                                                    onChange={(event: any, value: any) =>
                                                        setFieldValue(
                                                            "tags",
                                                            value.map((v: any) => v?._id)
                                                        )
                                                    }
                                                    sx={{
                                                        borderRadius: "16px",
                                                    }}
                                                    renderOption={(props, option, { selected }) => {
                                                        return (
                                                            <li {...props} key={option?._id || option?.tag}>
                                                                <Checkbox
                                                                    icon={icon}
                                                                    checkedIcon={checkedIcon}
                                                                    style={{ marginRight: 8 }}
                                                                    checked={selected}
                                                                />
                                                                {option?.tag}
                                                            </li>
                                                        );
                                                    }}
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params}
                                                            placeholder="Select tags"
                                                            error={touched.tags && Boolean(errors.tags)}
                                                            helperText={touched.tags && errors.tags}
                                                        />
                                                    )}
                                                />
                                            </FormControl>
                                            {touched.tags && errors.tags && (
                                                <span className="ml-2 text-sm text-red-500">
                                                    {errors.tags as string}
                                                </span>
                                            )}
                                        </div>
                                        <div
                                            className="rounded-2xl p-8 py-0 relative"
                                            style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                        >

                                            <div className="mt-1 relative">
                                                <ContentEditor
                                                    model={blogContent}
                                                    onModelChange={setBlogContent}
                                                />
                                            </div>
                                        </div>

                                        <div
                                            className="rounded-2xl p-8 flex flex-col"
                                            style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                        >
                                            <label
                                                htmlFor="slug"
                                                className="text-[#02347D] font-bold mb-3"
                                            >
                                                Blog Slug
                                            </label>
                                            <Field
                                                as={TextField}
                                                required
                                                fullWidth
                                                id="slug"
                                                name="slug"
                                                placeholder="Blog Slug Here"
                                                error={touched.slug && Boolean(errors.slug)}
                                                helperText={touched.slug && errors.slug}
                                                InputProps={{
                                                    sx: {
                                                        borderRadius: "16px",
                                                    },
                                                }}
                                            />
                                        </div>
                                        <div className="flex justify-between my-10">
                                            <button
                                                type="button"
                                                className="border-gradient py-2 w-32 rounded-lg"
                                                onClick={handleBack}
                                            >
                                                <div className="text-gradient font-bold">Back</div>
                                            </button>
                                            <button
                                                type="button"
                                                className="py-2 rounded-lg font-bold w-40 bg-custom-effect hover:scale-105 transition-custom  text-white text-base"
                                                onClick={handleNext}
                                            >
                                                Next
                                            </button>
                                        </div>
                                    </div>
                                    <div
                                        className={`${step === 3 ? " flex flex-col gap-8" : "hidden"
                                            }`}
                                    >
                                        <div className="flex flex-col lg:flex-row gap-8">
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="blogCode"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Blog FAQ Schema
                                                </label>
                                                <div className="mt-1">
                                                    <Field
                                                        as="textarea"
                                                        name="blogCode"
                                                        placeholder="Start writing..."
                                                        className="w-full h-[150px] border rounded-lg p-2"
                                                        maxLength={150}
                                                    />
                                                    {touched.blogCode && errors.blogCode && (
                                                        <span className="ml-2 text-sm text-red-500">
                                                            {errors.blogCode}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8 flex flex-col"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="readTime"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Blog Read Time (in min)
                                                </label>
                                                <Field
                                                    as={TextField}
                                                    required
                                                    fullWidth
                                                    id="readTime"
                                                    name="readTime"
                                                    type="number" // Restrict to numbers
                                                    placeholder="Enter Blog read time in min"
                                                    error={touched.readTime && Boolean(errors.readTime)}
                                                    helperText={touched.readTime && errors.readTime}
                                                    inputProps={{
                                                        min: 1, // Ensures only positive numbers greater than 0
                                                        step: 1, // Optional: Allows only whole numbers
                                                    }}
                                                    InputProps={{
                                                        sx: {
                                                            borderRadius: "16px",
                                                        },
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col lg:flex-row gap-8">
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8 flex flex-col"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="metaTitle"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Meta Title
                                                </label>
                                                <Field
                                                    as={TextField}
                                                    required
                                                    fullWidth
                                                    id="metaTitle"
                                                    name="metaTitle"
                                                    placeholder="Enter meta title for SEO"
                                                    error={touched.metaTitle && Boolean(errors.metaTitle)}
                                                    helperText={touched.metaTitle && errors.metaTitle}
                                                    InputProps={{
                                                        sx: {
                                                            borderRadius: "16px",
                                                        },
                                                    }}
                                                />
                                            </div>
                                            <div
                                                className="w-full lg:w-1/2 rounded-2xl p-8 flex flex-col"
                                                style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                                            >
                                                <label
                                                    htmlFor="metaDescription"
                                                    className="text-[#02347D] font-bold mb-3"
                                                >
                                                    Meta Description
                                                </label>
                                                <Field
                                                    as={TextField}
                                                    required
                                                    fullWidth
                                                    id="metaDescription"
                                                    name="metaDescription"
                                                    placeholder="Enter meta description for SEO"
                                                    multiline
                                                    rows={1}
                                                    error={touched.metaDescription && Boolean(errors.metaDescription)}
                                                    helperText={touched.metaDescription && errors.metaDescription}
                                                    InputProps={{
                                                        sx: {
                                                            borderRadius: "16px",
                                                        },
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex justify-between my-10">
                                            <button
                                                type="button"
                                                className="border-gradient py-2 w-32 rounded-lg"
                                                onClick={handleBack}
                                            >
                                                <div className="text-gradient font-bold">Back</div>
                                            </button>
                                            <button
                                                type="submit"
                                                className="py-2 rounded-lg font-bold w-40 bg-custom-effect hover:scale-105 transition-custom  text-white text-base"
                                                disabled={isLoading || isSubmitting}
                                            >
                                                Submit
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
                <style>{`
            .autocomplete .MuiOutlinedInput-root{
            border-radius: 16px !important;
            }`}</style>
            </div>
        </>
    );
};

export default CreateBlog;