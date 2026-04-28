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
  CompareContentVersionData,
  CompareContentVersionParams,
  CreateContentVersionData,
  CreateContentVersionParams,
  CreateContentVersionPayload,
  DeleteContentVersionData,
  DeleteContentVersionParams,
  DeleteContentVersionsData,
  GetContentVersionData,
  GetContentVersionParams,
  GetContentVersionsData,
  GetContentVersionsParams,
  PromoteContentVersionData,
  PromoteContentVersionParams,
  PromoteContentVersionPayload,
  SaveContentVersionData,
  SaveContentVersionParams,
  SaveContentVersionPayload,
  UpdateContentVersionData,
  UpdateContentVersionParams,
  UpdateContentVersionPayload,
  UpdateContentVersionsData,
  UpdateContentVersionsParams,
  UpdateContentVersionsPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Versions<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Get all Content Versions.
 *
 * @tags Versions
 * @name GetContentVersions
 * @summary List Content Versions
 * @request GET:/versions
 * @response `200` `GetContentVersionsData` Successful request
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
  getContentVersions = (
    query: GetContentVersionsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetContentVersionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create multiple new Content Versions.
 *
 * @tags Versions
 * @name CreateContentVersion
 * @summary Create Multiple Content Versions
 * @request POST:/versions
 * @response `200` `CreateContentVersionData` Successful request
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
  createContentVersion = (
    query: CreateContentVersionParams,
    data: CreateContentVersionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateContentVersionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple Content Versions at the same time.
 *
 * @tags Versions
 * @name UpdateContentVersions
 * @summary Update Multiple Content Versions
 * @request PATCH:/versions
 * @response `200` `UpdateContentVersionsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateContentVersions = (
    query: UpdateContentVersionsParams,
    data: UpdateContentVersionsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateContentVersionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing Content Versions.
 *
 * @tags Versions
 * @name DeleteContentVersions
 * @summary Delete Multiple Content Versions
 * @request DELETE:/versions
 * @response `200` `DeleteContentVersionsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteContentVersions = (params: RequestParams = {}) =>
    this.request<
      DeleteContentVersionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single Content Version by unique identifier.
 *
 * @tags Versions
 * @name GetContentVersion
 * @summary Retrieve a Content Version
 * @request GET:/versions/{id}
 * @response `200` `GetContentVersionData` Successful request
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
  getContentVersion = (
    { id, ...query }: GetContentVersionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetContentVersionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing Content Version.
 *
 * @tags Versions
 * @name UpdateContentVersion
 * @summary Update a Content Version
 * @request PATCH:/versions/{id}
 * @response `200` `UpdateContentVersionData` Successful request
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
  updateContentVersion = (
    { id, ...query }: UpdateContentVersionParams,
    data: UpdateContentVersionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateContentVersionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing Content Version.
 *
 * @tags Versions
 * @name DeleteContentVersion
 * @summary Delete a Content Version
 * @request DELETE:/versions/{id}
 * @response `200` `DeleteContentVersionData` Successful request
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
  deleteContentVersion = (
    { id }: DeleteContentVersionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteContentVersionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions/${id}`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Save item changes to an existing Content Version.
 *
 * @tags Versions
 * @name SaveContentVersion
 * @summary Save to a Content Version
 * @request POST:/versions/{id}/save
 * @response `200` `SaveContentVersionData` Successful request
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
  saveContentVersion = (
    { id }: SaveContentVersionParams,
    data: SaveContentVersionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      SaveContentVersionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions/${id}/save`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Compare an existing Content Version with the main version of the item.
 *
 * @tags Versions
 * @name CompareContentVersion
 * @summary Compare a Content Version
 * @request GET:/versions/{id}/compare
 * @response `200` `CompareContentVersionData` Successful request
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
  compareContentVersion = (
    { id }: CompareContentVersionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      CompareContentVersionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions/${id}/compare`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Pass the current hash of the main version of the item (obtained from the `compare` endpoint) along with an optional array of field names of which the values are to be promoted (by default, all fields are selected).
 *
 * @tags Versions
 * @name PromoteContentVersion
 * @summary Promote a Content Version
 * @request POST:/versions/{id}/promote
 * @response `200` `PromoteContentVersionData` Successful request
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
  promoteContentVersion = (
    { id }: PromoteContentVersionParams,
    data: PromoteContentVersionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      PromoteContentVersionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/versions/${id}/promote`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
