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
  AcceptInviteData,
  AcceptInvitePayload,
  CreateUserData,
  CreateUserParams,
  DeleteUserData,
  DeleteUserParams,
  DeleteUsersData,
  GetMeData,
  GetMeParams,
  GetUserData,
  GetUserParams,
  GetUsersData,
  GetUsersParams,
  InviteData,
  InvitePayload,
  MeTfaDisableData,
  MeTfaEnableData,
  UpdateLastUsedPageMeData,
  UpdateLastUsedPageMePayload,
  UpdateMeData,
  UpdateUserData,
  UpdateUserParams,
  UpdateUsersData,
  UpdateUsersParams,
  UpdateUsersPayload,
  Users,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Users<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
 * @description List the users.
 *
 * @tags Users
 * @name GetUsers
 * @summary List Users
 * @request GET:/users
 * @response `200` `GetUsersData` Successful request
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
  getUsers = (query: GetUsersParams, params: RequestParams = {}) =>
    this.request<
      GetUsersData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Create a new user.
 *
 * @tags Users
 * @name CreateUser
 * @summary Create a User
 * @request POST:/users
 * @response `200` `CreateUserData` Successful request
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
  createUser = (
    query: CreateUserParams,
    data: Users,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateUserData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users`,
      method: "POST",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Update multiple users at the same time.
 *
 * @tags Users
 * @name UpdateUsers
 * @summary Update Multiple Users
 * @request PATCH:/users
 * @response `200` `UpdateUsersData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  updateUsers = (
    query: UpdateUsersParams,
    data: UpdateUsersPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateUsersData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete multiple existing users.
 *
 * @tags Users
 * @name DeleteUsers
 * @summary Delete Multiple Users
 * @request DELETE:/users
 * @response `200` `DeleteUsersData` Successful request
 * @response `401` `{
    error?: {
  /** @format int64 *\/
    code?: number,
    message?: string,

},

}`
 */
  deleteUsers = (params: RequestParams = {}) =>
    this.request<
      DeleteUsersData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Retrieve a single user by unique identifier.
 *
 * @tags Users
 * @name GetUser
 * @summary Retrieve a User
 * @request GET:/users/{id}
 * @response `200` `GetUserData` Successful request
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
  getUser = ({ id, ...query }: GetUserParams, params: RequestParams = {}) =>
    this.request<
      GetUserData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/${id}`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update an existing user
 *
 * @tags Users
 * @name UpdateUser
 * @summary Update a User
 * @request PATCH:/users/{id}
 * @response `200` `UpdateUserData` Successful request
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
  updateUser = (
    { id, ...query }: UpdateUserParams,
    data: Users,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateUserData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/${id}`,
      method: "PATCH",
      query: query,
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Delete an existing user
 *
 * @tags Users
 * @name DeleteUser
 * @summary Delete a User
 * @request DELETE:/users/{id}
 * @response `200` `DeleteUserData` Successful request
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
  deleteUser = ({ id }: DeleteUserParams, params: RequestParams = {}) =>
    this.request<
      DeleteUserData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/${id}`,
      method: "DELETE",
      ...params,
    });
  /**
 * @description Invites one or more users to this project. It creates a user with an invited status, and then sends an email to the user with instructions on how to activate their account.
 *
 * @tags Users
 * @name Invite
 * @summary Invite User(s)
 * @request POST:/users/invite
 * @response `200` `InviteData` Successful request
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
  invite = (data: InvitePayload, params: RequestParams = {}) =>
    this.request<
      InviteData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/invite`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Accepts and enables an invited user using a JWT invitation token.
 *
 * @tags Users
 * @name AcceptInvite
 * @summary Accept User Invite
 * @request POST:/users/invite/accept
 * @response `200` `AcceptInviteData` Successful request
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
  acceptInvite = (data: AcceptInvitePayload, params: RequestParams = {}) =>
    this.request<
      AcceptInviteData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/invite/accept`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
 * @description Retrieve the currently authenticated user.
 *
 * @tags Users
 * @name GetMe
 * @summary Retrieve Current User
 * @request GET:/users/me
 * @response `200` `GetMeData` Successful request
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
  getMe = (query: GetMeParams, params: RequestParams = {}) =>
    this.request<
      GetMeData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/me`,
      method: "GET",
      query: query,
      format: "json",
      ...params,
    });
  /**
 * @description Update the currently authenticated user.
 *
 * @tags Users
 * @name UpdateMe
 * @summary Update Current User
 * @request PATCH:/users/me
 * @response `200` `UpdateMeData` Successful request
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
  updateMe = (params: RequestParams = {}) =>
    this.request<
      UpdateMeData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/me`,
      method: "PATCH",
      format: "json",
      ...params,
    });
  /**
 * @description Updates the last used page field of the currently authenticated user. This is used internally to be able to open the Directus admin app from the last page you used.
 *
 * @tags Users
 * @name UpdateLastUsedPageMe
 * @summary Update Last Page
 * @request PATCH:/users/me/track/page
 * @response `200` `UpdateLastUsedPageMeData` Successful request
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
  updateLastUsedPageMe = (
    data: UpdateLastUsedPageMePayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateLastUsedPageMeData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/me/track/page`,
      method: "PATCH",
      body: data,
      type: ContentType.Json,
      ...params,
    });
  /**
 * @description Enables two-factor authentication for the currently authenticated user.
 *
 * @tags Users
 * @name MeTfaEnable
 * @summary Enable 2FA
 * @request POST:/users/me/tfa/enable
 * @response `200` `MeTfaEnableData` Successful request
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
  meTfaEnable = (params: RequestParams = {}) =>
    this.request<
      MeTfaEnableData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/me/tfa/enable`,
      method: "POST",
      ...params,
    });
  /**
 * @description Disables two-factor authentication for the currently authenticated user.
 *
 * @tags Users
 * @name MeTfaDisable
 * @summary Disable 2FA
 * @request POST:/users/me/tfa/disable
 * @response `200` `MeTfaDisableData` Successful request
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
  meTfaDisable = (params: RequestParams = {}) =>
    this.request<
      MeTfaDisableData,
      {
        error?: {
          /** @format int64 */
          code?: number;
          message?: string;
        };
      }
    >({
      path: `/users/me/tfa/disable`,
      method: "POST",
      ...params,
    });
}
