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
  CreateFlowData,
  CreateFlowParams,
  CreateFlowPayload,
  DeleteFlowData,
  DeleteFlowParams,
  DeleteFlowsData,
  GetFlowData,
  GetFlowParams,
  GetFlowsData,
  UpdateFlowData,
  UpdateFlowParams,
  UpdateFlowPayload,
  UpdateFlowsData,
  UpdateFlowsParams,
  UpdateFlowsPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Flows<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Get all flows.
 *
 * @tags Flows
 * @name GetFlows
 * @summary List Flows
 * @request GET:/flows
 * @response `200` `GetFlowsData` Successful request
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
  getFlows = (params: RequestParams = {}) =>
    this.request<
      GetFlowsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/flows`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Create a new flow.
 *
 * @tags Flows
 * @name CreateFlow
 * @summary Create a Flow
 * @request POST:/flows
 * @response `200` `CreateFlowData` Successful request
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
  createFlow = (
    query: CreateFlowParams,
    data: CreateFlowPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateFlowData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/flows`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple flows at the same time.
 *
 * @tags Flows
 * @name UpdateFlows
 * @summary Update Multiple Flows
 * @request PATCH:/flows
 * @response `200` `UpdateFlowsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateFlows = (
    query: UpdateFlowsParams,
    data: UpdateFlowsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateFlowsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/flows`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing flows.
 *
 * @tags Flows
 * @name DeleteFlows
 * @summary Delete Multiple Flows
 * @request DELETE:/flows
 * @response `200` `DeleteFlowsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteFlows = (params: RequestParams = {}) =>
    this.request<
      DeleteFlowsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/flows`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single flow by unique identifier.
 *
 * @tags Flows
 * @name GetFlow
 * @summary Retrieve a Flow
 * @request GET:/flows/{id}
 * @response `200` `GetFlowData` Successful request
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
  getFlow = ({ id }: GetFlowParams, params: RequestParams = {}) =>
    this.request<
      GetFlowData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/flows/${id}`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing flow
 *
 * @tags Flows
 * @name UpdateFlow
 * @summary Update a Flow
 * @request PATCH:/flows/{id}
 * @response `200` `UpdateFlowData` Successful request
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
  updateFlow = (
    { id, ...query }: UpdateFlowParams,
    data: UpdateFlowPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateFlowData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/flows/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing flow
 *
 * @tags Flows
 * @name DeleteFlow
 * @summary Delete a Flow
 * @request DELETE:/flows/{id}
 * @response `200` `DeleteFlowData` Successful request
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
  deleteFlow = ({ id }: DeleteFlowParams, params: RequestParams = {}) =>
    this.request<
      DeleteFlowData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/flows/${id}`,
      method: "DELETE",
      ...params,
    });
}
