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
  ListExtensionsData,
  UpdateExtensionBundleData,
  UpdateExtensionBundleParams,
  UpdateExtensionBundlePayload,
  UpdateExtensionsData,
  UpdateExtensionsParams,
  UpdateExtensionsPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Extensions<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the installed extensions and their configuration in the project.
 *
 * @tags Extensions
 * @name ListExtensions
 * @summary List Extensions
 * @request GET:/extensions
 * @response `200` `ListExtensionsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  listExtensions = (params: RequestParams = {}) =>
    this.request<
      ListExtensionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/extensions`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing extension.
 *
 * @tags Extensions
 * @name UpdateExtensions
 * @summary Update an Extension
 * @request PATCH:/extensions/{name}
 * @response `200` `UpdateExtensionsData` Successful request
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
  updateExtensions = (
    { name }: UpdateExtensionsParams,
    data: UpdateExtensionsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateExtensionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/extensions/${name}`,
      method: "PATCH",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing extension.
 *
 * @tags Extensions
 * @name UpdateExtensionBundle
 * @summary Update an Extension
 * @request PATCH:/extensions/{bundle}/{name}
 * @response `200` `UpdateExtensionBundleData` Successful request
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
  updateExtensionBundle = (
    { bundle, name }: UpdateExtensionBundleParams,
    data: UpdateExtensionBundlePayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateExtensionBundleData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/extensions/${bundle}/${name}`,
      method: "PATCH",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
