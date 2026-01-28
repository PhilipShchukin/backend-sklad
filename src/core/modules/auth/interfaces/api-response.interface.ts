export interface IApiResponse<T> {
  detail: IOrderDetail;
  results: any[];
  orders_list: any;
  token?: string;
  token_refresh?: string;
  user?: T;
  error?: number;
  message?: string;
  order?: Order;
  details?: string[];
}

export interface IOrderDetailResponse {
  detail: IOrderDetail;
}

export interface IOrderDetail {
  id: number;
  created_at: string;
  updated_at: string;
  completed_at: string;
  count: number;
  comment: string | null;
  gtin?: {
    name: string;
    articul: string;
    gtin: string;
  };
  group?: {
    code: string;
    name: string;
  };
  type: {
    id: number;
    name: string;
  };
  files: {
    labels: {
      filename: string;
      downloads: number;
    };
    labels_error?: {
      filename: string;
      downloads: number;
    };
  };
  user: {
    name: string;
    lastname: string;
    email: string;
  };
  user_info: {
    name: string;
    address: string;
    unp: string;
    gln: string;
    country: string;
    is_rules_agree: boolean;
  };
  status: {
    code: number;
    message: string;
  };
}

// For the getOrderInfoV3 method parameter
export interface IOrderInfoParams {
  id: number;
}

export class Order {
  id: number;
  created_at: string;
  updated_at?: string;
  count: number;
  comment?: string;
  parent_order?: number | null;
  gtin?: string | null;
  completed_at?: string | null;
  status: {
    code: number;
    message: string;
  };
  type: {
    id: number;
    name: string;
    method?: string;
    digits_count?: number | null;
    is_bso?: boolean;
    letters_count?: number | null;
    is_autotake?: boolean;
  };
  file?: {
    filename: string;
    downloads: number;
  };
  files?: {
    labels: {
      filename: string;
      downloads: number;
    };
    labels_error?: {
      filename: string;
      downloads: number;
    };
  };
  user?: {
    name: string | null;
    lastname: string | null;
    email?: string;
    info?: {
      name: string;
      address: string;
      unp: number | string;
      gln: string;
      country: string;
      is_rules_agree: boolean;
    };
  };
  labels?: string[];
  item?: {
    name: string;
    articul: string;
    gtin: string;
  };
  group?: {
    code: string;
    name: string;
  };
}
