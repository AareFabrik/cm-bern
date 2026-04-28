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
  CreatePermissionData,
  CreatePermissionParams,
  CreatePermissionPayload,
  DeletePermissionData,
  DeletePermissionParams,
  DeletePermissionsData,
  GetMyPermissionsData,
  GetPermissionData,
  GetPermissionParams,
  GetPermissionsData,
  GetPermissionsParams,
  UpdatePermissionData,
  UpdatePermissionParams,
  UpdatePermissionPayload,
  UpdatePermissionsData,
  UpdatePermissionsParams,
  UpdatePermissionsPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Permissions<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List all permissions.
 *
 * @tags Permissions
 * @name GetPermissions
 * @summary List Permissions
 * @request GET:/permissions
 * @response `200` `GetPermissionsData` Successful request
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
  getPermissions = (query: GetPermissionsParams, params: RequestParams = {}) =>
    this.request<
      GetPermissionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new permission.
 *
 * @tags Permissions
 * @name CreatePermission
 * @summary Create a Permission
 * @request POST:/permissions
 * @response `200` `CreatePermissionData` Successful request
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
  createPermission = (
    query: CreatePermissionParams,
    data: CreatePermissionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreatePermissionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple permissions at the same time.
 *
 * @tags Permissions
 * @name UpdatePermissions
 * @summary Update Multiple Permissions
 * @request PATCH:/permissions
 * @response `200` `UpdatePermissionsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updatePermissions = (
    query: UpdatePermissionsParams,
    data: UpdatePermissionsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdatePermissionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing permissions.
 *
 * @tags Permissions
 * @name DeletePermissions
 * @summary Delete Multiple Permissions
 * @request DELETE:/permissions
 * @response `200` `DeletePermissionsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deletePermissions = (params: RequestParams = {}) =>
    this.request<
      DeletePermissionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description List the permissions that apply to the current user.
 *
 * @tags Permissions
 * @name GetMyPermissions
 * @summary List My Permissions
 * @request GET:/permissions/me
 * @response `200` `GetMyPermissionsData` Successful request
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
  getMyPermissions = (params: RequestParams = {}) =>
    this.request<
      GetMyPermissionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions/me`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Retrieve a single permissions object by unique identifier.
 *
 * @tags Permissions
 * @name GetPermission
 * @summary Retrieve a Permission
 * @request GET:/permissions/{id}
 * @response `200` `GetPermissionData` Successful request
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
  getPermission = (
    { id, ...query }: GetPermissionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetPermissionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing permission
 *
 * @tags Permissions
 * @name UpdatePermission
 * @summary Update a Permission
 * @request PATCH:/permissions/{id}
 * @response `200` `UpdatePermissionData` Successful request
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
  updatePermission = (
    { id, ...query }: UpdatePermissionParams,
    data: UpdatePermissionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdatePermissionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing permission
 *
 * @tags Permissions
 * @name DeletePermission
 * @summary Delete a Permission
 * @request DELETE:/permissions/{id}
 * @response `200` `DeletePermissionData` Successful request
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
  deletePermission = (
    { id }: DeletePermissionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeletePermissionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/permissions/${id}`,
      method: "DELETE",
      ...params,
    });
}
