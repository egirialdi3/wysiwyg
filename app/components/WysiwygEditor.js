// src/components/WysiwygEditor.tsx
'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useMemo, useState } from 'react';
import { EditorState, convertToRaw, ContentState } from 'draft-js';
import draftToHtml from 'draftjs-to-html';

const Editor = dynamic(
    () => import('react-draft-wysiwyg').then(m => m.Editor),
    { ssr: false }
);

export default function WysiwygEditor({
    value,
    onChange,
    placeholder = 'Tulis konten di sini...',
    readOnly = false,
}) {
    const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

    // Inisialisasi dari HTML ketika value berubah (mode edit)
    useEffect(() => {
        let mounted = true;
        (async () => {
            if (!value) return;
            const { ContentState, convertFromHTML } = await import('draft-js');
            const blocks = convertFromHTML(value);
            const content = ContentState.createFromBlockArray(blocks.contentBlocks, blocks.entityMap);
            if (mounted) setEditorState(EditorState.createWithContent(content));
        })();
        return () => { mounted = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    // Tiap perubahan → kirim HTML ke parent
    const handleChange = (state) => {
        setEditorState(state);
        if (onChange) {
            const raw = convertToRaw(state.getCurrentContent());
            const html = draftToHtml(raw);
            onChange(html);
        }
    };

    return (
        <div className="border rounded-md">
            <Editor
                editorState={editorState}
                onEditorStateChange={handleChange}
                readOnly={readOnly}
                toolbarHidden={readOnly}
                placeholder={placeholder}
                toolbar={{
    options: [
      'inline',
    //   'blockType',
    //   'fontSize',
    //   'fontFamily',
      'list',
      'textAlign',
    //   'link',
    //   'emoji',
    //   'image',
      'history'
    ],
    inline: {
      options: [
        'bold', 'italic', 'underline'
      ],
    },
    blockType: {
      inDropdown: true,
      options: ['Normal', 'H1', 'H2', 'H3', 'Blockquote', 'Code'],
    },
    fontSize: { inDropdown: false },
    fontFamily: { inDropdown: true },
    list: { options: ['unordered', 'ordered'] },
    textAlign: { options: ['left', 'center', 'right', 'justify'] },
    link: { inDropdown: false },
    emoji: {},
    image: {
      uploadEnabled: true,
      previewImage: true,
      inputAccept: 'image/*',
      alt: { present: true, mandatory: false },
    },
    history: { options: ['undo', 'redo'] },
  }}
                wrapperClassName="rdw-wrapper"
                editorClassName="rdw-editor px-3 py-2 min-h-[160px]"
                toolbarClassName="rdw-toolbar"
            />
        </div>
    );
}
