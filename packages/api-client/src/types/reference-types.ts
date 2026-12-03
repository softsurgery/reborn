import type { DatabaseEntity } from "./utils";

export interface ResponseRefTypeDto<T = any> extends DatabaseEntity {
  id: number;
  label: string;
  description: string;
  refParams: ResponseRefParamDto[];
  parentId?: number;
  parent?: ResponseRefTypeDto;
  children: ResponseRefTypeDto[];
  extras?: T;
}

export interface CreateRefTypeDto<T = any> {
  label: string;
  description: string;
  parentId?: number;
  extras?: T;
}

export type UpdateRefTypeDto<T = any> = Partial<CreateRefTypeDto<T>>;

export interface ResponseRefParamDto<T = any> extends DatabaseEntity {
  id: number;
  label: string;
  description: string;
  refTypeId: number;
  refType: ResponseRefTypeDto;
  extras: T;
}

export interface CreateRefParamDto<T = any> {
  label: string;
  description: string;
  refTypeId?: number;
  extras: T;
}

export type UpdateRefParamDto<T = any> = Partial<CreateRefParamDto<T>>;
