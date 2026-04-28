/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import {
  CreateFileData,
  CreateFilePayload,
  DeleteFileData,
  DeleteFileParams,
  DeleteFilesData,
  GetFileData,
  GetFileParams,
  GetFilesData,
  GetFilesParams,
  UpdateFileData,
  UpdateFileParams,
  UpdateFilePayload,
  UpdateFilesData,
  UpdateFilesParams,
  UpdateFilesPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Files<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the files.
 *
 * @tags Files
 * @name GetFiles
 * @summary List Files
 * @request GET:/files
 * @response `200` `GetFilesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getFiles = (query: GetFilesParams, params: RequestParams = {}) =>
    this.request<
      GetFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/files`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new file
 *
 * @tags Files
 * @name CreateFile
 * @summary Create a File
 * @request POST:/files
 * @response `200` `CreateFileData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createFile = (data: CreateFilePayload, params: RequestParams = {}) =>
    this.request<
      CreateFileData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/files`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple files at the same time.
 *
 * @tags Files
 * @name UpdateFiles
 * @summary Update Multiple Files
 * @request PATCH:/files
 * @response `200` `UpdateFilesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateFiles = (
    query: UpdateFilesParams,
    data: UpdateFilesPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/files`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing files.
 *
 * @tags Files
 * @name DeleteFiles
 * @summary Delete Multiple Files
 * @request DELETE:/files
 * @response `200` `DeleteFilesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteFiles = (params: RequestParams = {}) =>
    this.request<
      DeleteFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/files`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single file by unique identifier.
 *
 * @tags Files
 * @name GetFile
 * @summary Retrieve a Files
 * @request GET:/files/{id}
 * @response `200` `GetFileData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getFile = ({ id, ...query }: GetFileParams, params: RequestParams = {}) =>
    this.request<
      GetFileData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/files/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing file, and/or replace it's file contents.
 *
 * @tags Files
 * @name UpdateFile
 * @summary Update a File
 * @request PATCH:/files/{id}
 * @response `200` `UpdateFileData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateFile = (
    { id, ...query }: UpdateFileParams,
    data: UpdateFilePayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateFileData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/files/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing file.
 *
 * @tags Files
 * @name DeleteFile
 * @summary Delete a File
 * @request DELETE:/files/{id}
 * @response `200` `DeleteFileData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteFile = ({ id }: DeleteFileParams, params: RequestParams = {}) =>
    this.request<
      DeleteFileData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/files/${id}`,
      method: "DELETE",
      ...params,
    });
}
