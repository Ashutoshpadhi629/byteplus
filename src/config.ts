/*
 * On initiation. `engine` is not attached to any project or room for any specific user.
 *
 * Values come from Vite env vars (see .env.example). RTC tokens are short-lived:
 * generate them on a server with your AppKey and never commit them.
 */

const parseTokens = (raw: string | undefined): { userId: string; token: string }[] => {
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    console.error('VITE_RTC_TOKENS must be a JSON array of { userId, token }');
    return [];
  }
};

const config = {
  appId: import.meta.env.VITE_RTC_APP_ID ?? '',
  roomId: import.meta.env.VITE_RTC_ROOM_ID ?? 'test-room',
  tokens: parseTokens(import.meta.env.VITE_RTC_TOKENS),
};
export default config;
