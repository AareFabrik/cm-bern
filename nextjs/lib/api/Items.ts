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
  CreateItemsCriticalMapsData,
  CreateItemsCriticalMapsFilesData,
  CreateItemsCriticalMapsFilesParams,
  CreateItemsCriticalMapsFilesPayload,
  CreateItemsCriticalMapsParams,
  CreateItemsCriticalMapsPayload,
  CreateItemsRawLocationData,
  CreateItemsRawLocationParams,
  CreateItemsRawLocationPayload,
  CreateItemsRawTrackData,
  CreateItemsRawTrackParams,
  CreateItemsRawTrackPayload,
  DeleteItemsCriticalMapsData,
  DeleteItemsCriticalMapsFilesData,
  DeleteItemsRawLocationData,
  DeleteItemsRawTrackData,
  DeleteSingleItemsCriticalMapsData,
  DeleteSingleItemsCriticalMapsFilesData,
  DeleteSingleItemsCriticalMapsFilesParams,
  DeleteSingleItemsCriticalMapsParams,
  DeleteSingleItemsRawLocationData,
  DeleteSingleItemsRawLocationParams,
  DeleteSingleItemsRawTrackData,
  DeleteSingleItemsRawTrackParams,
  ItemsCriticalMaps,
  ItemsCriticalMapsFiles,
  ItemsRawLocation,
  ItemsRawTrack,
  ReadItemsCriticalMapsData,
  ReadItemsCriticalMapsFilesData,
  ReadItemsCriticalMapsFilesParams,
  ReadItemsCriticalMapsParams,
  ReadItemsRawLocationData,
  ReadItemsRawLocationParams,
  ReadItemsRawTrackData,
  ReadItemsRawTrackParams,
  ReadSingleItemsCriticalMapsData,
  ReadSingleItemsCriticalMapsFilesData,
  ReadSingleItemsCriticalMapsFilesParams,
  ReadSingleItemsCriticalMapsParams,
  ReadSingleItemsRawLocationData,
  ReadSingleItemsRawLocationParams,
  ReadSingleItemsRawTrackData,
  ReadSingleItemsRawTrackParams,
  UpdateItemsCriticalMapsData,
  UpdateItemsCriticalMapsFilesData,
  UpdateItemsCriticalMapsFilesParams,
  UpdateItemsCriticalMapsFilesPayload,
  UpdateItemsCriticalMapsParams,
  UpdateItemsCriticalMapsPayload,
  UpdateItemsRawLocationData,
  UpdateItemsRawLocationParams,
  UpdateItemsRawLocationPayload,
  UpdateItemsRawTrackData,
  UpdateItemsRawTrackParams,
  UpdateItemsRawTrackPayload,
  UpdateSingleItemsCriticalMapsData,
  UpdateSingleItemsCriticalMapsFilesData,
  UpdateSingleItemsCriticalMapsFilesParams,
  UpdateSingleItemsCriticalMapsParams,
  UpdateSingleItemsRawLocationData,
  UpdateSingleItemsRawLocationParams,
  UpdateSingleItemsRawTrackData,
  UpdateSingleItemsRawTrackParams,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Items<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description Create a new critical_maps_files item.
 *
 * @tags Items, ItemsCriticalMapsFiles
 * @name CreateItemsCriticalMapsFiles
 * @summary Create an Item
 * @request POST:/items/critical_maps_files
 * @response `200` `CreateItemsCriticalMapsFilesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createItemsCriticalMapsFiles = (
    query: CreateItemsCriticalMapsFilesParams,
    data: CreateItemsCriticalMapsFilesPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateItemsCriticalMapsFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps_files`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description List the critical_maps_files items.
 *
 * @tags Items, ItemsCriticalMapsFiles
 * @name ReadItemsCriticalMapsFiles
 * @summary List Items
 * @request GET:/items/critical_maps_files
 * @secure
 * @response `200` `ReadItemsCriticalMapsFilesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  readItemsCriticalMapsFiles = (
    query: ReadItemsCriticalMapsFilesParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadItemsCriticalMapsFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps_files`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update multiple critical_maps_files items at the same time.
   *
   * @tags Items, ItemsCriticalMapsFiles
   * @name UpdateItemsCriticalMapsFiles
   * @summary Update Multiple Items
   * @request PATCH:/items/critical_maps_files
   * @response `200` `UpdateItemsCriticalMapsFilesData` Successful request
   */
  updateItemsCriticalMapsFiles = (
    query: UpdateItemsCriticalMapsFilesParams,
    data: UpdateItemsCriticalMapsFilesPayload,
    params: RequestParams = {},
  ) =>
    this.request<UpdateItemsCriticalMapsFilesData, any>({
      path: `/items/critical_maps_files`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing critical_maps_files items.
 *
 * @tags Items, ItemsCriticalMapsFiles
 * @name DeleteItemsCriticalMapsFiles
 * @summary Delete Multiple Items
 * @request DELETE:/items/critical_maps_files
 * @response `200` `DeleteItemsCriticalMapsFilesData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteItemsCriticalMapsFiles = (params: RequestParams = {}) =>
    this.request<
      DeleteItemsCriticalMapsFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps_files`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single critical_maps_files item by unique identifier.
 *
 * @tags Items, ItemsCriticalMapsFiles
 * @name ReadSingleItemsCriticalMapsFiles
 * @summary Retrieve an Item
 * @request GET:/items/critical_maps_files/{id}
 * @response `200` `ReadSingleItemsCriticalMapsFilesData` Successful request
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
  readSingleItemsCriticalMapsFiles = (
    { id, ...query }: ReadSingleItemsCriticalMapsFilesParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadSingleItemsCriticalMapsFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps_files/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing critical_maps_files item.
 *
 * @tags Items, ItemsCriticalMapsFiles
 * @name UpdateSingleItemsCriticalMapsFiles
 * @summary Update an Item
 * @request PATCH:/items/critical_maps_files/{id}
 * @response `200` `UpdateSingleItemsCriticalMapsFilesData` Successful request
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
  updateSingleItemsCriticalMapsFiles = (
    { id, ...query }: UpdateSingleItemsCriticalMapsFilesParams,
    data: ItemsCriticalMapsFiles,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateSingleItemsCriticalMapsFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps_files/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing critical_maps_files item.
 *
 * @tags Items, ItemsCriticalMapsFiles
 * @name DeleteSingleItemsCriticalMapsFiles
 * @summary Delete an Item
 * @request DELETE:/items/critical_maps_files/{id}
 * @response `200` `DeleteSingleItemsCriticalMapsFilesData` Successful request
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
  deleteSingleItemsCriticalMapsFiles = (
    { id }: DeleteSingleItemsCriticalMapsFilesParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteSingleItemsCriticalMapsFilesData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps_files/${id}`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Create a new raw_location item.
 *
 * @tags Items, ItemsRawLocation
 * @name CreateItemsRawLocation
 * @summary Create an Item
 * @request POST:/items/raw_location
 * @response `200` `CreateItemsRawLocationData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createItemsRawLocation = (
    query: CreateItemsRawLocationParams,
    data: CreateItemsRawLocationPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateItemsRawLocationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_location`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description List the raw_location items.
 *
 * @tags Items, ItemsRawLocation
 * @name ReadItemsRawLocation
 * @summary List Items
 * @request GET:/items/raw_location
 * @secure
 * @response `200` `ReadItemsRawLocationData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  readItemsRawLocation = (
    query: ReadItemsRawLocationParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadItemsRawLocationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_location`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update multiple raw_location items at the same time.
   *
   * @tags Items, ItemsRawLocation
   * @name UpdateItemsRawLocation
   * @summary Update Multiple Items
   * @request PATCH:/items/raw_location
   * @response `200` `UpdateItemsRawLocationData` Successful request
   */
  updateItemsRawLocation = (
    query: UpdateItemsRawLocationParams,
    data: UpdateItemsRawLocationPayload,
    params: RequestParams = {},
  ) =>
    this.request<UpdateItemsRawLocationData, any>({
      path: `/items/raw_location`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing raw_location items.
 *
 * @tags Items, ItemsRawLocation
 * @name DeleteItemsRawLocation
 * @summary Delete Multiple Items
 * @request DELETE:/items/raw_location
 * @response `200` `DeleteItemsRawLocationData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteItemsRawLocation = (params: RequestParams = {}) =>
    this.request<
      DeleteItemsRawLocationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_location`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single raw_location item by unique identifier.
 *
 * @tags Items, ItemsRawLocation
 * @name ReadSingleItemsRawLocation
 * @summary Retrieve an Item
 * @request GET:/items/raw_location/{id}
 * @response `200` `ReadSingleItemsRawLocationData` Successful request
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
  readSingleItemsRawLocation = (
    { id, ...query }: ReadSingleItemsRawLocationParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadSingleItemsRawLocationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_location/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing raw_location item.
 *
 * @tags Items, ItemsRawLocation
 * @name UpdateSingleItemsRawLocation
 * @summary Update an Item
 * @request PATCH:/items/raw_location/{id}
 * @response `200` `UpdateSingleItemsRawLocationData` Successful request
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
  updateSingleItemsRawLocation = (
    { id, ...query }: UpdateSingleItemsRawLocationParams,
    data: ItemsRawLocation,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateSingleItemsRawLocationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_location/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing raw_location item.
 *
 * @tags Items, ItemsRawLocation
 * @name DeleteSingleItemsRawLocation
 * @summary Delete an Item
 * @request DELETE:/items/raw_location/{id}
 * @response `200` `DeleteSingleItemsRawLocationData` Successful request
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
  deleteSingleItemsRawLocation = (
    { id }: DeleteSingleItemsRawLocationParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteSingleItemsRawLocationData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_location/${id}`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Create a new critical_maps item.
 *
 * @tags Items, ItemsCriticalMaps
 * @name CreateItemsCriticalMaps
 * @summary Create an Item
 * @request POST:/items/critical_maps
 * @response `200` `CreateItemsCriticalMapsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createItemsCriticalMaps = (
    query: CreateItemsCriticalMapsParams,
    data: CreateItemsCriticalMapsPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateItemsCriticalMapsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description List the critical_maps items.
 *
 * @tags Items, ItemsCriticalMaps
 * @name ReadItemsCriticalMaps
 * @summary List Items
 * @request GET:/items/critical_maps
 * @secure
 * @response `200` `ReadItemsCriticalMapsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  readItemsCriticalMaps = (
    query: ReadItemsCriticalMapsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadItemsCriticalMapsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update multiple critical_maps items at the same time.
   *
   * @tags Items, ItemsCriticalMaps
   * @name UpdateItemsCriticalMaps
   * @summary Update Multiple Items
   * @request PATCH:/items/critical_maps
   * @response `200` `UpdateItemsCriticalMapsData` Successful request
   */
  updateItemsCriticalMaps = (
    query: UpdateItemsCriticalMapsParams,
    data: UpdateItemsCriticalMapsPayload,
    params: RequestParams = {},
  ) =>
    this.request<UpdateItemsCriticalMapsData, any>({
      path: `/items/critical_maps`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing critical_maps items.
 *
 * @tags Items, ItemsCriticalMaps
 * @name DeleteItemsCriticalMaps
 * @summary Delete Multiple Items
 * @request DELETE:/items/critical_maps
 * @response `200` `DeleteItemsCriticalMapsData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteItemsCriticalMaps = (params: RequestParams = {}) =>
    this.request<
      DeleteItemsCriticalMapsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single critical_maps item by unique identifier.
 *
 * @tags Items, ItemsCriticalMaps
 * @name ReadSingleItemsCriticalMaps
 * @summary Retrieve an Item
 * @request GET:/items/critical_maps/{id}
 * @response `200` `ReadSingleItemsCriticalMapsData` Successful request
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
  readSingleItemsCriticalMaps = (
    { id, ...query }: ReadSingleItemsCriticalMapsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadSingleItemsCriticalMapsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing critical_maps item.
 *
 * @tags Items, ItemsCriticalMaps
 * @name UpdateSingleItemsCriticalMaps
 * @summary Update an Item
 * @request PATCH:/items/critical_maps/{id}
 * @response `200` `UpdateSingleItemsCriticalMapsData` Successful request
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
  updateSingleItemsCriticalMaps = (
    { id, ...query }: UpdateSingleItemsCriticalMapsParams,
    data: ItemsCriticalMaps,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateSingleItemsCriticalMapsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing critical_maps item.
 *
 * @tags Items, ItemsCriticalMaps
 * @name DeleteSingleItemsCriticalMaps
 * @summary Delete an Item
 * @request DELETE:/items/critical_maps/{id}
 * @response `200` `DeleteSingleItemsCriticalMapsData` Successful request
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
  deleteSingleItemsCriticalMaps = (
    { id }: DeleteSingleItemsCriticalMapsParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteSingleItemsCriticalMapsData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/critical_maps/${id}`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Create a new raw_track item.
 *
 * @tags Items, ItemsRawTrack
 * @name CreateItemsRawTrack
 * @summary Create an Item
 * @request POST:/items/raw_track
 * @response `200` `CreateItemsRawTrackData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  createItemsRawTrack = (
    query: CreateItemsRawTrackParams,
    data: CreateItemsRawTrackPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateItemsRawTrackData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_track`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description List the raw_track items.
 *
 * @tags Items, ItemsRawTrack
 * @name ReadItemsRawTrack
 * @summary List Items
 * @request GET:/items/raw_track
 * @secure
 * @response `200` `ReadItemsRawTrackData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  readItemsRawTrack = (
    query: ReadItemsRawTrackParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadItemsRawTrackData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_track`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update multiple raw_track items at the same time.
   *
   * @tags Items, ItemsRawTrack
   * @name UpdateItemsRawTrack
   * @summary Update Multiple Items
   * @request PATCH:/items/raw_track
   * @response `200` `UpdateItemsRawTrackData` Successful request
   */
  updateItemsRawTrack = (
    query: UpdateItemsRawTrackParams,
    data: UpdateItemsRawTrackPayload,
    params: RequestParams = {},
  ) =>
    this.request<UpdateItemsRawTrackData, any>({
      path: `/items/raw_track`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing raw_track items.
 *
 * @tags Items, ItemsRawTrack
 * @name DeleteItemsRawTrack
 * @summary Delete Multiple Items
 * @request DELETE:/items/raw_track
 * @response `200` `DeleteItemsRawTrackData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteItemsRawTrack = (params: RequestParams = {}) =>
    this.request<
      DeleteItemsRawTrackData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_track`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single raw_track item by unique identifier.
 *
 * @tags Items, ItemsRawTrack
 * @name ReadSingleItemsRawTrack
 * @summary Retrieve an Item
 * @request GET:/items/raw_track/{id}
 * @response `200` `ReadSingleItemsRawTrackData` Successful request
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
  readSingleItemsRawTrack = (
    { id, ...query }: ReadSingleItemsRawTrackParams,
    params: RequestParams = {},
  ) =>
    this.request<
      ReadSingleItemsRawTrackData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_track/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing raw_track item.
 *
 * @tags Items, ItemsRawTrack
 * @name UpdateSingleItemsRawTrack
 * @summary Update an Item
 * @request PATCH:/items/raw_track/{id}
 * @response `200` `UpdateSingleItemsRawTrackData` Successful request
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
  updateSingleItemsRawTrack = (
    { id, ...query }: UpdateSingleItemsRawTrackParams,
    data: ItemsRawTrack,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateSingleItemsRawTrackData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_track/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing raw_track item.
 *
 * @tags Items, ItemsRawTrack
 * @name DeleteSingleItemsRawTrack
 * @summary Delete an Item
 * @request DELETE:/items/raw_track/{id}
 * @response `200` `DeleteSingleItemsRawTrackData` Successful request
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
  deleteSingleItemsRawTrack = (
    { id }: DeleteSingleItemsRawTrackParams,
    params: RequestParams = {},
  ) =>
    this.request<
      DeleteSingleItemsRawTrackData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/items/raw_track/${id}`,
      method: "DELETE",
      ...params,
    });
}
