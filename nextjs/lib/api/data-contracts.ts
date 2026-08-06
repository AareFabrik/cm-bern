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

export interface Diff {
  hash?: string;
  diff?: {
    collections?: {
      collection?: string;
      diff?: object[];
    }[];
    fields?: {
      collection?: string;
      field?: string;
      diff?: object[];
    }[];
    relations?: {
      collection?: string;
      field?: string;
      related_collection?: string;
      diff?: object[];
    }[];
  };
}

export interface Files {
  /**
   * Unique identifier for the file.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id?: string;
  /**
   * Where the file is stored. Either `local` for the local filesystem or the name of the storage adapter (for example `s3`).
   * @example "local"
   */
  storage?: string;
  /**
   * Name of the file on disk. By default, Directus uses a random hash for the filename.
   * @example "a88c3b72-ac58-5436-a4ec-b2858531333a.jpg"
   */
  filename_disk?: string;
  /**
   * How you want to the file to be named when it's being downloaded.
   * @example "avatar.jpg"
   */
  filename_download?: string;
  /**
   * Title for the file. Is extracted from the filename on upload, but can be edited by the user.
   * @example "User Avatar"
   */
  title?: string;
  /**
   * MIME type of the file.
   * @example "image/jpeg"
   */
  type?: string;
  /**
   * Virtual folder where this file resides in.
   * @example null
   */
  folder?: string | Folders | null;
  /**
   * Who uploaded the file.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  uploaded_by?: string | Users;
  /**
   * When the file was created.
   * @format date-time
   * @example "2019-12-03T00:10:15+00:00"
   */
  created_on?: string;
  modified_by?: string | Users | null;
  /** @format timestamp */
  modified_on?: string;
  /**
   * Character set of the file.
   * @example "binary"
   */
  charset?: string | null;
  /**
   * Size of the file in bytes.
   * @example 137862
   */
  filesize?: number;
  /**
   * Width of the file in pixels. Only applies to images.
   * @example 800
   */
  width?: number | null;
  /**
   * Height of the file in pixels. Only applies to images.
   * @example 838
   */
  height?: number | null;
  /**
   * Duration of the file in seconds. Only applies to audio and video.
   * @example 0
   */
  duration?: number | null;
  /**
   * Where the file was embedded from.
   * @example null
   */
  embed?: string | null;
  /** Description for the file. */
  description?: string | null;
  /** Where the file was created. Is automatically populated based on Exif data for images. */
  location?: string | null;
  /** Tags for the file. Is automatically populated based on Exif data for images. */
  tags?: string[] | null;
  /** IPTC, Exif, and ICC metadata extracted from file */
  metadata?: object | null;
  focal_point_x?: number | null;
  focal_point_y?: number | null;
  tus_id?: string | null;
  tus_data?: any;
  /**
   * When the file was last uploaded/replaced.
   * @format date-time
   * @example "2019-12-03T00:10:15+00:00"
   */
  uploaded_on?: string;
}

export interface Folders {
  /**
   * Unique identifier for the folder.
   * @example "0cf0e03d-4364-45df-b77b-ca61f61869d2"
   */
  id?: string;
  /**
   * Name of the folder.
   * @example "New York"
   */
  name?: string;
  /**
   * Unique identifier of the parent folder. This allows for nested folders.
   * @example null
   */
  parent?: string | Folders | null;
}

export interface Roles {
  /**
   * Unique identifier for the role.
   * @example "2f24211d-d928-469a-aea3-3c8f53d4e426"
   */
  id?: string;
  /**
   * Name of the role.
   * @example "Administrator"
   */
  name?: string;
  /**
   * The role's icon.
   * @example "verified_user"
   */
  icon?: string;
  /**
   * Description of the role.
   * @example "Admins have access to all managed data within the system by default"
   */
  description?: string | null;
  /** $t:field_options.directus_roles.parent_note */
  parent?: string | Roles | null;
  /** $t:field_options.directus_roles.children_note */
  children?: (string | Roles)[] | null;
  policies?: any;
  users?: (string | Users)[] | null;
}

export interface Schema {
  /** @example 1 */
  version?: number;
  directus?: string;
  vendor?: string;
  collections?: Collections[];
  fields?: Fields[];
  relations?: Relations[];
}

export interface Users {
  /**
   * Unique identifier for the user.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  id?: string;
  /**
   * First name of the user.
   * @example "Admin"
   */
  first_name?: string;
  /**
   * Last name of the user.
   * @example "User"
   */
  last_name?: string;
  /**
   * Unique email address for the user.
   * @format email
   * @example "admin@example.com"
   */
  email?: string;
  /** Password of the user. */
  password?: string;
  /**
   * The user's location.
   * @example null
   */
  location?: string | null;
  /**
   * The user's title.
   * @example null
   */
  title?: string | null;
  /**
   * The user's description.
   * @example null
   */
  description?: string | null;
  /**
   * The user's tags.
   * @example null
   */
  tags?: string[] | null;
  /**
   * The user's avatar.
   * @example null
   */
  avatar?: string | Files | null;
  /**
   * The user's language used in Directus.
   * @example "en-US"
   */
  language?: string;
  /**
   * The 2FA secret string that's used to generate one time passwords.
   * @example null
   */
  tfa_secret?: string | null;
  /**
   * Status of the user.
   * @example "active"
   */
  status?: "active" | "invited" | "draft" | "suspended" | "deleted";
  /**
   * Unique identifier of the role of this user.
   * @example "2f24211d-d928-469a-aea3-3c8f53d4e426"
   */
  role?: string | Roles;
  /** Static token for the user. */
  token?: string | null;
  /**
   * When this user used the API last.
   * @format date-time
   * @example "2020-05-31T14:32:37Z"
   */
  last_access?: string | null;
  /**
   * Last page that the user was on.
   * @example "/my-project/settings/collections/a"
   */
  last_page?: string | null;
  provider?: string;
  external_identifier?: string | null;
  auth_data?: any;
  email_notifications?: boolean | null;
  appearance?: string | null;
  theme_dark?: string | null;
  theme_light?: string | null;
  theme_light_overrides?: any;
  theme_dark_overrides?: any;
  text_direction?: string;
  policies?: any;
}

export interface Query {
  /**
   * Control what fields are being returned in the object.
   * @example ["*","*.*"]
   */
  fields?: string[];
  /** @example {"<field>":{"<operator>":"<value>"}} */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /**
   * How to sort the returned items.
   * @example ["-date_created"]
   */
  sort?: string[];
  /** Set the maximum number of items that will be returned */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
  /**
   * Deep allows you to set any of the other query parameters on a nested relational dataset.
   * @example {"related_articles":{"_limit":3}}
   */
  deep?: object;
}

export interface XMetadata {
  /** Returns the total item count of the collection you're querying. */
  total_count?: number;
  /** Returns the item count of the collection you're querying, taking the current filter/search parameters into account. */
  filter_count?: number;
}

export interface Activity {
  /**
   * Unique identifier for the object.
   * @example 2
   */
  id?: number;
  /**
   * Action that was performed.
   * @example "update"
   */
  action?: "create" | "update" | "delete" | "login";
  /** The user who performed this action. */
  user?: string | Users | null;
  /**
   * When the action happened.
   * @format date-time
   * @example "2019-12-05T22:52:09Z"
   */
  timestamp?: string;
  /**
   * The IP address of the user at the time the action took place.
   * @example "127.0.0.1"
   */
  ip?: string;
  /**
   * User agent string of the browser the user used when the action took place.
   * @example "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_1) AppleWebKit/537.36 (KHTML,like Gecko) Chrome/78.0.3904.108 Safari/537.36"
   */
  user_agent?: string;
  /** Collection identifier in which the item resides. */
  collection?: string | Collections;
  /**
   * Unique identifier for the item the action applied to. This is always a string, even for integer primary keys.
   * @example "328"
   */
  item?: string;
  /**
   * Origin of the request when the action took place.
   * @example "https://directus.io"
   */
  origin?: string;
  revisions?: (number | Revisions)[] | null;
}

export interface Presets {
  /**
   * Unique identifier for this single collection preset.
   * @example 155
   */
  id?: number;
  /** Name for the bookmark. If this is set, the preset will be considered a bookmark. */
  bookmark?: string | null;
  /**
   * The unique identifier of the user to whom this collection preset applies.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  user?: string | Users | null;
  /**
   * The unique identifier of a role in the platform. If `user` is null, this will be used to apply the collection preset or bookmark for all users in the role.
   * @example "50419801-0f30-8644-2b3c-9bc2d980d0a0"
   */
  role?: string | Roles | null;
  /**
   * What collection this collection preset is used for.
   * @example "articles"
   */
  collection?: string | Collections;
  /** Search query. */
  search?: string | null;
  /**
   * Key of the layout that is used.
   * @example null
   */
  layout?: string;
  /**
   * Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.
   * @example {"cards":{"sort":"-published_on"}}
   */
  layout_query?: any;
  /**
   * Options of the views. The properties in here are controlled by the layout.
   * @example {"cards":{"icon":"account_circle","title":"{{ first_name }} {{ last_name }}","subtitle":"{{ title }}","size":3}}
   */
  layout_options?: any;
  refresh_interval?: number | null;
  filter?: any;
  icon?: string | null;
  color?: string | null;
}

export interface Collections {
  /**
   * The collection key.
   * @example "customers"
   */
  collection?: string;
  icon?: string | null;
  note?: string | null;
  display_template?: string | null;
  hidden?: boolean;
  singleton?: boolean;
  /** $t:field_options.directus_collections.collection_naming_translations_note */
  translations?: any;
  archive_field?: string | null;
  archive_app_filter?: boolean;
  archive_value?: string | null;
  unarchive_value?: string | null;
  sort_field?: string | null;
  accountability?: string | null;
  color?: string | null;
  item_duplication_fields?: any;
  sort?: number | null;
  group?: string | Collections | null;
  collapse?: string;
  preview_url?: string | null;
  versioning?: boolean;
}

export interface Fields {
  id?: number;
  /**
   * Unique name of the collection this field is in.
   * @example "about_us"
   */
  collection?: string;
  /**
   * Unique name of the field. Field name is unique within the collection.
   * @example "id"
   */
  field?: string;
  special?: string[] | null;
  interface?: string | null;
  options?: any;
  display?: string | null;
  display_options?: any;
  readonly?: boolean;
  hidden?: boolean;
  sort?: number | null;
  width?: string | null;
  translations?: any;
  note?: string | null;
  conditions?: any;
  required?: boolean | null;
  group?: number | Fields | null;
  validation?: any;
  validation_message?: string | null;
  searchable?: boolean;
}

export interface Permissions {
  /**
   * Unique identifier for the permission.
   * @example 1
   */
  id?: number;
  /**
   * What collection this permission applies to.
   * @example "customers"
   */
  collection?: string;
  /**
   * What action this permission applies to.
   * @example "create"
   */
  action?: "create" | "read" | "update" | "delete";
  /** JSON structure containing the permissions checks for this permission. */
  permissions?: object | null;
  /** JSON structure containing the validation checks for this permission. */
  validation?: object | null;
  /** JSON structure containing the preset value for created/updated items. */
  presets?: object | null;
  /** CSV of fields that the user is allowed to interact with. */
  fields?: string[] | null;
  policy?: any;
}

export interface Relations {
  /**
   * Unique identifier for the relation.
   * @example 1
   */
  id?: number;
  /**
   * Collection that has the field that holds the foreign key.
   * @example "directus_activity"
   */
  many_collection?: string;
  /**
   * Foreign key. Field that holds the primary key of the related collection.
   * @example "user"
   */
  many_field?: string;
  /**
   * Collection on the _one_ side of the relationship.
   * @example "directus_users"
   */
  one_collection?: string;
  /**
   * Alias column that serves as the _one_ side of the relationship.
   * @example null
   */
  one_field?: string | null;
  one_collection_field?: string | null;
  one_allowed_collections?: string[] | null;
  /**
   * Field on the junction table that holds the many field of the related relation.
   * @example null
   */
  junction_field?: string | null;
  sort_field?: string | null;
  one_deselect_action?: string;
}

export interface Revisions {
  /**
   * Unique identifier for the revision.
   * @example 1
   */
  id?: number;
  /**
   * Unique identifier for the activity record.
   * @example 2
   */
  activity?: number | Activity;
  /**
   * Collection of the updated item.
   * @example "articles"
   */
  collection?: string | Collections;
  /**
   * Primary key of updated item.
   * @example "168"
   */
  item?: string;
  /**
   * Copy of item state at time of update.
   * @example {"author":1,"body":"This is my first post","featured_image":15,"id":"168","title":"Hello, World!"}
   */
  data?: object | null;
  /**
   * Changes between the previous and the current revision.
   * @example {"title":"Hello, World!"}
   */
  delta?: object;
  /**
   * If the current item was updated relationally, this is the id of the parent revision record
   * @example null
   */
  parent?: number | null;
  /**
   * Associated version of this revision.
   * @example "draft"
   */
  version?: string | Versions;
}

export interface Flows {
  /**
   * Unique identifier for the flow.
   * @example "2f24211d-d928-469a-aea3-3c8f53d4e426"
   */
  id?: string;
  /**
   * The name of the flow.
   * @example "Update Articles Flow"
   */
  name?: string;
  /**
   * Icon displayed in the Admin App for the flow.
   * @example "bolt"
   */
  icon?: string;
  /**
   * Color of the icon displayed in the Admin App for the flow.
   * @example "#112233"
   */
  color?: string | null;
  description?: string | null;
  /**
   * Current status of the flow.
   * @default "active"
   * @example "active"
   */
  status?: "active" | "inactive";
  /**
   * Type of trigger for the flow. One of `hook`, `webhook`, `operation`, `schedule`, `manual`.
   * @example "manual"
   */
  trigger?: string;
  /**
   * The permission used during the flow. One of `$public`, `$trigger`, `$full`, or UUID of a role.
   * @example "$trigger"
   */
  accountability?: string;
  /**
   * Options of the selected trigger for the flow.
   * @example null
   */
  options?: object | null;
  /**
   * UUID of the operation connected to the trigger in the flow.
   * @example "92e82998-e421-412f-a513-13701e83e4ce"
   */
  operation?: string | Operations;
  /**
   * Timestamp in ISO8601 when the flow was created.
   * @format date-time
   * @example "2022-05-11T13:14:52Z"
   */
  date_created?: string | null;
  /**
   * The user who created the flow.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  user_created?: string | Users;
  operations?: (string | Operations)[] | null;
}

export interface Operations {
  /**
   * Unique identifier for the operation.
   * @example "2f24211d-d928-469a-aea3-3c8f53d4e426"
   */
  id?: string;
  /**
   * The name of the operation.
   * @example "Log to Console"
   */
  name?: string;
  /**
   * Key for the operation. Must be unique within a given flow.
   * @example "log_console"
   */
  key?: string;
  /**
   * Type of operation. One of `log`, `mail`, `notification`, `create`, `read`, `request`, `sleep`, `transform`, `trigger`, `condition`, or any type of custom operation extensions.
   * @example "log"
   */
  type?: string;
  /**
   * Position of the operation on the X axis within the flow workspace.
   * @example 12
   */
  position_x?: number;
  /**
   * Position of the operation on the Y axis within the flow workspace.
   * @example 12
   */
  position_y?: number;
  /**
   * Options depending on the type of the operation.
   * @example null
   */
  options?: object | null;
  /**
   * The operation triggered when the current operation succeeds (or `then` logic of a condition operation).
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  resolve?: string | Operations;
  /**
   * The operation triggered when the current operation fails (or `otherwise` logic of a condition operation).
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  reject?: string | Operations;
  flow?: string | Flows;
  /**
   * Timestamp in ISO8601 when the operation was created.
   * @format date-time
   * @example "2022-05-11T13:14:52Z"
   */
  date_created?: string | null;
  /**
   * The user who created the operation.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  user_created?: string | Users;
}

export interface Extensions {
  enabled?: boolean;
  /** @format uuid */
  id?: string;
  folder?: string;
  source?: string;
  /**
   * Name of the bundle the extension is in.
   * @example "directus-extension-my-bundle"
   */
  bundle?: string | null;
}

export interface Versions {
  /**
   * Primary key of the Content Version.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  id?: string;
  /**
   * Key of the Content Version, used as the value for the "version" query parameter.
   * @example "draft"
   */
  key?: string;
  /**
   * Descriptive name of the Content Version.
   * @example "My Draft"
   */
  name?: string;
  /**
   * Name of the collection the Content Version is created on.
   * @example "articles"
   */
  collection?: string | Collections;
  /**
   * The item the Content Version is created on.
   * @example "168"
   */
  item?: string;
  hash?: string | null;
  /**
   * When the Content Version was created.
   * @format date-time
   * @example "2022-05-11T13:14:52Z"
   */
  date_created?: string | null;
  /**
   * When the Content Version was last updated.
   * @format date-time
   * @example "2022-05-11T13:14:53Z"
   */
  date_updated?: string | null;
  /**
   * User that created the Content Version.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  user_created?: string | Users;
  /**
   * User that last updated the Content Version.
   * @example "63716273-0f29-4648-8a2a-2af2948f6f78"
   */
  user_updated?: string | Users;
  /**
   * The current changes compared to the main version of the item.
   * @example {"my_field":"Updated Value"}
   */
  delta?: object;
}

export interface Comments {
  /**
   * Unique identifier for this single collection preset.
   * @example "81dfa7e0-56d2-471f-b96a-1cf8a62bdf28"
   */
  id?: string;
  /**
   * The collection of the item the Comment is created for.
   * @example "articles"
   */
  collection?: string | Collections;
  /**
   * The item the Comment is created for.
   * @example "123"
   */
  item?: string;
  /**
   * User comment. This will store the comments that show up in the right sidebar of the item edit page in the admin app.
   * @example "This is a comment"
   */
  comment?: string;
  /**
   * When the Comment was created.
   * @format date-time
   * @example "2024-01-23T12:34:56Z"
   */
  date_created?: string | null;
  /**
   * When the Comment was updated.
   * @format date-time
   * @example "2024-01-23T12:34:56Z"
   */
  date_updated?: string | null;
  /**
   * User that created the Comment.
   * @example "81dfa7e0-56d2-471f-b96a-1cf8a62bdf28"
   */
  user_created?: string | Users;
  /**
   * User that updated the Comment.
   * @example "81dfa7e0-56d2-471f-b96a-1cf8a62bdf28"
   */
  user_updated?: string | Users;
}

export interface Settings {
  /**
   * Unique identifier for the setting.
   * @example 1
   */
  id?: number;
  /**
   * The name of the project.
   * @example "Directus"
   */
  project_name?: string;
  /**
   * The url of the project.
   * @example null
   */
  project_url?: string | null;
  /**
   * The brand color of the project.
   * @example null
   */
  project_color?: string | null;
  /**
   * The logo of the project.
   * @example null
   */
  project_logo?: string | null;
  /**
   * The foreground of the project.
   * @example null
   */
  public_foreground?: string | null;
  /**
   * The background of the project.
   * @example null
   */
  public_background?: {
    id?: string;
    type?: string;
  } | null;
  /**
   * Note rendered on the public pages of the app.
   * @example null
   */
  public_note?: string | null;
  /**
   * Allowed authentication login attempts before the user's status is set to blocked.
   * @example 25
   */
  auth_login_attempts?: number;
  /** Authentication password policy. */
  auth_password_policy?: string | null;
  /**
   * What transformations are allowed in the assets endpoint.
   * @example "all"
   */
  storage_asset_transform?: "all" | "none" | "presets" | null;
  /**
   * Array of allowed
   * @example null
   */
  storage_asset_presets?: {
    /** Key for the asset. Used in the assets endpoint. */
    key?: string;
    /** Whether to crop the thumbnail to match the size, or maintain the aspect ratio. */
    fit?: "cover" | "contain" | "inside" | "outside";
    /** Width of the thumbnail. */
    width?: number;
    /** Height of the thumbnail. */
    height?: number;
    /** No image upscale */
    withoutEnlargement?: boolean;
    /** Quality of the compression used. */
    quality?: number;
    /** Reformat output image */
    format?: "" | "jpeg" | "png" | "webp" | "tiff" | "avif";
    /** Additional transformations to apply */
    transforms?: {
      /** The Sharp method name */
      method?: string;
      /** A list of arguments to pass to the Sharp method */
      arguments?:
        | {
            /** A JSON representation of the argument value */
            argument?: string;
          }[]
        | null;
    }[];
  }[];
  custom_css?: string | null;
  /**
   * Default folder to place files
   * @format uuid
   */
  storage_default_folder?: string;
  basemaps?: any;
  mapbox_key?: string | null;
  module_bar?: any;
  project_descriptor?: string | null;
  default_language?: string;
  custom_aspect_ratios?: any;
  /** $t:field_options.directus_settings.project_favicon_note */
  public_favicon?: string | Files | null;
  default_appearance?: string;
  default_theme_light?: string | null;
  theme_light_overrides?: any;
  default_theme_dark?: string | null;
  theme_dark_overrides?: any;
  report_error_url?: string | null;
  report_bug_url?: string | null;
  report_feature_url?: string | null;
  /** $t:fields.directus_settings.public_registration_note */
  public_registration?: boolean;
  /** $t:fields.directus_settings.public_registration_verify_email_note */
  public_registration_verify_email?: boolean;
  /** $t:fields.directus_settings.public_registration_role_note */
  public_registration_role?: string | Roles | null;
  /** $t:fields.directus_settings.public_registration_email_filter_note */
  public_registration_email_filter?: any;
  visual_editor_urls?: any;
  /** @format uuid */
  project_id?: string | null;
  /** $t:fields.directus_settings.mcp_enabled_note */
  mcp_enabled?: boolean;
  /** $t:fields.directus_settings.mcp_allow_deletes_note */
  mcp_allow_deletes?: boolean;
  /** $t:fields.directus_settings.mcp_prompts_collection_note */
  mcp_prompts_collection?: string | null;
  /** $t:fields.directus_settings.mcp_system_prompt_enabled_note */
  mcp_system_prompt_enabled?: boolean;
  /** $t:fields.directus_settings.mcp_system_prompt_note */
  mcp_system_prompt?: string | null;
  project_owner?: string | null;
  project_usage?: string | null;
  org_name?: string | null;
  product_updates?: boolean | null;
  project_status?: string | null;
  ai_openai_api_key?: string | null;
  ai_anthropic_api_key?: string | null;
  /** $t:fields.directus_settings.ai_system_prompt_note */
  ai_system_prompt?: string | null;
  ai_google_api_key?: string | null;
  ai_openai_compatible_api_key?: string | null;
  ai_openai_compatible_base_url?: string | null;
  ai_openai_compatible_name?: string | null;
  ai_openai_compatible_models?: any;
  ai_openai_compatible_headers?: any;
  ai_openai_allowed_models?: any;
  ai_anthropic_allowed_models?: any;
  ai_google_allowed_models?: any;
  /** $t:fields.directus_settings.collaborative_editing_note */
  collaborative_editing_enabled?: boolean;
}

export interface ItemsCriticalMapsFiles {
  id?: number;
  critical_maps_id?: number | ItemsCriticalMaps | null;
  directus_files_id?: string | Files | null;
}

export interface ItemsRawLocation {
  id?: number;
  latitude?: number | null;
  longitude?: number | null;
  raw_track?: number | ItemsRawTrack | null;
  timestamp?: number | null;
}

export interface ItemsCriticalMaps {
  id?: number;
  status?: string;
  tracks?: object | null;
  title?: string | null;
  number_of_participants?: number | null;
  /** @format timestamp */
  timestamp?: string | null;
  weather?: string | null;
  text?: string | null;
  files?: (number | ItemsCriticalMapsFiles)[] | null;
  raw_tracks?: (number | ItemsRawTrack)[] | null;
}

export interface ItemsRawTrack {
  id?: number;
  device?: string | null;
  critical_maps?: number | ItemsCriticalMaps | null;
  raw_locations?: (number | ItemsRawLocation)[] | null;
}

export interface GetAssetParams {
  /** The key of the asset size configured in settings. */
  key?: string;
  /** A JSON array of image transformations */
  transforms?: string;
  /** Download the asset to your computer */
  download?: boolean;
  /** The id of the file. */
  id: string;
}

export type GetAssetData = string;

export interface LoginPayload {
  /**
   * Email address of the user you're retrieving the access token for.
   * @example "admin@example.com"
   */
  email: string;
  /**
   * Password of the user.
   * @format password
   * @example "password"
   */
  password: string;
  /**
   * Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.
   * @default "json"
   */
  mode?: "json" | "cookie" | "session";
  /** The user's one-time-password (if MFA is enabled). */
  otp?: string;
}

export interface LoginData {
  data?: {
    /** @example "eyJhbGciOiJI..." */
    access_token?: string;
    /** @example 900 */
    expires?: number;
    /** @example "yuOJkjdPXMd..." */
    refresh_token?: string;
  };
}

export interface RefreshPayload {
  /**
   * JWT access token you want to refresh. This token can't be expired.
   * @example "eyJ0eXAiOiJKV..."
   */
  refresh_token?: string;
  /**
   * Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.
   * @default "json"
   */
  mode?: "json" | "cookie" | "session";
}

export interface RefreshData {
  data?: {
    /** @example "eyJhbGciOiJI..." */
    access_token?: string;
    /** @example 900 */
    expires?: number;
    /** @example "Gy-caJMpmGTA..." */
    refresh_token?: string;
  };
}

export interface LogoutPayload {
  /**
   * The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.
   * @example "eyJ0eXAiOiJKV..."
   */
  refresh_token?: string;
  /** Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie. */
  mode?: "json" | "cookie" | "session";
}

export type LogoutData = any;

export interface PasswordRequestPayload {
  /**
   * Email address of the user you're requesting a reset for.
   * @example "admin@example.com"
   */
  email: string;
}

export interface PasswordResetPayload {
  /**
   * One-time use JWT token that is used to verify the user.
   * @example "eyJ0eXAiOiJKV1Qi..."
   */
  token: string;
  /**
   * New password for the user.
   * @format password
   * @example "password"
   */
  password: string;
}

export interface OauthData {
  public?: boolean;
  /** @example ["github","facebook"] */
  data?: string[];
}

export interface OauthProviderParams {
  /** Where to redirect on successful login.<br/>If set the authentication details are set inside cookies otherwise a JSON is returned. */
  redirect?: string;
  /** Key of the activated OAuth provider. */
  provider: string;
}

export interface OauthProviderData {
  public?: boolean;
  data?: {
    token?: string;
  };
}

export interface SchemaSnapshotParams {
  /** Saves the API response to a file. Accepts one of "csv", "csv_utf8", "json", "xml", "yaml". */
  export?: "csv" | "csv_utf8" | "json" | "xml" | "yaml";
}

export interface SchemaSnapshotData {
  data?: Schema;
}

export interface SchemaApplyPayload {
  data?: Diff;
}

export type SchemaApplyData = any;

export interface SchemaDiffPayload {
  data?: Schema;
}

export interface SchemaDiffParams {
  /** Bypass version and database vendor restrictions. */
  force?: boolean;
}

export interface SchemaDiffData {
  data?: Diff;
}

export interface ServerInfoParams {
  /** The first time you create a project, the provided token will be saved and required for subsequent project installs. It can also be found and configured in `/config/__api.json` on your server. */
  super_admin_token: number;
}

export interface ServerInfoData {
  data?: object;
}

/**
 * @pattern pong
 * @example "pong"
 */
export type PingData = string;

export interface HashGeneratePayload {
  /** String to hash. */
  string: string;
}

export interface HashGenerateData {
  /** @example "$argon2i$v=19$m=4096,t=3,p=1$pOyIa/zmRAjCVLb2f7kOyg$DasoO6LzMM+6iKfzCDq6JbsYsZWLSm33p7i9NxL9mDc" */
  data?: string;
}

export interface HashVerifyPayload {
  /** String to hash. */
  string: string;
  /** Hash you want to verify against. */
  hash: string;
}

export interface HashVerifyData {
  /** @example true */
  data?: boolean;
}

export interface SortPayload {
  /** Primary key of item to move */
  item?: number;
  /** Primary key of item where to move the current item to */
  to?: number;
}

export interface SortParams {
  /** Collection identifier */
  collection: string;
}

export type SortData = any;

export interface ImportPayload {
  /** @format binary */
  file?: File;
}

export interface ImportParams {
  /** Collection identifier */
  collection: string;
}

export type ImportData = any;

export interface ExportPayload {
  /** What file format to save the export to. One of csv, csv_utf8, xml, json, yaml */
  format: "csv" | "csv_utf8" | "xml" | "json" | "yaml";
  query: Query;
  file: Files;
}

export interface ExportParams {
  /** Collection identifier */
  collection: string;
}

export type ExportData = any;

export type ClearCacheData = any;

export interface RandomParams {
  /** Length of the random string. */
  length?: number;
}

export interface RandomData {
  /** @example "1>M3+4oh.S" */
  data?: string;
}

export interface GetFoldersParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** What metadata to return in the response. */
  meta?: string;
}

export interface GetFoldersData {
  data?: Folders[];
  meta?: XMetadata;
}

export interface CreateFolderPayload {
  /**
   * Name of the folder.
   * @example "Amsterdam"
   */
  name: string;
  /** Unique identifier of the parent folder. This allows for nested folders. */
  parent?: number;
}

export interface CreateFolderParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateFolderData {
  data?: Folders;
}

export interface UpdateFoldersPayload {
  data?: {
    /**
     * Name of the folder.
     * @example "Amsterdam"
     */
    name: string;
    /** Unique identifier of the parent folder. This allows for nested folders. */
    parent?: number;
  };
  keys?: string[];
}

export interface UpdateFoldersParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateFoldersData {
  data?: Folders[];
  meta?: XMetadata;
}

export type DeleteFoldersData = any;

export interface GetFolderParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface GetFolderData {
  data?: Folders;
}

export interface UpdateFolderPayload {
  /** Name of the folder. Can't be null or empty. */
  name?: string;
  /**
   * Unique identifier of the parent folder. This allows for nested folders.
   * @example 3
   */
  parent?: number;
}

export interface UpdateFolderParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface UpdateFolderData {
  data?: Folders;
}

export interface DeleteFolderParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type DeleteFolderData = any;

export interface GetUsersParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface GetUsersData {
  data?: Users[];
  meta?: XMetadata;
}

export interface CreateUserParams {
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateUserData {
  data?: Users;
}

export interface UpdateUsersPayload {
  data?: Users;
  keys?: string[];
}

export interface UpdateUsersParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateUsersData {
  data?: Users[];
  meta?: XMetadata;
}

export type DeleteUsersData = any;

export interface GetUserParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface GetUserData {
  data?: Users;
}

export interface UpdateUserParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface UpdateUserData {
  data?: object;
}

export interface DeleteUserParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type DeleteUserData = any;

export interface InvitePayload {
  /** Email address or array of email addresses of the to-be-invited user(s). */
  email?: string;
}

export interface InviteData {
  data?: Users;
}

export interface AcceptInvitePayload {
  /**
   * Accept invite token.
   * @example "eyJh...KmUk"
   */
  token?: string;
  /**
   * Password of the user.
   * @format password
   * @example "d1r3ctu5"
   */
  password?: string;
}

export interface AcceptInviteData {
  data?: Users;
}

export interface GetMeParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface GetMeData {
  data?: Users;
}

export interface UpdateMeData {
  data?: Users;
}

export interface UpdateLastUsedPageMePayload {
  /** Path of the page you used last. */
  last_page?: string;
}

export type UpdateLastUsedPageMeData = any;

export type MeTfaEnableData = any;

export type MeTfaDisableData = any;

export interface GetActivitiesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface GetActivitiesData {
  data?: Activity[];
  meta?: XMetadata;
}

export interface GetActivityParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface GetActivityData {
  data?: Activity;
}

export interface GetPresetsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** What metadata to return in the response. */
  meta?: string;
}

export interface GetPresetsData {
  data?: Presets[];
  meta?: XMetadata;
}

export interface CreatePresetPayload {
  /**
   * What collection this collection preset is used for.
   * @example "articles"
   */
  collection: string;
  /**
   * Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.
   * @example "Highly rated articles"
   */
  title?: string;
  /**
   * The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.
   * @example null
   */
  role?: string;
  /** What the user searched for in search/filter in the header bar. */
  search?: string;
  filters?: {
    /** @example "aHKLAakdVghzD" */
    key?: string;
    /** @example "rating" */
    field?: string;
    /** @example "gte" */
    operator?: string;
    /** @example 4.5 */
    value?: number;
  }[];
  /** Name of the view type that is used. */
  layout?: string;
  /** Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters. */
  layout_query?: string;
  /** Options of the views. The properties in here are controlled by the layout. */
  layout_options?: string;
}

export interface CreatePresetParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreatePresetData {
  data?: Presets;
}

export interface UpdatePresetsPayload {
  keys?: string[];
  data?: {
    /**
     * What collection this collection preset is used for.
     * @example "articles"
     */
    collection: string;
    /**
     * Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.
     * @example "Highly rated articles"
     */
    title?: string;
    /**
     * The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.
     * @example null
     */
    role?: string;
    /** What the user searched for in search/filter in the header bar. */
    search?: string;
    filters?: {
      /** @example "aHKLAakdVghzD" */
      key?: string;
      /** @example "rating" */
      field?: string;
      /** @example "gte" */
      operator?: string;
      /** @example 4.5 */
      value?: number;
    }[];
    /** Name of the view type that is used. */
    layout?: string;
    /** Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters. */
    layout_query?: string;
    /** Options of the views. The properties in here are controlled by the layout. */
    layout_options?: string;
  };
}

export interface UpdatePresetsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdatePresetsData {
  data?: Presets[];
  meta?: XMetadata;
}

export type DeletePresetsData = any;

export interface GetPresetParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface GetPresetData {
  data?: Presets;
}

export interface UpdatePresetPayload {
  /**
   * What collection this collection preset is used for.
   * @example "articles"
   */
  collection: string;
  /**
   * Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.
   * @example "Highly rated articles"
   */
  title?: string;
  /** The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role. */
  role?: number;
  /** What the user searched for in search/filter in the header bar. */
  search_query?: string;
  filters?: {
    /** @example "rating" */
    field?: string;
    /** @example "gte" */
    operator?: string;
    /** @example 4.5 */
    value?: number;
  }[];
  /** Name of the view type that is used. Defaults to tabular. */
  view_type?: string;
  /** View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters. */
  view_query?: string;
  /** Options of the views. The properties in here are controlled by the layout. */
  view_options?: string;
  /** Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages. */
  translation?: object;
}

export interface UpdatePresetParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface UpdatePresetData {
  data?: Presets;
}

export interface DeletePresetParams {
  /** Index */
  id: number;
}

export type DeletePresetData = any;

export interface GetCollectionsParams {
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
}

export interface GetCollectionsData {
  data?: Collections[];
}

export interface CreateCollectionPayload {
  /**
   * Unique name of the collection.
   * @example "my_collection"
   */
  collection: string;
  /** The fields contained in this collection. See the fields reference for more information. Each individual field requires field, type, and interface to be provided. */
  fields: object[];
  /**
   * Name of a Google Material Design Icon that's assigned to this collection.
   * @example "people"
   */
  icon?: string | null;
  /**
   * A note describing the collection.
   * @example null
   */
  note?: string | null;
  /**
   * Text representation of how items from this collection are shown across the system.
   * @example null
   */
  display_template?: string | null;
  /**
   * Whether or not the collection is hidden from the navigation in the admin app.
   * @example false
   */
  hidden?: boolean;
  /**
   * Whether or not the collection is treated as a single object.
   * @example false
   */
  singleton?: boolean;
  /**
   * Key value pairs of how to show this collection's name in different languages in the admin app.
   * @example null
   */
  translation?: string | null;
  /**
   * Whether or not Content Versioning is enabled for this collection.
   * @example false
   */
  versioning?: boolean;
  /**
   * What field holds the archive value.
   * @example null
   */
  archive_field?: string | null;
  /**
   * What value to use for "archived" items.
   * @example null
   */
  archive_app_filter?: string | null;
  /**
   * What value to use to "unarchive" items.
   * @example null
   */
  archive_value?: string | null;
  /**
   * Whether or not to show the "archived" filter.
   * @example null
   */
  unarchive_value?: string | null;
  /**
   * The sort field in the collection.
   * @example null
   */
  sort_field?: string | null;
}

export interface CreateCollectionParams {
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateCollectionData {
  data?: Collections;
}

export interface GetCollectionParams {
  /** What metadata to return in the response. */
  meta?: string;
  /** Unique identifier of the collection. */
  id: string;
}

export interface GetCollectionData {
  data?: Collections;
}

export interface UpdateCollectionPayload {
  /** Metadata of the collection. */
  meta?: {
    /**
     * Name of a Google Material Design Icon that's assigned to this collection.
     * @example "people"
     */
    icon?: string | null;
    /**
     * Choose the color for the icon assigned to this collection.
     * @example "#6644ff"
     */
    color?: string | null;
    /**
     * A note describing the collection.
     * @example null
     */
    note?: string | null;
    /**
     * Text representation of how items from this collection are shown across the system.
     * @example null
     */
    display_template?: string | null;
    /**
     * Whether or not the collection is hidden from the navigation in the admin app.
     * @example false
     */
    hidden?: boolean;
    /**
     * Whether or not the collection is treated as a single object.
     * @example false
     */
    singleton?: boolean;
    /**
     * Key value pairs of how to show this collection's name in different languages in the admin app.
     * @example null
     */
    translation?: string | null;
    /**
     * Whether or not Content Versioning is enabled for this collection.
     * @example false
     */
    versioning?: boolean;
    /**
     * What field holds the archive value.
     * @example null
     */
    archive_field?: string | null;
    /**
     * What value to use for "archived" items.
     * @example null
     */
    archive_app_filter?: string | null;
    /**
     * What value to use to "unarchive" items.
     * @example null
     */
    archive_value?: string | null;
    /**
     * Whether or not to show the "archived" filter.
     * @example null
     */
    unarchive_value?: string | null;
    /**
     * The sort field in the collection.
     * @example null
     */
    sort_field?: string | null;
  };
}

export interface UpdateCollectionParams {
  /** What metadata to return in the response. */
  meta?: string;
  /** Unique identifier of the collection. */
  id: string;
}

export interface UpdateCollectionData {
  data?: Collections;
}

export interface DeleteCollectionParams {
  /** Unique identifier of the collection. */
  id: string;
}

export type DeleteCollectionData = any;

export interface GetFieldsParams {
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
}

export interface GetFieldsData {
  data?: Fields[];
}

export interface GetCollectionFieldsParams {
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Unique identifier of the collection the item resides in. */
  collection: string;
}

export interface GetCollectionFieldsData {
  data?: Fields[];
}

export interface CreateFieldPayload {
  /**
   * Unique name of the field. Field name is unique within the collection.
   * @example "id"
   */
  field: string;
  /**
   * Directus specific data type. Used to cast values in the API.
   * @example "integer"
   */
  type: string;
  /** The schema info. */
  schema?: {
    /**
     * The name of the field.
     * @example "title"
     */
    name?: string;
    /**
     * The collection of the field.
     * @example "posts"
     */
    table?: string;
    /**
     * The type of the field.
     * @example "string"
     */
    type?: string;
    /**
     * The default value of the field.
     * @example null
     */
    default_value?: string | null;
    /**
     * The max length of the field.
     * @example null
     */
    max_length?: number | null;
    /**
     * If the field is nullable.
     * @example false
     */
    is_nullable?: boolean;
    /**
     * If the field is primary key.
     * @example false
     */
    is_primary_key?: boolean;
    /**
     * If the field has auto increment.
     * @example false
     */
    has_auto_increment?: boolean;
    /**
     * Related column from the foreign key constraint.
     * @example null
     */
    foreign_key_column?: string | null;
    /**
     * Related table from the foreign key constraint.
     * @example null
     */
    foreign_key_table?: string | null;
    /**
     * Comment as saved in the database.
     * @example null
     */
    comment?: string | null;
    /**
     * Database schema (pg only).
     * @example "public"
     */
    schema?: string;
    /**
     * Related schema from the foreign key constraint (pg only).
     * @example null
     */
    foreign_key_schema?: string | null;
  };
  /** The meta info. */
  meta?: {
    /**
     * Unique identifier for the field in the `directus_fields` collection.
     * @example 3
     */
    id?: number;
    /**
     * Unique name of the collection this field is in.
     * @example "posts"
     */
    collection?: string;
    /**
     * Unique name of the field. Field name is unique within the collection.
     * @example "title"
     */
    field?: string;
    /**
     * Transformation flag for field
     * @example null
     */
    special?: string[] | null;
    /**
     * What interface is used in the admin app to edit the value for this field.
     * @example "primary-key"
     */
    "system-interface"?: string | null;
    /**
     * Options for the interface that's used. This format is based on the individual interface.
     * @example null
     */
    options?: object | null;
    /**
     * What display is used in the admin app to display the value for this field.
     * @example null
     */
    display?: string | null;
    /**
     * Options for the display that's used. This format is based on the individual display.
     * @example null
     */
    display_options?: object | null;
    /**
     * If the field can be altered by the end user. Directus system fields have this value set to `true`.
     * @example true
     */
    locked?: boolean;
    /**
     * Prevents the user from editing the value in the field.
     * @example false
     */
    readonly?: boolean;
    /**
     * If this field should be hidden.
     * @example true
     */
    hidden?: boolean;
    /**
     * Sort order of this field on the edit page of the admin app.
     * @example 1
     */
    sort?: number | null;
    /**
     * Width of the field on the edit form.
     * @example null
     */
    width?: "half" | "half-left" | "half-right" | "full" | "fill" | null;
    /**
     * What field group this field is part of.
     * @example null
     */
    group?: number | null;
    /**
     * Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.
     * @example null
     */
    translation?: object | null;
    /**
     * A user provided note for the field. Will be rendered alongside the interface on the edit page.
     * @example ""
     */
    note?: string | null;
  };
}

export interface CreateFieldParams {
  /** Unique identifier of the collection the item resides in. */
  collection: string;
}

export interface CreateFieldData {
  data?: Fields;
}

export interface GetCollectionFieldParams {
  /** Unique identifier of the collection the item resides in. */
  collection: string;
  /** Unique identifier of the field. */
  id: string;
}

export interface GetCollectionFieldData {
  data?: Fields;
}

export interface UpdateFieldPayload {
  /**
   * Unique name of the field. Field name is unique within the collection.
   * @example "id"
   */
  field?: string;
  /**
   * Directus specific data type. Used to cast values in the API.
   * @example "integer"
   */
  type?: string;
  /** The schema info. */
  schema?: {
    /**
     * The name of the field.
     * @example "title"
     */
    name?: string;
    /**
     * The collection of the field.
     * @example "posts"
     */
    table?: string;
    /**
     * The type of the field.
     * @example "string"
     */
    type?: string;
    /**
     * The default value of the field.
     * @example null
     */
    default_value?: string | null;
    /**
     * The max length of the field.
     * @example null
     */
    max_length?: number | null;
    /**
     * If the field is nullable.
     * @example false
     */
    is_nullable?: boolean;
    /**
     * If the field is primary key.
     * @example false
     */
    is_primary_key?: boolean;
    /**
     * If the field has auto increment.
     * @example false
     */
    has_auto_increment?: boolean;
    /**
     * Related column from the foreign key constraint.
     * @example null
     */
    foreign_key_column?: string | null;
    /**
     * Related table from the foreign key constraint.
     * @example null
     */
    foreign_key_table?: string | null;
    /**
     * Comment as saved in the database.
     * @example null
     */
    comment?: string | null;
    /**
     * Database schema (pg only).
     * @example "public"
     */
    schema?: string;
    /**
     * Related schema from the foreign key constraint (pg only).
     * @example null
     */
    foreign_key_schema?: string | null;
  };
  /** The meta info. */
  meta?: {
    /**
     * Unique identifier for the field in the `directus_fields` collection.
     * @example 3
     */
    id?: number;
    /**
     * Unique name of the collection this field is in.
     * @example "posts"
     */
    collection?: string;
    /**
     * Unique name of the field. Field name is unique within the collection.
     * @example "title"
     */
    field?: string;
    /**
     * Transformation flag for field
     * @example null
     */
    special?: string[] | null;
    /**
     * What interface is used in the admin app to edit the value for this field.
     * @example "primary-key"
     */
    "system-interface"?: string | null;
    /**
     * Options for the interface that's used. This format is based on the individual interface.
     * @example null
     */
    options?: object | null;
    /**
     * What display is used in the admin app to display the value for this field.
     * @example null
     */
    display?: string | null;
    /**
     * Options for the display that's used. This format is based on the individual display.
     * @example null
     */
    display_options?: object | null;
    /**
     * If the field can be altered by the end user. Directus system fields have this value set to `true`.
     * @example true
     */
    locked?: boolean;
    /**
     * Prevents the user from editing the value in the field.
     * @example false
     */
    readonly?: boolean;
    /**
     * If this field should be hidden.
     * @example true
     */
    hidden?: boolean;
    /**
     * Sort order of this field on the edit page of the admin app.
     * @example 1
     */
    sort?: number | null;
    /**
     * Width of the field on the edit form.
     * @example null
     */
    width?: "half" | "half-left" | "half-right" | "full" | "fill" | null;
    /**
     * What field group this field is part of.
     * @example null
     */
    group?: number | null;
    /**
     * Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.
     * @example null
     */
    translation?: object | null;
    /**
     * A user provided note for the field. Will be rendered alongside the interface on the edit page.
     * @example ""
     */
    note?: string | null;
  };
}

export interface UpdateFieldParams {
  /** Unique identifier of the collection the item resides in. */
  collection: string;
  /** Unique identifier of the field. */
  id: string;
}

export interface UpdateFieldData {
  data?: Fields;
}

export interface DeleteFieldParams {
  /** Unique identifier of the collection the item resides in. */
  collection: string;
  /** Unique identifier of the field. */
  id: string;
}

export type DeleteFieldData = any;

export interface GetFilesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** What metadata to return in the response. */
  meta?: string;
}

export interface GetFilesData {
  data?: Files[];
  meta?: XMetadata;
}

export interface CreateFilePayload {
  data?: string;
}

export interface CreateFileData {
  data?: Files;
}

export interface UpdateFilesPayload {
  data?: {
    data?: string;
  };
  keys?: string[];
}

export interface UpdateFilesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateFilesData {
  data?: Files[];
  meta?: XMetadata;
}

export type DeleteFilesData = any;

export interface GetFileParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface GetFileData {
  data?: Files;
}

export interface UpdateFilePayload {
  /**
   * Title for the file. Is extracted from the filename on upload, but can be edited by the user.
   * @example "User Avatar"
   */
  title?: string;
  /** Preferred filename when file is downloaded. */
  filename_download?: string;
  /** Description for the file. */
  description?: string | null;
  /**
   * Virtual folder where this file resides in.
   * @example null
   */
  folder?: string | Folders | null;
  /** Tags for the file. Is automatically populated based on Exif data for images. */
  tags?: string[] | null;
  /**
   * File contents.
   * @format binary
   */
  file: any;
}

export interface UpdateFileParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface UpdateFileData {
  data?: Files;
}

export interface DeleteFileParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type DeleteFileData = any;

export interface GetRolesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
}

export interface GetRolesData {
  data?: Roles[];
  meta?: XMetadata;
}

export interface CreateRolePayload {
  /** Description of the role. */
  description?: string;
  /** Whether or not this role enforces the use of 2FA. */
  enforce_tfa?: boolean;
  /** ID used with external services in SCIM. */
  external_id?: string;
  /** Array of IP addresses that are allowed to connect to the API as a user of this role. */
  ip_access?: string[];
  /** Custom override for the admin app module bar navigation. */
  module_listing?: string;
  /**
   * Name of the role.
   * @example "Interns"
   */
  name?: string;
}

export interface CreateRoleParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateRoleData {
  data?: Roles;
}

export interface UpdateRolesPayload {
  keys?: string[];
  data?: {
    /** Description of the role. */
    description?: string;
    /** Whether or not this role enforces the use of 2FA. */
    enforce_tfa?: boolean;
    /** ID used with external services in SCIM. */
    external_id?: string;
    /** Array of IP addresses that are allowed to connect to the API as a user of this role. */
    ip_access?: string[];
    /** Custom override for the admin app module bar navigation. */
    module_listing?: string;
    /**
     * Name of the role.
     * @example "Interns"
     */
    name?: string;
  };
}

export interface UpdateRolesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateRolesData {
  data?: Roles[];
  meta?: XMetadata;
}

export type DeleteRolesData = any;

export interface GetRoleParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface GetRoleData {
  data?: Roles;
}

export interface UpdateRolePayload {
  /** Description of the role. */
  description?: string;
  /** Whether or not this role enforces the use of 2FA. */
  enforce_tfa?: boolean;
  /** ID used with external services in SCIM. */
  external_id?: string;
  /** Array of IP addresses that are allowed to connect to the API as a user of this role. */
  ip_access?: string[];
  /** Custom override for the admin app module bar navigation. */
  module_listing?: string;
  /** Name of the role. */
  name?: string;
}

export interface UpdateRoleParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface UpdateRoleData {
  data?: Roles;
}

export interface DeleteRoleParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type DeleteRoleData = any;

export interface GetPermissionsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
}

export interface GetPermissionsData {
  data?: Permissions[];
  meta?: XMetadata;
}

export interface CreatePermissionPayload {
  /**
   * What collection this permission applies to.
   * @example "customers"
   */
  collection?: string;
  /** If the user can post comments. */
  comment?: "none" | "create" | "update" | "full";
  /** If the user can create items. */
  create?: "none" | "full";
  /** If the user can update items. */
  delete?: "none" | "mine" | "role" | "full";
  /** If the user is required to leave a comment explaining what was changed. */
  explain?: "none" | "create" | "update" | "always";
  /** If the user can read items. */
  read?: "none" | "mine" | "role" | "full";
  /**
   * Unique identifier of the role this permission applies to.
   * @example 3
   */
  role?: number;
  /**
   * Explicitly denies read access for specific fields.
   * @example ["featured_image"]
   */
  read_field_blacklist?: string[];
  /** What status this permission applies to. */
  status?: string;
  /** Explicitly denies specific statuses to be used. */
  status_blacklist?: string[];
  /** If the user can update items. */
  update?: "none" | "mine" | "role" | "full";
  /** Explicitly denies write access for specific fields. */
  write_field_blacklist?: string[];
}

export interface CreatePermissionParams {
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreatePermissionData {
  data?: Permissions;
}

export interface UpdatePermissionsPayload {
  keys?: string[];
  data?: {
    /**
     * What collection this permission applies to.
     * @example "customers"
     */
    collection?: string;
    /** If the user can post comments. */
    comment?: "none" | "create" | "update" | "full";
    /** If the user can create items. */
    create?: "none" | "full";
    /** If the user can update items. */
    delete?: "none" | "mine" | "role" | "full";
    /** If the user is required to leave a comment explaining what was changed. */
    explain?: "none" | "create" | "update" | "always";
    /** If the user can read items. */
    read?: "none" | "mine" | "role" | "full";
    /**
     * Unique identifier of the role this permission applies to.
     * @example 3
     */
    role?: number;
    /**
     * Explicitly denies read access for specific fields.
     * @example ["featured_image"]
     */
    read_field_blacklist?: string[];
    /** What status this permission applies to. */
    status?: string;
    /** Explicitly denies specific statuses to be used. */
    status_blacklist?: string[];
    /** If the user can update items. */
    update?: "none" | "mine" | "role" | "full";
    /** Explicitly denies write access for specific fields. */
    write_field_blacklist?: string[];
  };
}

export interface UpdatePermissionsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdatePermissionsData {
  data?: Permissions[];
  meta?: XMetadata;
}

export type DeletePermissionsData = any;

export interface GetMyPermissionsData {
  data?: Permissions[];
}

export interface GetPermissionParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface GetPermissionData {
  data?: Permissions;
}

export interface UpdatePermissionPayload {
  /** What collection this permission applies to. */
  collection?: object;
  /** If the user can post comments. `full`. */
  comment?: "none" | "create" | "update";
  /** If the user can create items. */
  create?: "none" | "full";
  /** If the user can update items. */
  delete?: "none" | "mine" | "role" | "full";
  /** If the user is required to leave a comment explaining what was changed. */
  explain?: "none" | "create" | "update" | "always";
  /** If the user can read items. */
  read?: "none" | "mine" | "role" | "full";
  /** Explicitly denies read access for specific fields. */
  read_field_blacklist?: object;
  /** Unique identifier of the role this permission applies to. */
  role?: object;
  /** What status this permission applies to. */
  status?: object;
  /** Explicitly denies specific statuses to be used. */
  status_blacklist?: object;
  /** If the user can update items. */
  update?: "none" | "mine" | "role" | "full";
  /** Explicitly denies write access for specific fields. */
  write_field_blacklist?: object;
}

export interface UpdatePermissionParams {
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface UpdatePermissionData {
  data?: Permissions;
}

export interface DeletePermissionParams {
  /** Index */
  id: number;
}

export type DeletePermissionData = any;

export interface GetRelationsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
}

export interface GetRelationsData {
  data?: Relations[];
}

export interface CreateRelationPayload {
  /**
   * Collection that has the field that holds the foreign key.
   * @example "articles"
   */
  collection_many?: string;
  /**
   * Collection on the _one_ side of the relationship.
   * @example "authors"
   */
  collection_one?: string;
  /**
   * Foreign key. Field that holds the primary key of the related collection.
   * @example "author"
   */
  field_many?: string;
  /**
   * Alias column that serves as the _one_ side of the relationship.
   * @example "books"
   */
  field_one?: string;
  /** Field on the junction table that holds the primary key of the related collection. */
  junction_field?: string;
}

export interface CreateRelationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateRelationData {
  data?: Relations;
}

export interface GetRelationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface GetRelationData {
  data?: Relations;
}

export interface UpdateRelationPayload {
  /** Collection that has the field that holds the foreign key. */
  collection_many?: string;
  /** Collection on the _one_ side of the relationship. */
  collection_one?: string;
  /** Foreign key. Field that holds the primary key of the related collection. */
  field_many?: string;
  /**
   * Alias column that serves as the _one_ side of the relationship.
   * @example "books"
   */
  field_one?: string;
  /** Field on the junction table that holds the primary key of the related collection. */
  junction_field?: string;
}

export interface UpdateRelationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface UpdateRelationData {
  data?: Relations;
}

export interface DeleteRelationParams {
  /** Index */
  id: number;
}

export type DeleteRelationData = any;

export interface GetRevisionsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
}

export interface GetRevisionsData {
  data?: Revisions[];
  meta?: XMetadata;
}

export interface GetRevisionParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index */
  id: number;
}

export interface GetRevisionData {
  data?: Revisions;
}

export interface GetFlowsData {
  data?: Flows[];
  meta?: XMetadata;
}

export type CreateFlowPayload = Flows;

export interface CreateFlowParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateFlowData {
  data?: Flows;
}

export interface UpdateFlowsPayload {
  data?: Flows;
  keys?: string[];
}

export interface UpdateFlowsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateFlowsData {
  data?: Flows[];
  meta?: XMetadata;
}

export type DeleteFlowsData = any;

export interface GetFlowParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface GetFlowData {
  data?: Flows;
}

export type UpdateFlowPayload = Flows;

export interface UpdateFlowParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface UpdateFlowData {
  data?: Flows;
}

export interface DeleteFlowParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type DeleteFlowData = any;

export interface GetOperationsData {
  data?: Operations[];
  meta?: XMetadata;
}

export type CreateOperationPayload = Operations;

export interface CreateOperationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateOperationData {
  data?: Operations;
}

export interface UpdateOperationsPayload {
  data?: Operations;
  keys?: string[];
}

export interface UpdateOperationsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateOperationsData {
  data?: Operations[];
  meta?: XMetadata;
}

export type DeleteOperationsData = any;

export interface GetOperationParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface GetOperationData {
  data?: Operations;
}

export type UpdateOperationPayload = Operations;

export interface UpdateOperationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface UpdateOperationData {
  data?: Operations;
}

export interface DeleteOperationParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type DeleteOperationData = any;

export interface ListExtensionsData {
  data?: Extensions[];
}

export interface UpdateExtensionsPayload {
  /** Directus metadata for the extension. Where the configuration for the extension in the current project is stored. */
  meta?: {
    /**
     * Whether or not the extension is enabled.
     * @example true
     */
    enabled?: boolean;
  };
}

export interface UpdateExtensionsParams {
  name: string;
}

export interface UpdateExtensionsData {
  data?: Extensions;
}

export interface UpdateExtensionBundlePayload {
  /** Directus metadata for the extension. Where the configuration for the extension in the current project is stored. */
  meta?: {
    /**
     * Whether or not the extension is enabled.
     * @example true
     */
    enabled?: boolean;
  };
}

export interface UpdateExtensionBundleParams {
  bundle: string;
  name: string;
}

export interface UpdateExtensionBundleData {
  data?: Extensions;
}

export interface GetContentVersionsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface GetContentVersionsData {
  data?: Versions[];
  meta?: XMetadata;
}

export type CreateContentVersionPayload = Versions;

export interface CreateContentVersionParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateContentVersionData {
  data?: Versions;
}

export interface UpdateContentVersionsPayload {
  data?: Versions;
  keys?: string[];
}

export interface UpdateContentVersionsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateContentVersionsData {
  data?: Versions[];
  meta?: XMetadata;
}

export type DeleteContentVersionsData = any;

export interface GetContentVersionParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface GetContentVersionData {
  data?: Versions;
}

export type UpdateContentVersionPayload = Versions;

export interface UpdateContentVersionParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface UpdateContentVersionData {
  data?: Versions;
}

export interface DeleteContentVersionParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type DeleteContentVersionData = any;

export type SaveContentVersionPayload = object;

export interface SaveContentVersionParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type SaveContentVersionData = object;

export interface CompareContentVersionParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export interface CompareContentVersionData {
  data?: object;
}

export interface PromoteContentVersionPayload {
  /** Hash of the main version of the item to be promoted. */
  mainHash?: string;
  /** Optional array of field names of which the values are to be promoted. */
  fields?: string;
}

export interface PromoteContentVersionParams {
  /**
   * Unique identifier for the object.
   * @example "8cbb43fe-4cdf-4991-8352-c461779cec02"
   */
  id: string;
}

export type PromoteContentVersionData = object;

export interface GetCommentsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
  /** What metadata to return in the response. */
  meta?: string;
}

export interface GetCommentsData {
  data?: Comments[];
  meta?: XMetadata;
}

export interface CreateCommentPayload {
  /**
   * Which collection this collection comment is for.
   * @example "projects"
   */
  collection: string;
  /** @example "81dfa7e0-56d2-471f-b96a-1cf8a62bdf28" */
  item: string;
  /** @example "A new comment" */
  comment: string;
}

export interface CreateCommentParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateCommentData {
  data?: Comments;
}

export interface UpdateCommentsPayload {
  keys?: string[];
  data?: {
    /**
     * Which collection this collection comment is for.
     * @example "projects"
     */
    collection: string;
    /** @example "81dfa7e0-56d2-471f-b96a-1cf8a62bdf28" */
    item?: string;
    /** @example "A new comment" */
    comment?: string;
  };
}

export interface UpdateCommentsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateCommentsData {
  data?: Comments[];
  meta?: XMetadata;
}

export type DeleteCommentsData = any;

export interface GetCommentParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  id: string;
}

export interface GetCommentData {
  data?: Comments;
}

export interface UpdateCommentPayload {
  /**
   * Which collection this comment is for.
   * @example "projects"
   */
  collection: string;
  /** @example "81dfa7e0-56d2-471f-b96a-1cf8a62bdf28" */
  item?: string;
  /** @example "An updated comment" */
  comment?: string;
}

export interface UpdateCommentParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  id: string;
}

export interface UpdateCommentData {
  data?: Comments;
}

export interface DeleteCommentParams {
  id: string;
}

export type DeleteCommentData = any;

export interface GetSettingsParams {
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** Cursor for use in pagination. Often used in combination with limit. */
  page?: number;
}

export interface GetSettingsData {
  data?: Settings;
}

export type UpdateSettingPayload = object;

export interface UpdateSettingData {
  data?: Settings;
}

export type CreateItemsCriticalMapsFilesPayload =
  | ItemsCriticalMapsFiles[]
  | ItemsCriticalMapsFiles;

export interface CreateItemsCriticalMapsFilesParams {
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateItemsCriticalMapsFilesData {
  data?: ItemsCriticalMapsFiles[];
}

export interface ReadItemsCriticalMapsFilesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface ReadItemsCriticalMapsFilesData {
  data?: ItemsCriticalMapsFiles[];
  meta?: XMetadata;
}

export type UpdateItemsCriticalMapsFilesPayload =
  | ItemsCriticalMapsFiles[]
  | ItemsCriticalMapsFiles;

export interface UpdateItemsCriticalMapsFilesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateItemsCriticalMapsFilesData {
  data?: ItemsCriticalMapsFiles[];
}

export type DeleteItemsCriticalMapsFilesData = any;

export interface ReadSingleItemsCriticalMapsFilesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Retrieve an item's state from a specific Content Version. The value corresponds to the "key" of the Content Version. */
  version?: string;
  /** Index of the item. */
  id: number | string;
}

export interface ReadSingleItemsCriticalMapsFilesData {
  data?: ItemsCriticalMapsFiles;
}

export interface UpdateSingleItemsCriticalMapsFilesParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index of the item. */
  id: number | string;
}

export interface UpdateSingleItemsCriticalMapsFilesData {
  data?: ItemsCriticalMapsFiles;
}

export interface DeleteSingleItemsCriticalMapsFilesParams {
  /** Index of the item. */
  id: number | string;
}

export type DeleteSingleItemsCriticalMapsFilesData = any;

export type CreateItemsRawLocationPayload =
  | ItemsRawLocation[]
  | ItemsRawLocation;

export interface CreateItemsRawLocationParams {
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateItemsRawLocationData {
  data?: ItemsRawLocation[];
}

export interface ReadItemsRawLocationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface ReadItemsRawLocationData {
  data?: ItemsRawLocation[];
  meta?: XMetadata;
}

export type UpdateItemsRawLocationPayload =
  | ItemsRawLocation[]
  | ItemsRawLocation;

export interface UpdateItemsRawLocationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateItemsRawLocationData {
  data?: ItemsRawLocation[];
}

export type DeleteItemsRawLocationData = any;

export interface ReadSingleItemsRawLocationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Retrieve an item's state from a specific Content Version. The value corresponds to the "key" of the Content Version. */
  version?: string;
  /** Index of the item. */
  id: number | string;
}

export interface ReadSingleItemsRawLocationData {
  data?: ItemsRawLocation;
}

export interface UpdateSingleItemsRawLocationParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index of the item. */
  id: number | string;
}

export interface UpdateSingleItemsRawLocationData {
  data?: ItemsRawLocation;
}

export interface DeleteSingleItemsRawLocationParams {
  /** Index of the item. */
  id: number | string;
}

export type DeleteSingleItemsRawLocationData = any;

export type CreateItemsCriticalMapsPayload =
  | ItemsCriticalMaps[]
  | ItemsCriticalMaps;

export interface CreateItemsCriticalMapsParams {
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateItemsCriticalMapsData {
  data?: ItemsCriticalMaps[];
}

export interface ReadItemsCriticalMapsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface ReadItemsCriticalMapsData {
  data?: ItemsCriticalMaps[];
  meta?: XMetadata;
}

export type UpdateItemsCriticalMapsPayload =
  | ItemsCriticalMaps[]
  | ItemsCriticalMaps;

export interface UpdateItemsCriticalMapsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateItemsCriticalMapsData {
  data?: ItemsCriticalMaps[];
}

export type DeleteItemsCriticalMapsData = any;

export interface ReadSingleItemsCriticalMapsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Retrieve an item's state from a specific Content Version. The value corresponds to the "key" of the Content Version. */
  version?: string;
  /** Index of the item. */
  id: number | string;
}

export interface ReadSingleItemsCriticalMapsData {
  data?: ItemsCriticalMaps;
}

export interface UpdateSingleItemsCriticalMapsParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index of the item. */
  id: number | string;
}

export interface UpdateSingleItemsCriticalMapsData {
  data?: ItemsCriticalMaps;
}

export interface DeleteSingleItemsCriticalMapsParams {
  /** Index of the item. */
  id: number | string;
}

export type DeleteSingleItemsCriticalMapsData = any;

export type CreateItemsRawTrackPayload = ItemsRawTrack[] | ItemsRawTrack;

export interface CreateItemsRawTrackParams {
  /** What metadata to return in the response. */
  meta?: string;
}

export interface CreateItemsRawTrackData {
  data?: ItemsRawTrack[];
}

export interface ReadItemsRawTrackParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface ReadItemsRawTrackData {
  data?: ItemsRawTrack[];
  meta?: XMetadata;
}

export type UpdateItemsRawTrackPayload = ItemsRawTrack[] | ItemsRawTrack;

export interface UpdateItemsRawTrackParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** A limit on the number of objects that are returned. */
  limit?: number;
  /** What metadata to return in the response. */
  meta?: string;
  /** How many items to skip when fetching data. */
  offset?: number;
  /** How to sort the returned items. `sort` is a CSV of fields used to sort the fetched items. Sorting defaults to ascending (ASC) order but a minus sign (` - `) can be used to reverse this to descending (DESC) order. Fields are prioritized by their order in the CSV. You can also use a ` ? ` to sort randomly. */
  sort?: string[];
  /** Select items in collection by given conditions. */
  filter?: object;
  /** Filter by items that contain the given search query in one of their fields. */
  search?: string;
}

export interface UpdateItemsRawTrackData {
  data?: ItemsRawTrack[];
}

export type DeleteItemsRawTrackData = any;

export interface ReadSingleItemsRawTrackParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Retrieve an item's state from a specific Content Version. The value corresponds to the "key" of the Content Version. */
  version?: string;
  /** Index of the item. */
  id: number | string;
}

export interface ReadSingleItemsRawTrackData {
  data?: ItemsRawTrack;
}

export interface UpdateSingleItemsRawTrackParams {
  /** Control what fields are being returned in the object. */
  fields?: string[];
  /** What metadata to return in the response. */
  meta?: string;
  /** Index of the item. */
  id: number | string;
}

export interface UpdateSingleItemsRawTrackData {
  data?: ItemsRawTrack;
}

export interface DeleteSingleItemsRawTrackParams {
  /** Index of the item. */
  id: number | string;
}

export type DeleteSingleItemsRawTrackData = any;
