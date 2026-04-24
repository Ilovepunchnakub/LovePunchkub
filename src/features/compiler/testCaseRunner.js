import { submitCode } from './judge0Service';
import { normalizeOutput } from '../../utils/outputNormalizer';

export const runChallenge = async (sourceCode, testCases) => {
  for (let i = 0; i < testCases.length; i += 1) {
    const tc = testCases[i];
    const output = await submitCode({ source_code: sourceCode, stdin: tc.input });
    const actual = normalizeOutput(output.stdout || output.stderr || '');
    const expected = normalizeOutput(tc.expectedOutput);
    if (actual !== expected) {
      return { passed: false, message: `❌ Test ${i + 1} ไม่ผ่าน
คาดหวัง: ${expected}
ได้: ${actual}` };
    }
  }
  return { passed: true, message: '✅ ผ่านทุก Test Case!' };
};
