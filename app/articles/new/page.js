// src/app/articles/new/page.tsx (App Router)
'use client';

import WysiwygEditor from '@/app/components/WysiwygEditor';
import { useState } from 'react';

export default function CreateArticlePage() {
  const [title, setTitle] = useState('');
  const [htmlBody, setHtmlBody] = useState(''); // <- ini hasil editor

  const handleSubmit = async () => {
    // kirim ke backend
    const payload = {
      page_title: title,
      article_detail: htmlBody, // simpan sebagai HTML
    };

    const res = await fetch('/api/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // handle response...
  };

  return (
    <div className="max-w-3xl p-6 space-y-4">
      <input
        className="w-full border rounded p-2"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <WysiwygEditor value={''} onChange={setHtmlBody} />

      <div className="flex justify-end">
        <button onClick={handleSubmit} className="px-4 py-2 rounded bg-blue-600 text-white">
          Save
        </button>
      </div>
    </div>
  );
}
