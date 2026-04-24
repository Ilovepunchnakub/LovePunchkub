import { APP_CONSTANTS } from '../../utils/constants';

const headers = {
  'Content-Type': 'application/json',
  'X-RapidAPI-Key': APP_CONSTANTS.judge0ApiKey || '',
};

const runFrontendOnly = (sourceCode) => ({
  stdout: sourceCode.includes('Hello, World!') ? 'Hello, World!\n' : '',
  stderr: sourceCode.includes('main') ? '' : 'missing main function',
});

export const submitCode = async ({ source_code, stdin = '' }) => {
  if (!APP_CONSTANTS.judge0ApiUrl) return runFrontendOnly(source_code);
  const response = await fetch(`${APP_CONSTANTS.judge0ApiUrl}/submissions?base64_encoded=false&wait=true`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ source_code, language_id: 50, stdin }),
  });
  return response.json();
};
