import { useEffect, useRef } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';

const mapToken = (token, from, to) => {
  if (token === 'Tab') return { insert: '  ', from, to };
  if (token === 'Enter') return { insert: '\n', from, to };
  if (token === '←') return { cursor: Math.max(0, from - 1) };
  if (token === '→') return { cursor: from + 1 };
  return { insert: token, from, to };
};

const CodeEditor = ({ value, onChange, onFocus, insertCommand }) => {
  const editorRef = useRef(null);

  useEffect(() => {
    if (!insertCommand?.token || !editorRef.current) return;
    const view = editorRef.current;
    const { from, to } = view.state.selection.main;
    const action = mapToken(insertCommand.token, from, to);
    if (action.cursor !== undefined) {
      view.dispatch({ selection: { anchor: action.cursor } });
      return;
    }
    view.dispatch({ changes: { from: action.from, to: action.to, insert: action.insert } });
    view.focus();
  }, [insertCommand]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/40">
      <CodeMirror
        value={value}
        height="280px"
        theme="light"
        extensions={[cpp()]}
        onCreateEditor={(view) => { editorRef.current = view; }}
        basicSetup={{ lineNumbers: true, bracketMatching: true, autocompletion: true }}
        onFocus={onFocus}
        onChange={onChange}
      />
    </div>
  );
};

export default CodeEditor;
