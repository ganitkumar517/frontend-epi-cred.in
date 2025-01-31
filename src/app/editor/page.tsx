"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import axios from "axios";

const FroalaEditorComponent = dynamic(() => import("react-froala-wysiwyg"), {
  ssr: false,
});

// Import Froala CSS & Plugins
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";
import "froala-editor/js/plugins/image.min.js";
import "froala-editor/js/plugins/table.min.js";
import "froala-editor/js/plugins/emoticons.min.js";
import "froala-editor/js/plugins/link.min.js";
import "froala-editor/js/plugins/align.min.js";
import "froala-editor/js/plugins/lists.min.js";
import "froala-editor/js/plugins/colors.min.js";
import "froala-editor/js/plugins/video.min.js";
import "froala-editor/js/plugins/code_view.min.js";
import "froala-editor/js/plugins/fullscreen.min.js";
import "froala-editor/js/plugins/char_counter.min.js";

const FroalaEditor = () => {
  const [content, setContent] = useState("");

  // ✅ Image Upload Handler (Cloudinary)
  const handleImageUpload = (image, insertImage) => {
    const formData = new FormData();
    formData.append("image", image);

    axios
      .post("/store/api/upload", formData)
      .then((response) => {
        insertImage(response.data.url);
      })
      .catch((error) => console.error("Upload Error:", error));
  };

  return (
    <FroalaEditorComponent
      model={content}
      onModelChange={(newContent) => setContent(newContent)}
      config={{
        placeholderText: "Start writing...",
        height: 400,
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
        ],
        toolbarButtons: [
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
        imageUpload: true,
        imageUploadMethod: "POST",
        imageUploadURL: "/store/api/upload",
        imageUploadParams: {},
      }}
    />
  );
};

export default FroalaEditor;
