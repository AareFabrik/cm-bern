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
  CreateRoleData,
  CreateRoleParams,
  CreateRolePayload,
  DeleteRoleData,
  DeleteRoleParams,
  DeleteRolesData,
  GetRoleData,
  GetRoleParams,
  GetRolesData,
  GetRolesParams,
  UpdateRoleData,
  UpdateRoleParams,
  UpdateRolePayload,
  UpdateRolesData,
  UpdateRolesParams,
  UpdateRolesPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Roles<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the roles.
 *
 * @tags Roles
 * @name GetRoles
 * @summary List Roles
 * @request GET:/roles
 * @response `200` `GetRolesData` Successful request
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
  getRoles = (query: GetRolesParams, params: RequestParams = {}) =>
    this.request<
      GetRolesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/roles`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new role.
 *
 * @tags Roles
 * @name CreateRole
 * @summary Create a Role
 * @request POST:/roles
 * @response `200` `CreateRoleData` Successful request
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
  createRole = (
    query: CreateRoleParams,
    data: CreateRolePayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateRoleData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/roles`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple roles at the same time.
 *
 * @tags Roles
 * @name UpdateRoles
 * @summary Update Multiple Roles
 * @request PATCH:/roles
 * @response `200` `UpdateRolesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateRoles = (
    query: UpdateRolesParams,
    data: UpdateRolesPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateRolesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/roles`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing roles.
 *
 * @tags Roles
 * @name DeleteRoles
 * @summary Delete Multiple Roles
 * @request DELETE:/roles
 * @response `200` `DeleteRolesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteRoles = (params: RequestParams = {}) =>
    this.request<
      DeleteRolesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/roles`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single role by unique identifier.
 *
 * @tags Roles
 * @name GetRole
 * @summary Retrieve a Role
 * @request GET:/roles/{id}
 * @response `200` `GetRoleData` Successful request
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
  getRole = ({ id, ...query }: GetRoleParams, params: RequestParams = {}) =>
    this.request<
      GetRoleData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/roles/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing role
 *
 * @tags Roles
 * @name UpdateRole
 * @summary Update a Role
 * @request PATCH:/roles/{id}
 * @response `200` `UpdateRoleData` Successful request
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
  updateRole = (
    { id, ...query }: UpdateRoleParams,
    data: UpdateRolePayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateRoleData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/roles/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing role
 *
 * @tags Roles
 * @name DeleteRole
 * @summary Delete a Role
 * @request DELETE:/roles/{id}
 * @response `200` `DeleteRoleData` Successful request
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
  deleteRole = ({ id }: DeleteRoleParams, params: RequestParams = {}) =>
    this.request<
      DeleteRoleData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/roles/${id}`,
      method: "DELETE",
      ...params,
    });
}
