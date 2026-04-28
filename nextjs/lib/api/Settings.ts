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
  GetSettingsData,
  GetSettingsParams,
  UpdateSettingData,
  UpdateSettingPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Settings<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the settings.
 *
 * @tags Settings
 * @name GetSettings
 * @summary Retrieve Settings
 * @request GET:/settings
 * @response `200` `GetSettingsData` Successful request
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
  getSettings = (query: GetSettingsParams, params: RequestParams = {}) =>
    this.request<
      GetSettingsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/settings`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update the settings
 *
 * @tags Settings
 * @name UpdateSetting
 * @summary Update Settings
 * @request PATCH:/settings
 * @response `200` `UpdateSettingData` Successful request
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
  updateSetting = (data: UpdateSettingPayload, params: RequestParams = {}) =>
    this.request<
      UpdateSettingData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/settings`,
      method: "PATCH",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
