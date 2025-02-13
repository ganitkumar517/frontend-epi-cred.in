"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import blogImage from "/public/blog/create-blog-image.svg";
import { Formik, Form, Field, FormikHelpers } from "formik";
import "react-quill/dist/quill.snow.css";
import { Autocomplete, Checkbox, FormControl, TextField } from "@mui/material";
import * as Yup from "yup";
import dynamic from "next/dynamic";
import CloseIcon from "@mui/icons-material/Close";
import {
  useEditBlogMutation,
  useGetAllTopicQuery,
  useGetBlogByIdMutation,
} from "@/store/api/blogApi";
import Nav from "@/components/common/Nav";
import Footer from "@/components/common/Footer";
import toast from "react-hot-toast";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import '../../[blogId]/style.css'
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
  name: string;
  email: string;
  mobile: string;
  topics: string[];
  readTime: string;
}



const validationSchema = Yup.object().shape({
  blogTitle: Yup.string().required("Title is required"),
  slug: Yup.string().required("Slug is required"),
  desc: Yup.string().required("Subtitle is required"),
  thumbnail: Yup.mixed().required("Thumbnail is required").nullable(),
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  mobile: Yup.string().required("Mobile number is required"),
  topics: Yup.array()
    .min(1, "At least one topic is required")
    .required("Topics are required"),
  readTime: Yup.string().required("Read Duration is required"),
});

const CreateBlog: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const [editBlog, { isLoading }] = useEditBlogMutation();
  const { data: topics } = useGetAllTopicQuery(null);
  const [blogContent, setBlogContent] = useState<string>("");
  const [blogCode, setBlogCode] = useState<string>("");
  const [getBlogById, { isLoading: isLoadingBlog }] = useGetBlogByIdMutation();
  const [initialBlogData, setInitialBlogData] = useState<FormValues>({
    blogTitle: "",
    slug: "",
    desc: "",
    thumbnail: null,
    name: "",
    email: "",
    mobile: "",
    topics: [],
    readTime: "",
  });
  const [thumbnailFile, setThumbnailFile] = useState<{ url: string; name: string } | null>(null);


  const initialValues = initialBlogData;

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
    } else if (blogCode === "<p><br></p>") {
      toast.error("Meta code is required", {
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
      if (!params?.edit) {
        toast.error("Blog ID is missing");
        setSubmitting(false);
        return;
      }

      const formData = new FormData();
      formData.append("blogId", params.edit as string);
      formData.append("title", values.blogTitle);
      formData.append("slug_url", values.slug);
      formData.append("content", blogContent);
      formData.append("metaData", blogCode);
      formData.append("summary", values.desc);
      if (values.thumbnail) {
        formData.append("thumbnailImage", values.thumbnail);
      }
      formData.append("userName", values.name);
      formData.append("email", values.email);
      formData.append("phoneNumber", values.mobile);
      values.topics.forEach((topic: any) => {
        formData.append("blogTopic", topic._id);
      });
      formData.append("readTime", values.readTime);

      console.log(formData, "");

      try {
        await editBlog(formData).unwrap();
        toast.success("Blog updated successfully!", {
          style: {
            marginTop: "80px",
          },
        });

        router.push("/blog");
      } catch (error) {
        toast.error("Failed to update blog. Please try again later.", {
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
  useEffect(() => {
    const fetchBlogData = async () => {
      const response = await getBlogById({ blogId: params.edit as string });
      const blog = response.data.data;
      console.log(blog.topic, 'this is data')
      setInitialBlogData({
        blogTitle: blog.title,
        slug: blog.slug_url,
        desc: blog.summary,
        thumbnail: blog.thumbnail_url,
        name: blog.userName,
        email: blog.email,
        mobile: blog.phoneNumber,
        topics: blog.topic.map((t: any) => ({ _id: t._id, topic: t.topic })),
        readTime: blog.readTime
      });

      setBlogContent(blog.content);
      setBlogCode(blog.metaData);

      if (blog.thumbnail_url) {
        setThumbnailFile({
          url: blog.thumbnail_url,
          name: blog.thumbnail_url.split('/').pop() || 'thumbnail'
        });
      }
    };
    fetchBlogData();
  }, []);

  if (isLoadingBlog) {
    return <div>loading...</div>
  }
  return (
    <Nav>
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
            enableReinitialize={true}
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
                    {!thumbnailFile ? (
                      <div>
                        <DragAndDropFileUpload
                          onChange={(e: any) => {
                            if (e.target.files) {
                              setFieldValue("thumbnail", e.target.files[0]);
                              setThumbnailFile({
                                url: URL.createObjectURL(e.target.files[0]),
                                name: e.target.files[0].name
                              });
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
                        <a href={thumbnailFile.url} target="_blank" rel="noopener noreferrer">
                          {thumbnailFile.name}
                        </a>
                        <div onClick={() => {
                          setThumbnailFile(null);
                          setFieldValue("thumbnail", null);
                        }}>
                          <CloseIcon className="cursor-pointer" />
                        </div>
                      </div>
                    )}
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
                        value={values.topics}
                        id="checkboxes-tags-demo"
                        options={topics?.data || []}
                        defaultValue={[]}
                        disableCloseOnSelect
                        getOptionLabel={(option: any) => option?.topic}
                        onChange={(event: any, value: any) =>
                          setFieldValue(
                            "topics",
                            value.map((v: any) => ({ _id: v?._id, topic: v.topic }))
                          )
                        }
                        sx={{
                          borderRadius: "16px",
                        }}
                        renderOption={(props, option, { selected }) => {
                          console.log(props, option, selected, 'sel.ectbar')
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
                    className="rounded-2xl p-8 h-[400px]"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <label className="text-[#02347D] font-bold">
                      Blog Meta Code
                    </label>
                    <div className="mt-1">
                      <FroalaEditorComponent
                        model={blogCode}
                        onModelChange={setBlogCode}
                        config={{
                          placeholderText: "Start writing...",
                          height: 200,
                          charCounterCount: true, // ✅ Character Counter
                          pluginsEnabled: ["codeView"],
                          toolbarButtons: ["html", "fullscreen"],
                        }}
                      />
                      {blogCode === "<p><br></p>" && (
                        <span className="ml-2 text-sm text-red-500">
                          Code is required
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
                    className="rounded-xl flex flex-col gap-5 p-8"
                    style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}
                  >
                    <div className=" flex flex-col gap-1">
                      <label className="text-[#02347D] font-bold">
                        Your Name
                      </label>
                      <Field
                        as={TextField}
                        required
                        fullWidth
                        id="name"
                        name="name"
                        sx={{ borderRadius: "16px" }}
                        placeholder="Your name here"
                        error={touched.name && Boolean(errors.name)}
                        helperText={touched.name && errors.name}
                        InputProps={{
                          sx: {
                            borderRadius: "16px",
                          },
                        }}
                      />
                    </div>

                    <div className=" flex flex-col gap-1">
                      <label className="text-[#02347D] font-bold">
                        Your Email
                      </label>
                      <Field
                        as={TextField}
                        required
                        fullWidth
                        id="email"
                        name="email"
                        sx={{ borderRadius: "16px" }}
                        placeholder="Your email here"
                        error={touched.email && Boolean(errors.email)}
                        helperText={touched.email && errors.email}
                        InputProps={{
                          sx: {
                            borderRadius: "16px",
                          },
                        }}
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[#02347D] font-bold">
                        Your Mobile Number
                      </label>
                      <Field
                        as={TextField}
                        required
                        fullWidth
                        id="mobile"
                        name="mobile"
                        type="tel" // Use type 'tel' to restrict the input to numbers on mobile
                        placeholder="Your mobile number here"
                        error={touched.mobile && Boolean(errors.mobile)}
                        helperText={touched.mobile && errors.mobile}
                        inputProps={{
                          maxLength: 10, // Limit input to 10 digits
                        }}
                        InputProps={{
                          sx: {
                            borderRadius: "16px",
                          },
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between my-10">
                  <button
                    type="button"
                    className="border-gradient py-2 w-32 rounded-lg"
                    onClick={() => router.push("/blog")}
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
