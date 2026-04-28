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
  CreatePresetData,
  CreatePresetParams,
  CreatePresetPayload,
  DeletePresetData,
  DeletePresetParams,
  DeletePresetsData,
  GetPresetData,
  GetPresetParams,
  GetPresetsData,
  GetPresetsParams,
  UpdatePresetData,
  UpdatePresetParams,
  UpdatePresetPayload,
  UpdatePresetsData,
  UpdatePresetsParams,
  UpdatePresetsPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Presets<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the presets.
 *
 * @tags Presets
 * @name GetPresets
 * @summary List Presets
 * @request GET:/presets
 * @secure
 * @response `200` `GetPresetsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getPresets = (query: GetPresetsParams, params: RequestParams = {}) =>
    this.request<
      GetPresetsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/presets`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new preset.
 *
 * @tags Presets
 * @name CreatePreset
 * @summary Create a Preset
 * @request POST:/presets
 * @response `200` `CreatePresetData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createPreset = (
    query: CreatePresetParams,
    data: CreatePresetPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreatePresetData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/presets`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple presets at the same time.
 *
 * @tags Presets
 * @name UpdatePresets
 * @summary Update Multiple Presets
 * @request PATCH:/presets
 * @response `200` `UpdatePresetsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updatePresets = (
    query: UpdatePresetsParams,
    data: UpdatePresetsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdatePresetsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/presets`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing presets.
 *
 * @tags Presets
 * @name DeletePresets
 * @summary Delete Multiple Presets
 * @request DELETE:/presets
 * @response `200` `DeletePresetsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deletePresets = (params: RequestParams = {}) =>
    this.request<
      DeletePresetsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/presets`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single preset by unique identifier.
 *
 * @tags Presets
 * @name GetPreset
 * @summary Retrieve a Preset
 * @request GET:/presets/{id}
 * @secure
 * @response `200` `GetPresetData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  getPreset = ({ id, ...query }: GetPresetParams, params: RequestParams = {}) =>
    this.request<
      GetPresetData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/presets/${id}`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing preset.
 *
 * @tags Presets
 * @name UpdatePreset
 * @summary Update a Preset
 * @request PATCH:/presets/{id}
 * @response `200` `UpdatePresetData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updatePreset = (
    { id, ...query }: UpdatePresetParams,
    data: UpdatePresetPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdatePresetData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/presets/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing preset.
 *
 * @tags Presets
 * @name DeletePreset
 * @summary Delete a Preset
 * @request DELETE:/presets/{id}
 * @secure
 * @response `200` `DeletePresetData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deletePreset = ({ id }: DeletePresetParams, params: RequestParams = {}) =>
    this.request<
      DeletePresetData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/presets/${id}`,
      method: "DELETE",
      secure: true,
      ...params,
    });
}
