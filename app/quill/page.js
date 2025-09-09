"use client";

import { useState } from "react";
import QuillEditor from "../components/QuillEditor";

export default function Page() {
  const [content, setContent] = useState("");

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">WYSIWYG Editor</h1>
      <QuillEditor value={content} onChange={setContent} />
      <div className="mt-4 p-2 border rounded">
        <h2 className="font-semibold">Preview:</h2>
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  );
}
