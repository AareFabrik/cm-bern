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
  GetRevisionData,
  GetRevisionParams,
  GetRevisionsData,
  GetRevisionsParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Revisions<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the revisions.
 *
 * @tags Revisions
 * @name GetRevisions
 * @summary List Revisions
 * @request GET:/revisions
 * @response `200` `GetRevisionsData` Successful request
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
  getRevisions = (query: GetRevisionsParams, params: RequestParams = {}) =>
    this.request<
      GetRevisionsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/revisions`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Retrieve a single revision by unique identifier.
 *
 * @tags Revisions
 * @name GetRevision
 * @summary Retrieve a Revision
 * @request GET:/revisions/{id}
 * @response `200` `GetRevisionData` Successful request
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
  getRevision = (
    { id, ...query }: GetRevisionParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetRevisionData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/revisions/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
