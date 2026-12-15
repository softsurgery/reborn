import { cn } from "@softsurgery/lib";
import { useTranslation } from "i18n";
import {
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  PasswordFieldProps,
  TextFieldProps,
} from "@softsurgery/mobile-form-builder";
import { AuthStore } from "@/hooks/stores/useAuthStore";

interface useSignUpFormStructureProps {
  store: AuthStore;
  isPending?: boolean;
  usernameValidation: {
    usernameError: string | null;
    isUsernameTaken: boolean;
    isCheckingUsername: boolean;
  };
  emailValidation: {
    emailError: string | null;
    isEmailTaken: boolean;
    isCheckingEmail: boolean;
  };
  uploadPicture: (options: {
    files: File[];
    onProgress: (progress: number) => void;
  }) => void;
  isProfilePictureUploadPending: boolean;
}

export const useSignUpFormStructure = ({
  store,
  usernameValidation: { usernameError, isUsernameTaken, isCheckingUsername },
  emailValidation: { emailError, isEmailTaken, isCheckingEmail },
  isPending,
}: useSignUpFormStructureProps) => {
  const { t } = useTranslation("auth");

  // firstName
  const firstnameField: Field = {
    id: "firstName",
    label: t("auth.signUp.labels.firstName"),
    description: t("auth.signUp.descriptions.firstName"),
    placeholder: t("auth.signUp.placeholders.firstName"),
    variant: FieldVariant.TEXT,
    className:
      store.signUpRequest.firstName && !store.signUpRequestErrors.firstName?.[0]
        ? "border border-green-500"
        : "",
    error: store.signUpRequestErrors?.firstName?.[0]
      ? t(store.signUpRequestErrors.firstName[0])
      : undefined,
    props: {
      value: store.signUpRequest.firstName,
      onChangeText: (text: string) => {
        store.setNested("signUpRequest.firstName", text);
        store.setNested("signUpRequestErrors.firstName", []);
      },
      editable: !isPending,
    },
  };

  // lastName
  const lastnameField: Field = {
    id: "lastName",
    label: t("auth.signUp.labels.lastName"),
    description: t("auth.signUp.descriptions.lastName"),
    placeholder: t("auth.signUp.placeholders.lastName"),
    variant: FieldVariant.TEXT,
    className:
      store.signUpRequest.lastName && !store.signUpRequestErrors.lastName?.[0]
        ? "border border-green-500"
        : "",
    error: store.signUpRequestErrors?.lastName?.[0]
      ? t(store.signUpRequestErrors.lastName[0])
      : undefined,
    props: {
      value: store.signUpRequest.lastName,
      onChangeText: (text: string) => {
        store.setNested("signUpRequest.lastName", text);
        store.setNested("signUpRequestErrors.lastName", []);
      },
      editable: !isPending,
    },
  };

  // email
  const emailFieldDescription = !store.signUpRequest.email
    ? t("auth.signUp.descriptions.emailDefault")
    : isCheckingEmail
      ? t("auth.signUp.descriptions.emailChecking")
      : isEmailTaken
        ? t("auth.signUp.descriptions.emailTaken")
        : t("auth.signUp.descriptions.emailAvailable");

  const emailFieldClassName = cn(
    !emailError &&
      !isCheckingEmail &&
      !isEmailTaken &&
      store.signUpRequest.email
      ? "border border-green-500"
      : "",
    !isCheckingEmail && isEmailTaken ? "border border-red-500" : "",
  );

  const emailFieldError =
    store.signUpRequest.email.length > 0
      ? (emailError ? t(emailError) : "") ||
        (isEmailTaken ? t("auth.signUp.errors.emailTaken") : "")
      : "";

  const emailField: Field = {
    id: "email",
    label: t("auth.signUp.labels.email"),
    description: emailFieldDescription,
    placeholder: t("auth.signUp.placeholders.email"),
    variant: FieldVariant.EMAIL,
    className: emailFieldClassName,
    error: emailFieldError,
    props: {
      value: store.signUpRequest.email,
      onChangeText: (text: string) => {
        store.setNested("signUpRequest.email", text);
        store.setNested("signUpRequestErrors.email", []);
      },
      editable: !isPending,
    },
  };

  // username
  const usernameFieldDescription = !store.signUpRequest.username
    ? t("auth.signUp.descriptions.usernameDefault")
    : isCheckingUsername
      ? t("auth.signUp.descriptions.usernameChecking")
      : isUsernameTaken
        ? t("auth.signUp.descriptions.usernameTaken")
        : t("auth.signUp.descriptions.usernameAvailable");

  const usernameFieldClassName = cn(
    "w-full",
    !isCheckingUsername && !isUsernameTaken && store.signUpRequest.username
      ? "border border-green-500"
      : "",
    !isCheckingUsername && isUsernameTaken ? "border border-red-500" : "",
  );

  const usernameFieldError =
    store.signUpRequest.username.length > 0
      ? (usernameError ? t(usernameError) : "") ||
        (isUsernameTaken ? t("auth.signUp.errors.usernameTaken") : "")
      : "";

  const usernameField: Field<TextFieldProps> = {
    id: "username",
    label: t("auth.signUp.labels.username"),
    description: usernameFieldDescription,
    placeholder: t("auth.signUp.placeholders.username"),
    variant: FieldVariant.TEXT,
    className: usernameFieldClassName,
    error: usernameFieldError,
    props: {
      value: store.signUpRequest.username,
      onChangeText: (text: string) => {
        store.setNested("signUpRequest.username", text);
        store.setNested("signUpRequestErrors.username", []);
      },
      editable: !isPending,
    },
  };

  // password
  const passwordField: Field = {
    id: "password",
    label: t("auth.signUp.labels.password"),
    description: t("auth.signUp.descriptions.password"),
    placeholder: t("auth.signUp.placeholders.password"),
    variant: FieldVariant.PASSWORD,
    className:
      store.signUpRequest.password && !store.signUpRequestErrors.password?.[0]
        ? "border border-green-500"
        : "",
    error: store.signUpRequestErrors?.password?.[0]
      ? t(store.signUpRequestErrors.password[0])
      : undefined,
    props: {
      value: store.signUpRequest.password,
      onChangeText: (text: string) => {
        store.setNested("signUpRequest.password", text);
        store.setNested("signUpRequestErrors.password", []);
      },
      editable: !isPending,
    },
  };

  // confirmPassword
  const confirmPasswordField: Field = {
    id: "confirmPassword",
    label: t("auth.signUp.labels.confirmPassword"),
    description: t("auth.signUp.descriptions.confirmPassword"),
    placeholder: t("auth.signUp.placeholders.confirmPassword"),
    variant: FieldVariant.PASSWORD,
    className:
      store.utilities.confirmPassword &&
      !store.signUpRequestErrors.confirmPassword?.[0]
        ? "border border-green-500"
        : "",
    error: store.signUpRequestErrors?.confirmPassword?.[0]
      ? t(store.signUpRequestErrors.confirmPassword[0])
      : undefined,
    props: {
      value: store.utilities.confirmPassword,
      onChangeText: (text: string) => {
        store.setNested("utilities.confirmPassword", text);
        store.setNested("signUpRequestErrors.confirmPassword", []);
      },
      editable: !isPending,
    },
  };

  // FormStructure vertical simple (ancien FormBuilder)
  const signUpFormStructure: FormStructure = {
    title: "",
    description: "",
    orientation: "vertical",
    fieldsets: [
      {
        title: "",
        rows: [
          {
            id: 1,
            fields: [
              firstnameField,
              lastnameField,
              emailField,
              usernameField,
              passwordField,
              confirmPasswordField,
            ],
          },
        ],
      },
    ],
  };

  return {
    signUpFormStructure,
  };
};
