import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { CreateJobDto, ResponseJobDto, UpdateJobDto } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { objectUtils } from "@softsurgery/lib";

interface JobStoreData {
  response?: ResponseJobDto;
  createDto: CreateJobDto;
  updateDto?: UpdateJobDto;
  createDtoErrors: Record<string, string[]>;
  updateDtoErrors: Record<string, string[]>;

  images: any[];
  locationName?: string;

  uploads: { id?: number; file: File; progress: number }[];

  searchHistory: ResponseJobDto[];
}

export interface JobStore extends JobStoreData {
  set: <K extends keyof JobStoreData>(name: K, value: JobStoreData[K]) => void;
  setNested: <T>(path: string, value: T) => void;
  reset: () => void;
  addJobToSearchHistory: (job: ResponseJobDto) => void;
  setImageProgressById: (id: number, progress: number) => void;
  setServerImage: (uri: string, serverId: number, progress: number) => void;
}

const initialState: JobStoreData = {
  createDto: {
    title: "",
    description: "",
    status: "Draft",
    price: undefined,
    pricingType: undefined,
    tagIds: [],
    categoryId: undefined,
    style: undefined,
    difficulty: undefined,
    uploads: [],
    latitude: undefined,
    longitude: undefined,
  },

  createDtoErrors: {},
  updateDtoErrors: {},
  searchHistory: [],
  images: [],
  locationName: "",

  uploads: [],
};

export const useJobStore = create<JobStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      set: (name, value) => {
        set((state) => ({
          ...state,
          [name]: value,
        }));
      },

      setNested: (path, value) => {
        if (!path.includes(".")) {
          set((state) => ({
            ...state,
            [path]: value,
          }));
          return;
        }

        const [rootKey, ...restPath] = path.split(".");
        const nestedPath = restPath.join(".");
        set((state) => {
          const updatedRoot = objectUtils.setDeepValue(
            { ...(state[rootKey as keyof JobStoreData] as any) },
            nestedPath,
            value,
          );
          return {
            ...state,
            [rootKey]: updatedRoot,
          };
        });
      },

      reset: () => {
        set({ ...initialState });
      },

      addJobToSearchHistory: (job) => {
        const history = get().searchHistory;

        if (history.some((j) => j.id === job.id)) return;

        set({
          searchHistory: [job, ...history].slice(0, 20),
        });
      },

      setImageProgressById: (id: number, progress: number) => {
        set((state) => ({
          images: state.images.map((img) =>
            img.id === id ? { ...img, progress } : img,
          ),
        }));
      },

      setServerImage: (uri: string, serverId: number, progress: number) => {
        set((state) => ({
          images: state.images.map((img) =>
            img.uri === uri ? { ...img, serverId, progress } : img,
          ),
        }));
      },
    }),
    {
      name: "job-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        searchHistory: state.searchHistory,
      }),
    },
  ),
);
