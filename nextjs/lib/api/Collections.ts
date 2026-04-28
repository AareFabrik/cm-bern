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
  CreateCollectionData,
  CreateCollectionParams,
  CreateCollectionPayload,
  DeleteCollectionData,
  DeleteCollectionParams,
  GetCollectionData,
  GetCollectionParams,
  GetCollectionsData,
  GetCollectionsParams,
  UpdateCollectionData,
  UpdateCollectionParams,
  UpdateCollectionPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Collections<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Returns a list of the collections available in the project.
 *
 * @tags Collections
 * @name GetCollections
 * @summary List Collections
 * @request GET:/collections
 * @response `200` `GetCollectionsData` Successful request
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
  getCollections = (query: GetCollectionsParams, params: RequestParams = {}) =>
    this.request<
      GetCollectionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/collections`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new collection in Directus.
 *
 * @tags Collections
 * @name CreateCollection
 * @summary Create a Collection
 * @request POST:/collections
 * @response `200` `CreateCollectionData` Successful request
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
  createCollection = (
    query: CreateCollectionParams,
    data: CreateCollectionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateCollectionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/collections`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Retrieves the details of a single collection.
 *
 * @tags Collections
 * @name GetCollection
 * @summary Retrieve a Collection
 * @request GET:/collections/{id}
 * @response `200` `GetCollectionData` Successful request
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
  getCollection = (
    { id, ...query }: GetCollectionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetCollectionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/collections/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing collection.
 *
 * @tags Collections
 * @name UpdateCollection
 * @summary Update a Collection
 * @request PATCH:/collections/{id}
 * @response `200` `UpdateCollectionData` Successful request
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
  updateCollection = (
    { id, ...query }: UpdateCollectionParams,
    data: UpdateCollectionPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateCollectionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/collections/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing collection. Warning: This will delete the whole collection, including the items within. Proceed with caution.
 *
 * @tags Collections
 * @name DeleteCollection
 * @summary Delete a Collection
 * @request DELETE:/collections/{id}
 * @response `200` `DeleteCollectionData` Successful request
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
  deleteCollection = (
    { id }: DeleteCollectionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteCollectionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/collections/${id}`,
      method: "DELETE",
      ...params,
    });
}
