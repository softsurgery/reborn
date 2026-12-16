import { useTranslation } from "i18n";
import {
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  PasswordFieldProps,
} from "@softsurgery/mobile-form-builder";
import type { AuthStore } from "api-client/hooks/auth";

interface useSignInFormStructureProps {
  store: AuthStore;
  isPending?: boolean;
}

export const useSignInFormStructure = ({
  store,
  isPending,
}: useSignInFormStructureProps) => {
  const { t } = useTranslation("auth");

  //email
  const emailField: Field<EmailFieldProps> = {
    id: "email",
    label: t("auth.signIn.labels.email"),
    description: t("auth.signIn.descriptions.email"),
    placeholder: t("auth.signIn.placeholders.email"),
    variant: FieldVariant.EMAIL,
    className: "w-full",
    error: store.signInRequestErrors.email?.[0]
      ? t(store.signInRequestErrors.email[0])
      : undefined,
    props: {
      value: store.signInRequest.email,
      onChangeText: (value: string) => {
        store.setNested("signInRequest.email", value);
        store.setNested("signInRequestErrors.email", []);
      },
      editable: !isPending,
    },
  };

  //password
  const passwordField: Field<PasswordFieldProps> = {
    id: "password",
    label: t("auth.signIn.labels.password"),
    description: t("auth.signIn.descriptions.password"),
    variant: FieldVariant.PASSWORD,
    placeholder: t("auth.signIn.placeholders.password"),
    error: store.signInRequestErrors.password?.[0]
      ? t(store.signInRequestErrors.password[0])
      : undefined,
    props: {
      value: store.signInRequest.password,
      onChangeText: (text: string) => {
        store.setNested("signInRequest.password", text);
        store.setNested("signInRequestErrors.password", []);
      },
      editable: !isPending,
    },
  };

  const signInFormStructure: FormStructure = {
    title: "",
    description: "",
    orientation: "vertical",
    fieldsets: [
      {
        title: "",
        rows: [
          {
            id: 1,
            fields: [emailField, passwordField],
          },
        ],
      },
    ],
  };

  return {
    signInFormStructure,
  };
};
