import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(
    EditorState.createEmpty()
  );

  const onEditorStateChange = (state: EditorState) => {
    setEditorState(state);
  };

  const getContent = () => {
    return JSON.stringify(convertToRaw(editorState.getCurrentContent()));
  };

  return (
    <div className="border p-4 rounded-md">
      <Toolbar>
        {
          // Add toolbar buttons here
        }
      </Toolbar>
      <Editor
        editorState={editorState}
        onChange={onEditorStateChange}
        plugins={[toolbarPlugin]}
        ariaLabel="Rich text editor"
      />
      <button className="mt-4 bg-blue-500 text-white p-2 rounded" onClick={() => console.log(getContent())}>
        Log Content
      </button>
    </div>
  );
};

export default RichTextEditor;
