import { z } from "zod";

export const requestSignInDtoSchema = z.object({
  email: z
    .string({
      error: "auth.signIn.validation.emailRequired",
    })
    .min(3, {
      message: "auth.signIn.validation.emailMin",
    })
    .max(255, {
      message: "auth.signIn.validation.emailMax",
    }),
  password: z
    .string({
      error: "auth.signIn.validation.passwordRequired",
    })
    .min(8, {
      error: "auth.signIn.validation.passwordMin",
    })
    .max(32, {
      error: "auth.signIn.validation.passwordMax",
    }),
});

export const requestSignUpDtoSchema = z
  .object({
    firstName: z
      .string({
        error: "auth.signUp.validation.firstNameRequired",
      })
      .min(3, { message: "auth.signUp.validation.firstNameMin" })
      .max(50, { message: "auth.signUp.validation.firstNameMax" }),
    lastName: z
      .string({
        error: "auth.signUp.validation.lastNameRequired",
      })
      .min(3, { message: "auth.signUp.validation.lastNameMin" })
      .max(50, { message: "auth.signUp.validation.lastNameMax" }),
    email: z
      .string({
        error: "auth.signUp.validation.emailRequired",
      })
      .min(3, { message: "auth.signUp.validation.emailMin" })
      .max(255, { message: "auth.signUp.validation.emailMax" })
      .email({ message: "auth.signUp.validation.emailInvalid" }),

    username: z
      .string({
        error: "auth.signUp.validation.usernameRequired",
      })
      .min(3, { message: "auth.signUp.validation.usernameMin" })
      .max(50, { message: "auth.signUp.validation.usernameMax" }),

    password: z
      .string({
        error: "auth.signUp.validation.passwordRequired",
      })
      .min(8, { message: "auth.signUp.validation.passwordMin" })
      .max(32, { message: "auth.signUp.validation.passwordMax" }),

    confirmPassword: z
      .string({
        error: "auth.signUp.validation.confirmPasswordRequired",
      })
      .min(8, {
        message: "auth.signUp.validation.confirmPasswordMin",
      })
      .max(32, {
        message: "auth.signUp.validation.confirmPasswordMax",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "auth.signUp.validation.passwordsMatch",
  });
