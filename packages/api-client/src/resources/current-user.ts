import type { AxiosInstance } from "axios";
import type {
  ResponseUserDto,
  UpdateUserCoverDto,
  UpdateUserDto,
} from "../types";
import { QueryParams } from "@softsurgery/x-materials";

export function createCurrentUserResource(http: AxiosInstance) {
  const find = async ({
    join = "",
  }: Pick<QueryParams, "join">): Promise<ResponseUserDto> => {
    const response = await http.get<ResponseUserDto>(`/current-user`, {
      params: { join },
    });
    return response.data;
  };

  const update = async (
    updateUserDto: UpdateUserDto,
  ): Promise<ResponseUserDto> => {
    const response = await http.put<ResponseUserDto>(
      `/current-user`,
      updateUserDto,
    );
    return response.data;
  };

  const updateCover = async (
    updateUserCoverDto: UpdateUserCoverDto,
  ): Promise<ResponseUserDto> => {
    const response = await http.put<ResponseUserDto>(
      `/current-user/cover`,
      updateUserCoverDto,
    );
    return response.data;
  };

  const remove = async (): Promise<ResponseUserDto> => {
    const response = await http.delete<ResponseUserDto>(`/current-user`);
    return response.data;
  };

  return {
    find,
    update,
    updateCover,
    remove,
  };
}

export type CurrentUserResource = ReturnType<typeof createCurrentUserResource>;
