import { createAuthClient } from "better-auth/client";
import { username } from "better-auth/plugins";

export const authClient = createAuthClient({
  plugins: [username({ minUsernameLength: 3, maxUsernameLength: 30 })],
});
