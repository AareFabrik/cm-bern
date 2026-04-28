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
  CreateRelationData,
  CreateRelationParams,
  CreateRelationPayload,
  DeleteRelationData,
  DeleteRelationParams,
  GetRelationData,
  GetRelationParams,
  GetRelationsData,
  GetRelationsParams,
  UpdateRelationData,
  UpdateRelationParams,
  UpdateRelationPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Relations<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the relations.
 *
 * @tags Relations
 * @name GetRelations
 * @summary List Relations
 * @request GET:/relations
 * @response `200` `GetRelationsData` Successful request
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
  getRelations = (query: GetRelationsParams, params: RequestParams = {}) =>
    this.request<
      GetRelationsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/relations`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new relation.
 *
 * @tags Relations
 * @name CreateRelation
 * @summary Create a Relation
 * @request POST:/relations
 * @response `200` `CreateRelationData` Successful request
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
  createRelation = (
    query: CreateRelationParams,
    data: CreateRelationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateRelationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/relations`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Retrieve a single relation by unique identifier.
 *
 * @tags Relations
 * @name GetRelation
 * @summary Retrieve a Relation
 * @request GET:/relations/{id}
 * @response `200` `GetRelationData` Successful request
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
  getRelation = (
    { id, ...query }: GetRelationParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetRelationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/relations/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing relation
 *
 * @tags Relations
 * @name UpdateRelation
 * @summary Update a Relation
 * @request PATCH:/relations/{id}
 * @response `200` `UpdateRelationData` Successful request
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
  updateRelation = (
    { id, ...query }: UpdateRelationParams,
    data: UpdateRelationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateRelationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/relations/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing relation.
 *
 * @tags Relations
 * @name DeleteRelation
 * @summary Delete a Relation
 * @request DELETE:/relations/{id}
 * @response `200` `DeleteRelationData` Successful request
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
  deleteRelation = ({ id }: DeleteRelationParams, params: RequestParams = {}) =>
    this.request<
      DeleteRelationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/relations/${id}`,
      method: "DELETE",
      ...params,
    });
}
