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
  CreateItemsTestData,
  CreateItemsTestParams,
  CreateItemsTestPayload,
  DeleteItemsTestData,
  DeleteSingleItemsTestData,
  DeleteSingleItemsTestParams,
  ItemsTest,
  ReadItemsTestData,
  ReadItemsTestParams,
  ReadSingleItemsTestData,
  ReadSingleItemsTestParams,
  UpdateItemsTestData,
  UpdateItemsTestParams,
  UpdateItemsTestPayload,
  UpdateSingleItemsTestData,
  UpdateSingleItemsTestParams,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Items<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Create a new test item.
 *
 * @tags Items, ItemsTest
 * @name CreateItemsTest
 * @summary Create an Item
 * @request POST:/items/test
 * @response `200` `CreateItemsTestData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createItemsTest = (
    query: CreateItemsTestParams,
    data: CreateItemsTestPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateItemsTestData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/test`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description List the test items.
 *
 * @tags Items, ItemsTest
 * @name ReadItemsTest
 * @summary List Items
 * @request GET:/items/test
 * @secure
 * @response `200` `ReadItemsTestData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  readItemsTest = (query: ReadItemsTestParams, params: RequestParams = {}) =>
    this.request<
      ReadItemsTestData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/test`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update multiple test items at the same time.
   *
   * @tags Items, ItemsTest
   * @name UpdateItemsTest
   * @summary Update Multiple Items
   * @request PATCH:/items/test
   * @response `200` `UpdateItemsTestData` Successful request
   */
  updateItemsTest = (
    query: UpdateItemsTestParams,
    data: UpdateItemsTestPayload,
    params: RequestParams = {},
  ) =>
    this.request<UpdateItemsTestData, any>({
      path: `/items/test`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing test items.
 *
 * @tags Items, ItemsTest
 * @name DeleteItemsTest
 * @summary Delete Multiple Items
 * @request DELETE:/items/test
 * @response `200` `DeleteItemsTestData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteItemsTest = (params: RequestParams = {}) =>
    this.request<
      DeleteItemsTestData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/test`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single test item by unique identifier.
 *
 * @tags Items, ItemsTest
 * @name ReadSingleItemsTest
 * @summary Retrieve an Item
 * @request GET:/items/test/{id}
 * @response `200` `ReadSingleItemsTestData` Successful request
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
  readSingleItemsTest = (
    { id, ...query }: ReadSingleItemsTestParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadSingleItemsTestData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/test/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing test item.
 *
 * @tags Items, ItemsTest
 * @name UpdateSingleItemsTest
 * @summary Update an Item
 * @request PATCH:/items/test/{id}
 * @response `200` `UpdateSingleItemsTestData` Successful request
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
  updateSingleItemsTest = (
    { id, ...query }: UpdateSingleItemsTestParams,
    data: ItemsTest,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateSingleItemsTestData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/test/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing test item.
 *
 * @tags Items, ItemsTest
 * @name DeleteSingleItemsTest
 * @summary Delete an Item
 * @request DELETE:/items/test/{id}
 * @response `200` `DeleteSingleItemsTestData` Successful request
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
  deleteSingleItemsTest = (
    { id }: DeleteSingleItemsTestParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteSingleItemsTestData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/test/${id}`,
      method: "DELETE",
      ...params,
    });
}
