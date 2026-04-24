import { useState } from 'react';
import CodeEditor from '../../components/ide/CodeEditor';
import RunButton from '../../components/ide/RunButton';
import OutputPanel from '../../components/ide/OutputPanel';
import HintModal from '../../components/modals/HintModal';
import { runChallenge } from '../compiler/testCaseRunner';

const LessonChallenge = ({ challenge, code, onCodeChange, onPass, onAttempt, insertCommand, onEditorFocus }) => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const run = async () => {
    setLoading(true);
    const verdict = await runChallenge(code, challenge.testCases);
    setResult(verdict.message);
    onAttempt(verdict.passed);
    if (verdict.passed) onPass();
    setLoading(false);
  };

  return (
    <section className="neu-card p-4">
      <p className="mb-2">{challenge.description}</p>
      <CodeEditor value={code} onChange={onCodeChange} insertCommand={insertCommand} onFocus={onEditorFocus} />
      <div className="mt-3 flex gap-2">
        <RunButton loading={loading} onClick={run} />
        <button onClick={() => setShowHint(true)} className="rounded-2xl bg-gray-200 px-4 py-2">ดู Hint</button>
      </div>
      <OutputPanel result={result} />
      <HintModal open={showHint} hint={challenge.hint} onClose={() => setShowHint(false)} />
    </section>
  );
};

export default LessonChallenge;
