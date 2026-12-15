import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";

import enCommon from "./locales/en/common.json";
import frCommon from "./locales/fr/common.json";
import arCommon from "./locales/ar/common.json";

import enNotifications from "./locales/en/notifications.json";
import frNotifications from "./locales/fr/notifications.json";
import arNotifications from "./locales/ar/notifications.json";

import enSettings from "./locales/en/settings.json";
import frSettings from "./locales/fr/settings.json";
import arSettings from "./locales/ar/settings.json";

import enMenu from "./locales/en/menu.json";
import frMenu from "./locales/fr/menu.json";
import arMenu from "./locales/ar/menu.json";

import enFinance from "./locales/en/finance.json";
import frFinance from "./locales/fr/finance.json";
import arFinance from "./locales/ar/finance.json";

import enHome from "./locales/en/home.json";
import frHome from "./locales/fr/home.json";
import arHome from "./locales/ar/home.json";

import enChat from "./locales/en/chat.json";
import frChat from "./locales/fr/chat.json";
import arChat from "./locales/ar/chat.json";

import enJobs from "./locales/en/jobs.json";
import frJobs from "./locales/fr/jobs.json";
import arJobs from "./locales/ar/jobs.json";

import enAuth from "./locales/en/auth.json";
import frAuth from "./locales/fr/auth.json";
import arAuth from "./locales/ar/auth.json";

const resources = {
  en: {
    common: enCommon,
    notifications: enNotifications,
    settings: enSettings,
    menu: enMenu,
    finance: enFinance,
    home: enHome,
    chat: enChat,
    jobs: enJobs,
    auth: enAuth,
  },
  fr: {
    common: frCommon,
    notifications: frNotifications,
    settings: frSettings,
    menu: frMenu,
    finance: frFinance,
    home: frHome,
    chat: frChat,
    jobs: frJobs,
    auth: frAuth,
  },
  ar: {
    common: arCommon,
    notifications: arNotifications,
    settings: arSettings,
    menu: arMenu,
    finance: arFinance,
    home: arHome,
    chat: arChat,
    jobs: arJobs,
    auth: arAuth,
  },
};

const locales = Localization.getLocales();
const languageCode =
  locales[0]?.languageCode || locales[0]?.languageTag?.split("-")[0] || "en";

i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  resources,
  lng: languageCode,
  fallbackLng: "en",
  ns: [
    "common",
    "notifications",
    "settings",
    "menu",
    "home",
    "finance",
    "chat",
    "jobs",
    "auth",
  ],
  defaultNS: "common",
  interpolation: { escapeValue: false },
});

export default i18n;
