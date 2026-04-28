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
  CreateFolderData,
  CreateFolderParams,
  CreateFolderPayload,
  DeleteFolderData,
  DeleteFolderParams,
  DeleteFoldersData,
  GetFolderData,
  GetFolderParams,
  GetFoldersData,
  GetFoldersParams,
  UpdateFolderData,
  UpdateFolderParams,
  UpdateFolderPayload,
  UpdateFoldersData,
  UpdateFoldersParams,
  UpdateFoldersPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Folders<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the folders.
 *
 * @tags Folders
 * @name GetFolders
 * @summary List Folders
 * @request GET:/folders
 * @response `200` `GetFoldersData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 * @response `404` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getFolders = (query: GetFoldersParams, params: RequestParams = {}) =>
    this.request<
      GetFoldersData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/folders`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new folder.
 *
 * @tags Folders
 * @name CreateFolder
 * @summary Create a Folder
 * @request POST:/folders
 * @response `200` `CreateFolderData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 * @response `404` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createFolder = (
    query: CreateFolderParams,
    data: CreateFolderPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateFolderData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/folders`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple folders at the same time.
 *
 * @tags Folders
 * @name UpdateFolders
 * @summary Update Multiple Folders
 * @request PATCH:/folders
 * @response `200` `UpdateFoldersData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateFolders = (
    query: UpdateFoldersParams,
    data: UpdateFoldersPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateFoldersData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/folders`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing folders.
 *
 * @tags Folders
 * @name DeleteFolders
 * @summary Delete Multiple Folders
 * @request DELETE:/folders
 * @response `200` `DeleteFoldersData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteFolders = (params: RequestParams = {}) =>
    this.request<
      DeleteFoldersData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/folders`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single folder by unique identifier.
 *
 * @tags Folders
 * @name GetFolder
 * @summary Retrieve a Folder
 * @request GET:/folders/{id}
 * @response `200` `GetFolderData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 * @response `404` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getFolder = ({ id, ...query }: GetFolderParams, params: RequestParams = {}) =>
    this.request<
      GetFolderData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/folders/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing folder
 *
 * @tags Folders
 * @name UpdateFolder
 * @summary Update a Folder
 * @request PATCH:/folders/{id}
 * @response `200` `UpdateFolderData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 * @response `404` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateFolder = (
    { id, ...query }: UpdateFolderParams,
    data: UpdateFolderPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateFolderData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/folders/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing folder
 *
 * @tags Folders
 * @name DeleteFolder
 * @summary Delete a Folder
 * @request DELETE:/folders/{id}
 * @response `200` `DeleteFolderData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 * @response `404` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteFolder = ({ id }: DeleteFolderParams, params: RequestParams = {}) =>
    this.request<
      DeleteFolderData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/folders/${id}`,
      method: "DELETE",
      ...params,
    });
}
