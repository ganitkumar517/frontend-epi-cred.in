"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import blogImage from "/public/blog/create-blog-image.svg";
import { Formik, Form, Field, FormikHelpers } from "formik";
import "react-quill/dist/quill.snow.css";
import { Autocomplete, Checkbox, FormControl, TextField } from "@mui/material";
import * as Yup from "yup";
import dynamic from "next/dynamic";
import CloseIcon from "@mui/icons-material/Close";
import {
  useCreateBlogMutation,
  useGetAllTopicQuery,
} from "@/store/api/blogApi";
import Nav from "@/components/common/Nav";
import Footer from "@/components/common/Footer";
import toast from "react-hot-toast";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import '@/app/blog/[blogId]/style.css'

const FroalaEditorComponent = dynamic(
  async () => {
    // Import Froala styles and plugins only on client side
    await import("froala-editor/css/froala_style.min.css");
    await import("froala-editor/css/froala_editor.pkgd.min.css");
    await import("froala-editor/js/plugins/image.min.js");
    await import("froala-editor/js/plugins/table.min.js");
    await import("froala-editor/js/plugins/emoticons.min.js");
    await import("froala-editor/js/plugins/link.min.js");
    await import("froala-editor/js/plugins/align.min.js");
    await import("froala-editor/js/plugins/lists.min.js");
    await import("froala-editor/js/plugins/colors.min.js");
    await import("froala-editor/js/plugins/video.min.js");
    await import("froala-editor/js/plugins/code_view.min.js");
    await import("froala-editor/js/plugins/fullscreen.min.js");
    await import("froala-editor/js/plugins/char_counter.min.js");
    await import("froala-editor/js/plugins/paragraph_format.min.js");

    return import("react-froala-wysiwyg");
  },
  {
    ssr: false,
    loading: () => <p>Loading editor...</p>
  }
);

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;


const DragAndDropFileUpload = dynamic(
  () => import("@/utils/DragAndDropFileUpload"),
  { ssr: false }
);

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
  readTime: string;
  blogCode: string;
  metaTitle: string;
  metaDescription: string;
  thumbnailAlt: string;
}



const validationSchema = Yup.object().shape({
  blogTitle: Yup.string().required("Title is required"),
  slug: Yup.string().required("Slug is required"),
  desc: Yup.string().required("Subtitle is required"),
  thumbnail: Yup.mixed().required("Thumbnail is required").nullable(),
  topics: Yup.array()
    .min(1, "At least one topic is required")
    .required("Topics are required"),
  readTime: Yup.string().required("Read Duration is required"),
  blogCode: Yup.string().required("Meta Description is required"),
  metaTitle: Yup.string().required("Meta Title is required"),
  metaDescription: Yup.string().required("Meta Description is required"),
  thumbnailAlt: Yup.string().required("Blog Thumbnail Alt is required")
});

const CreateBlog: React.FC = () => {
  const router = useRouter();
  const [createBlog, { isLoading }] = useCreateBlogMutation();
  const { data: topics } = useGetAllTopicQuery(null);
  const [blogContent, setBlogContent] = useState<string>("");

  const initialValues: FormValues = {
    blogTitle: "",
    slug: "",
    desc: "",
    thumbnail: null,
    topics: [],
    readTime: "",
    blogCode: "",
    metaTitle: "",
    metaDescription: "",
    thumbnailAlt: ""
  };

  const onSubmit = async (
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>
  ) => {
    if (blogContent === "<p><br></p>") {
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
      formData.append("readTime", values.readTime);

      console.log(formData, "");

      try {
        await createBlog(formData).unwrap();
        toast.success("Blog created successfully!", {
          style: {
            marginTop: "80px",
          },
        });

        // Handle success (e.g., show a success message, redirect)
        router.push("/dashboard/blog");
      } catch (error) {
        toast.error("Failed to create blog. Please try again later.", {
          style: {
            marginTop: "80px",
          },
        });
        // Handle error (e.g., show an error message)
        console.error("Failed to create blog:", error);
      } finally {
        setSubmitting(false);
      }
    }
  };
  return (
    <Nav>
      <head>
        <title>Effortlessly Publish Blogs with EpicRed -Fast & Easy Blogging</title>
        <meta
          name="description"
          content="Stop Struggling with Blogging! EpicRed Offers Fast, Easy, and Effortless Blog Publishing. Create, Publish, and Share Your Content Seamlessly."
        />
        <meta
          property="og:title"
          content="Effortlessly Publish Blogs with EpicRed -Fast & Easy Blogging"
        />
        <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg" />
        <meta
          property="og:description"
          content="Stop Struggling with Blogging! EpicRed Offers Fast, Easy, and Effortless Blog Publishing. Create, Publish, and Share Your Content Seamlessly."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://epicred.in/blog/create" />
      </head>
      <div id='blog-detail' className="home-page">
        <div
          style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
          className="flex justify-between flex-col-reverse md:flex-row"
        >
          <div className="flex flex-col gap-6 justify-center mx-4 lg:mx-32">
            <h2 className="text-4xl font-bold text-gradient py-2 text-center md:text-start">
              EpiCred Blogs
            </h2>
            <p className="text-xl text-[#3A3A3A] text-justify">
              Write engaging blogs for us and earn many exciting rewards. Earn
              special rewards for a trending blog.
            </p>
          </div>
          <div className="md:mr-10">
            <Image src={blogImage} alt="Create Blog" />
          </div>
        </div>
        <div className="flex flex-col md:mx-auto md:w-4/5 lg:w-2/3 mx-5">
          <p className="text-2xl text-[#3A3A3A] my-10">
            Fill the details for get your blog verify.
          </p>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            {({ setFieldValue, values, errors, touched, isSubmitting }) => (
              <Form>
                <div className="flex flex-col gap-10">
                  <div
                    className="rounded-2xl p-8 flex flex-col"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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
                    className="rounded-2xl p-8 flex flex-col"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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

                  <div
                    className="rounded-2xl p-8"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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
                        <div onClick={() => setFieldValue("thumbnail", null)}>
                          <CloseIcon className="cursor-pointer" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    className="rounded-2xl p-8 flex flex-col"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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

                  <div
                    className="rounded-2xl p-8 flex flex-col autocomplete"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
                      Blog Topics
                    </label>
                    <FormControl fullWidth>
                      <Autocomplete
                        multiple
                        id="checkboxes-tags-demo"
                        options={topics?.data || []}
                        defaultValue={[]}
                        disableCloseOnSelect
                        getOptionLabel={(option: any) => option?.topic}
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
                    className="rounded-2xl p-8 h-[400px]"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold">
                      Blog Content
                    </label>
                    <div className="mt-1">
                      <FroalaEditorComponent
                        model={blogContent}
                        onModelChange={setBlogContent}
                        config={{
                          placeholderText: "Start writing...",
                          height: 200,
                          charCounterCount: true, // ✅ Character Counter
                          pluginsEnabled: [
                            "image",
                            "table",
                            "emoticons",
                            "link",
                            "align",
                            "lists",
                            "colors",
                            "video",
                            "codeView",
                            "fullscreen",
                            "charCounter",
                            "paragraphFormat",
                          ],
                          toolbarButtons: [
                            "paragraphFormat",
                            "bold",
                            "italic",
                            "underline",
                            "strikeThrough",
                            "align",
                            "formatOL",
                            "formatUL",
                            "insertImage",
                            "insertVideo",
                            "insertTable",
                            "insertLink",
                            "insertEmoticons",
                            "color",
                            "html",
                            "fullscreen",
                          ],
                          paragraphFormat: {
                            N: 'Normal',
                            H1: 'Heading 1',
                            H2: 'Heading 2',
                            H3: 'Heading 3',
                            H4: 'Heading 4',
                          },
                          imageAllowedTypes: ["jpeg", "jpg", "png", "gif", "svg", "webp"],
                          imageUploadURL: "https://api.epicred.in/api/v1/blog/upload-image", // Your backend API
                          imageUploadMethod: "POST", // Ensures a POST request
                          imageUploadParams: {
                            dataBaseName: "blog-text-editor-images", // If using Cloudinary presets (optional)
                          },
                        }}
                      />
                      {blogContent === "<p><br></p>" && (
                        <span className="ml-2 text-sm text-red-500">
                          Content is required
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className="rounded-2xl p-8 flex flex-col"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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

                  <div
                    className="rounded-2xl p-8"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold">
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
                    className="rounded-2xl p-8 flex flex-col"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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

                  <div
                    className="rounded-2xl p-8 flex flex-col"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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
                    className="rounded-2xl p-8 flex flex-col"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold mb-1">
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
                    onClick={() => router.push("/dashboard/blog")}
                  >
                    <div className="text-gradient font-bold">Back</div>
                  </button>
                  <button
                    type="submit"
                    className="py-2 rounded-lg font-bold w-40 text-white bg-custom-effect"
                    disabled={isLoading || isSubmitting}
                  >
                    Submit
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
      <style>{`
            .autocomplete .MuiOutlinedInput-root{
            border-radius: 16px !important;
            }`}</style>
      <Footer />
    </Nav>
  );
};

export default CreateBlog;
