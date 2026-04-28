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
  CreateCommentData,
  CreateCommentParams,
  CreateCommentPayload,
  DeleteCommentData,
  DeleteCommentParams,
  DeleteCommentsData,
  GetCommentData,
  GetCommentParams,
  GetCommentsData,
  GetCommentsParams,
  UpdateCommentData,
  UpdateCommentParams,
  UpdateCommentPayload,
  UpdateCommentsData,
  UpdateCommentsParams,
  UpdateCommentsPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Comments<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the comments.
 *
 * @tags Comments
 * @name GetComments
 * @summary List Comments
 * @request GET:/comments
 * @secure
 * @response `200` `GetCommentsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getComments = (query: GetCommentsParams, params: RequestParams = {}) =>
    this.request<
      GetCommentsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/comments`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new comment.
 *
 * @tags Comments
 * @name CreateComment
 * @summary Create a Comment
 * @request POST:/comments
 * @response `200` `CreateCommentData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createComment = (
    query: CreateCommentParams,
    data: CreateCommentPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateCommentData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/comments`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple comments at the same time.
 *
 * @tags Comments
 * @name UpdateComments
 * @summary Update Multiple Comments
 * @request PATCH:/comments
 * @response `200` `UpdateCommentsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateComments = (
    query: UpdateCommentsParams,
    data: UpdateCommentsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateCommentsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/comments`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing comments.
 *
 * @tags Comments
 * @name DeleteComments
 * @summary Delete Multiple Comments
 * @request DELETE:/comments
 * @response `200` `DeleteCommentsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteComments = (params: RequestParams = {}) =>
    this.request<
      DeleteCommentsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/comments`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single comment by unique identifier.
 *
 * @tags Comments
 * @name GetComment
 * @summary Retrieve a Comment
 * @request GET:/comments/{id}
 * @secure
 * @response `200` `GetCommentData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getComment = (
    { id, ...query }: GetCommentParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetCommentData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/comments/${id}`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing comment.
 *
 * @tags Comments
 * @name UpdateComment
 * @summary Update a Comment
 * @request PATCH:/comments/{id}
 * @response `200` `UpdateCommentData` Successful request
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
  updateComment = (
    { id, ...query }: UpdateCommentParams,
    data: UpdateCommentPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateCommentData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/comments/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing comment.
 *
 * @tags Comments
 * @name DeleteComment
 * @summary Delete a Comment
 * @request DELETE:/comments/{id}
 * @secure
 * @response `200` `DeleteCommentData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteComment = ({ id }: DeleteCommentParams, params: RequestParams = {}) =>
    this.request<
      DeleteCommentData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/comments/${id}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
}
