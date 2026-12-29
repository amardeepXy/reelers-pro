import z from "zod";

export type AuthFormMode = "signin" | "signup";

export const createAuthFormSchema = (mode: AuthFormMode) =>
  z
    .object({
      name: z.string(),
      username: z.string(),
      email: z.string(),
      identifier: z.string(),
      password: z.string(),
    })
    .superRefine((values, context) => {
      const addFieldIssue = (path: string, message: string) => {
        context.addIssue({ code: "custom", path: [path], message });
      };

      if (mode === "signup") {
        if (!values.name.trim()) {
          addFieldIssue("name", "Enter your name.");
        }

        const username = values.username.trim();
        if (username.length < 3 || username.length > 30) {
          addFieldIssue("username", "Use 3 to 30 characters.");
        } else if (!/^[a-zA-Z0-9_.]+$/.test(username)) {
          addFieldIssue(
            "username",
            "Use letters, numbers, periods, and underscores only.",
          );
        }

        if (!z.email().safeParse(values.email.trim()).success) {
          addFieldIssue("email", "Enter a valid email address.");
        }

        if (values.password.length < 8) {
          addFieldIssue("password", "Use at least 8 characters.");
        }
        return;
      }

      const identifier = values.identifier.trim();
      if (!identifier) {
        addFieldIssue("identifier", "Enter your email or username.");
      } else if (identifier.includes("@")) {
        if (!z.email().safeParse(identifier).success) {
          addFieldIssue("identifier", "Enter a valid email address.");
        }
      } else if (
        identifier.length < 3 ||
        !/^[a-zA-Z0-9_.]+$/.test(identifier)
      ) {
        addFieldIssue("identifier", "Enter a valid username or email.");
      }

      if (!values.password) {
        addFieldIssue("password", "Enter your password.");
      }
    });

export type AuthFormValues = z.infer<ReturnType<typeof createAuthFormSchema>>;
