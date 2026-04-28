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
  GetActivitiesData,
  GetActivitiesParams,
  GetActivityData,
  GetActivityParams,
} from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Activity<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Returns a list of activity actions.
 *
 * @tags Activity
 * @name GetActivities
 * @summary List Activity Actions
 * @request GET:/activity
 * @response `200` `GetActivitiesData` Successful request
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
  getActivities = (query: GetActivitiesParams, params: RequestParams = {}) =>
    this.request<
      GetActivitiesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/activity`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Retrieves the details of an existing activity action. Provide the primary key of the activity action and Directus will return the corresponding information.
 *
 * @tags Activity
 * @name GetActivity
 * @summary Retrieve an Activity Action
 * @request GET:/activity/{id}
 * @response `200` `GetActivityData` Successful request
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
  getActivity = (
    { id, ...query }: GetActivityParams,
    params: RequestParams = {},
  ) =>
    this.request<
      GetActivityData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/activity/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
}
