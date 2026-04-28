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
  SchemaApplyData,
  SchemaApplyPayload,
  SchemaDiffData,
  SchemaDiffParams,
  SchemaDiffPayload,
  SchemaSnapshotData,
  SchemaSnapshotParams,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Schema<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Retrieve the current schema. This endpoint is only available to admin users.
 *
 * @tags Schema
 * @name SchemaSnapshot
 * @summary Retrieve Schema Snapshot
 * @request GET:/schema/snapshot
 * @response `200` `SchemaSnapshotData` Successful request
 * @response `403` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  schemaSnapshot = (query: SchemaSnapshotParams, params: RequestParams = {}) =>
    this.request<
      SchemaSnapshotData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/schema/snapshot`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update the instance's schema by passing the diff previously retrieved via `/schema/diff` endpoint in the JSON request body or a JSON/YAML file. This endpoint is only available to admin users.
 *
 * @tags Schema
 * @name SchemaApply
 * @summary Apply Schema Difference
 * @request POST:/schema/apply
 * @response `204` `SchemaApplyData` Successful request
 * @response `403` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  schemaApply = (data: SchemaApplyPayload, params: RequestParams = {}) =>
    this.request<
      SchemaApplyData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/schema/apply`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });
  /**
 * @description Compare the current instance's schema against the schema snapshot in JSON request body or a JSON/YAML file and retrieve the difference. This endpoint is only available to admin users.
 *
 * @tags Schema
 * @name SchemaDiff
 * @summary Retrieve Schema Difference
 * @request POST:/schema/diff
 * @response `200` `SchemaDiffData` Successful request
 * @response `204` `void` No schema difference.
 * @response `403` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  schemaDiff = (
    query: SchemaDiffParams,
    data: SchemaDiffPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      SchemaDiffData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/schema/diff`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
