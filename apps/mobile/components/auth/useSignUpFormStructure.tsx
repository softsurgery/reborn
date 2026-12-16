import { cn } from "@softsurgery/lib";
import { useTranslation } from "i18n";
import {
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  PasswordFieldProps,
  PictureFieldProps,
  TextFieldProps,
  type UploadFileInput,
  type UploadProgressCallback,
} from "@softsurgery/mobile-form-builder";
import { identifyUserAvatar } from "@softsurgery/um";
import {
  validateFirstName,
  validateLastName,
} from "api-client/hooks/auth/useAuthValidation";
import type { AuthStore } from "api-client/hooks/auth";

interface useSignUpFormStructureProps {
  store: AuthStore;
  isPending?: boolean;
  includeCredentials?: boolean;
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
    files: UploadFileInput[];
    onProgress: (progress: number) => void;
  }) => void;
  isProfilePictureUploadPending: boolean;
  onPickStart?: () => void;
  onPickEnd?: () => void;
}

export const useSignUpFormStructure = ({
  store,
  usernameValidation: { usernameError, isUsernameTaken, isCheckingUsername },
  emailValidation: { emailError, isEmailTaken, isCheckingEmail },
  isPending,
  includeCredentials = true,
  uploadPicture,
  isProfilePictureUploadPending,
  onPickStart,
  onPickEnd,
}: useSignUpFormStructureProps) => {
  const { t } = useTranslation("auth");

  // firstName
  const firstnameField: Field = {
    id: "firstName",
    label: t("auth.signUp.labels.firstName"),
    description: t("auth.signUp.descriptions.firstName"),
    placeholder: t("auth.signUp.placeholders.firstName"),
    variant: FieldVariant.TEXT,
    error: store.signUpRequestErrors?.firstName?.[0]
      ? t(store.signUpRequestErrors.firstName[0])
      : undefined,
    props: {
      value: store.signUpRequest.firstName,
      onChangeText: (text: string) => {
        store.setNested("signUpRequest.firstName", text);
        if (store.signUpRequestErrors?.firstName?.length) {
          const err = validateFirstName(text);
          store.setNested("signUpRequestErrors.firstName", err ? [err] : []);
        }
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
    error: store.signUpRequestErrors?.lastName?.[0]
      ? t(store.signUpRequestErrors.lastName[0])
      : undefined,
    props: {
      value: store.signUpRequest.lastName,
      onChangeText: (text: string) => {
        store.setNested("signUpRequest.lastName", text);
        if (store.signUpRequestErrors?.lastName?.length) {
          const err = validateLastName(text);
          store.setNested("signUpRequestErrors.lastName", err ? [err] : []);
        }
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
    !isCheckingEmail && isEmailTaken ? "border border-red-500" : "",
  );

  const emailFieldError =
    store.signUpRequest.email.length > 0
      ? (emailError ? t(emailError) : "") ||
        (isEmailTaken ? t("auth.signUp.errors.emailTaken") : "")
      : store.signUpRequestErrors?.email?.[0]
        ? t(store.signUpRequestErrors.email[0])
        : "";

  const emailField: Field<EmailFieldProps> = {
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
    !isCheckingUsername && isUsernameTaken ? "border border-red-500" : "",
  );

  const usernameFieldError =
    store.signUpRequest.username.length > 0
      ? (usernameError ? t(usernameError) : "") ||
        (isUsernameTaken ? t("auth.signUp.errors.usernameTaken") : "")
      : store.signUpRequestErrors?.username?.[0]
        ? t(store.signUpRequestErrors.username[0])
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
  const passwordField: Field<PasswordFieldProps> = {
    id: "password",
    label: t("auth.signUp.labels.password"),
    description: t("auth.signUp.descriptions.password"),
    placeholder: t("auth.signUp.placeholders.password"),
    variant: FieldVariant.PASSWORD,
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
  const confirmPasswordField: Field<PasswordFieldProps> = {
    id: "confirmPassword",
    label: t("auth.signUp.labels.confirmPassword"),
    description: t("auth.signUp.descriptions.confirmPassword"),
    placeholder: t("auth.signUp.placeholders.confirmPassword"),
    variant: FieldVariant.PASSWORD,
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
            fields: includeCredentials
              ? [
                  firstnameField,
                  lastnameField,
                  emailField,
                  usernameField,
                  passwordField,
                  confirmPasswordField,
                ]
              : [firstnameField, lastnameField],
          },
        ],
      },
    ],
  };

  const pictureField: Field<PictureFieldProps> = {
    id: "picture",
    label: t("auth.signUp.labels.picture"),
    variant: FieldVariant.PICTURE,
    description: t("auth.signUp.descriptions.picture"),
    className: "h-40 w-40 border border-border rounded-full my-2",
    wrapperClassName: "flex flex-row items-center justify-center",
    fieldClassName: "flex flex-col items-center justify-center",
    props: {
      image: store?.utilities.picture,
      progress: store?.utilities.progress,
      alt: identifyUserAvatar({
        username: store.signUpRequest.username,
        firstName: store.signUpRequest.firstName,
        lastName: store.signUpRequest.lastName,
      }),
      editable: !isProfilePictureUploadPending && !isPending,
      onPickStart,
      onPickEnd,
      onFileChange: (value: UploadFileInput) => {
        store.setNested("utilities.picture", value);
      },
      onUpload: (
        file: UploadFileInput,
        onProgress?: UploadProgressCallback,
      ) => {
        store.setNested("utilities.progress", 0);
        uploadPicture({
          files: [file],
          onProgress: (progress: number) => {
            store.setNested("utilities.progress", progress);
            onProgress?.(progress);
          },
        });
      },
    },
  };

  const profilePictureFieldset: FormStructure = {
    title: t("auth.signUp.steps.picture.title"),
    description: t("auth.signUp.descriptions.picture"),
    fieldsets: [
      {
        title: "",
        rows: [
          {
            id: 1,
            fields: [pictureField],
          },
        ],
      },
    ],
  };

  return {
    signUpFormStructure,
    profilePictureFieldset,
  };
};
