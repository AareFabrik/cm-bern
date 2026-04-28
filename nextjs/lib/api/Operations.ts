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
  CreateOperationData,
  CreateOperationParams,
  CreateOperationPayload,
  DeleteOperationData,
  DeleteOperationParams,
  DeleteOperationsData,
  GetOperationData,
  GetOperationParams,
  GetOperationsData,
  UpdateOperationData,
  UpdateOperationParams,
  UpdateOperationPayload,
  UpdateOperationsData,
  UpdateOperationsParams,
  UpdateOperationsPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Operations<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Get all operations.
 *
 * @tags Operations
 * @name GetOperations
 * @summary List Operations
 * @request GET:/operations
 * @response `200` `GetOperationsData` Successful request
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
  getOperations = (params: RequestParams = {}) =>
    this.request<
      GetOperationsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/operations`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Create a new operation.
 *
 * @tags Operations
 * @name CreateOperation
 * @summary Create an Operation
 * @request POST:/operations
 * @response `200` `CreateOperationData` Successful request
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
  createOperation = (
    query: CreateOperationParams,
    data: CreateOperationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateOperationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/operations`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple operations at the same time.
 *
 * @tags Operations
 * @name UpdateOperations
 * @summary Update Multiple Operations
 * @request PATCH:/operations
 * @response `200` `UpdateOperationsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateOperations = (
    query: UpdateOperationsParams,
    data: UpdateOperationsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateOperationsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/operations`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing operations.
 *
 * @tags Operations
 * @name DeleteOperations
 * @summary Delete Multiple Operations
 * @request DELETE:/operations
 * @response `200` `DeleteOperationsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteOperations = (params: RequestParams = {}) =>
    this.request<
      DeleteOperationsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/operations`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single operation by unique identifier.
 *
 * @tags Operations
 * @name GetOperation
 * @summary Retrieve an Operation
 * @request GET:/operations/{id}
 * @response `200` `GetOperationData` Successful request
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
  getOperation = ({ id }: GetOperationParams, params: RequestParams = {}) =>
    this.request<
      GetOperationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/operations/${id}`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing operation
 *
 * @tags Operations
 * @name UpdateOperation
 * @summary Update an Operation
 * @request PATCH:/operations/{id}
 * @response `200` `UpdateOperationData` Successful request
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
  updateOperation = (
    { id, ...query }: UpdateOperationParams,
    data: UpdateOperationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateOperationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/operations/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing operation
 *
 * @tags Operations
 * @name DeleteOperation
 * @summary Delete an Operation
 * @request DELETE:/operations/{id}
 * @response `200` `DeleteOperationData` Successful request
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
  deleteOperation = (
    { id }: DeleteOperationParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteOperationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/operations/${id}`,
      method: "DELETE",
      ...params,
    });
}
