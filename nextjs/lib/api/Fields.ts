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
  CreateFieldData,
  CreateFieldParams,
  CreateFieldPayload,
  DeleteFieldData,
  DeleteFieldParams,
  GetCollectionFieldData,
  GetCollectionFieldParams,
  GetCollectionFieldsData,
  GetCollectionFieldsParams,
  GetFieldsData,
  GetFieldsParams,
  UpdateFieldData,
  UpdateFieldParams,
  UpdateFieldPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Fields<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Returns a list of the fields available in the project.
 *
 * @tags Fields
 * @name GetFields
 * @summary List All Fields
 * @request GET:/fields
 * @response `200` `GetFieldsData` Successful request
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
  getFields = (query: GetFieldsParams, params: RequestParams = {}) =>
    this.request<
      GetFieldsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/fields`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Returns a list of the fields available in the given collection.
 *
 * @tags Fields
 * @name GetCollectionFields
 * @summary List Fields in Collection
 * @request GET:/fields/{collection}
 * @response `200` `GetCollectionFieldsData` Successful request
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
  getCollectionFields = (
    { collection, ...query }: GetCollectionFieldsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetCollectionFieldsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/fields/${collection}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new field in a given collection.
 *
 * @tags Fields
 * @name CreateField
 * @summary Create Field in Collection
 * @request POST:/fields/{collection}
 * @response `200` `CreateFieldData` Successful request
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
  createField = (
    { collection }: CreateFieldParams,
    data: CreateFieldPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateFieldData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/fields/${collection}`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Retrieves the details of a single field in a given collection.
 *
 * @tags Fields
 * @name GetCollectionField
 * @summary Retrieve a Field
 * @request GET:/fields/{collection}/{id}
 * @response `200` `GetCollectionFieldData` Successful request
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
  getCollectionField = (
    { collection, id }: GetCollectionFieldParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetCollectionFieldData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/fields/${collection}/${id}`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing field.
 *
 * @tags Fields
 * @name UpdateField
 * @summary Update a Field
 * @request PATCH:/fields/{collection}/{id}
 * @response `200` `UpdateFieldData` Successful request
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
  updateField = (
    { collection, id }: UpdateFieldParams,
    data: UpdateFieldPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateFieldData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/fields/${collection}/${id}`,
      method: "PATCH",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing field.
 *
 * @tags Fields
 * @name DeleteField
 * @summary Delete a Field
 * @request DELETE:/fields/{collection}/{id}
 * @response `200` `DeleteFieldData` Successful request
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
  deleteField = (
    { collection, id }: DeleteFieldParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteFieldData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/fields/${collection}/${id}`,
      method: "DELETE",
      ...params,
    });
}
