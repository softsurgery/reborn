import type { AxiosInstance } from "axios";
import { createUserResource as createBaseUserResource } from "@softsurgery/um";
import type {
  CreateUserDto,
  Paginated,
  QueryParams,
  ResponseUserDto,
  UpdateUserDto,
} from "../types";

export function createUserResource(http: AxiosInstance) {
  const base = createBaseUserResource<
    ResponseUserDto,
    CreateUserDto,
    UpdateUserDto,
    Paginated<ResponseUserDto>,
    QueryParams
  >(http);

  return {
    ...base,
  };
}

export type UserResource = ReturnType<typeof createUserResource>;
