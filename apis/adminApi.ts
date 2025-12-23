import {
  Employee,
  employeeRole,
  InventoryItemForm,
  InventoryListResponse,
  InventoryStatusType,
  pageContent,
} from "@/types/common";
import { OrderResponse } from "@/types/order";
import { Restaurant, RestaurantResponse } from "@/types/restaurant";
import { User } from "@/types/user";
import Axios from "@/utils/Axios";
import { storage } from "@/utils/mmkv";

export const getAppSettings = async () => {
  return await Axios.get("/setting");
};
export const getPageContent = async ({
  id,
}: {
  id: "privacy-policy" | "about-us" | "cookie-policy";
}): Promise<{ data: pageContent }> => {
  return await Axios.get("/page-content/view", {
    params: {
      id,
    },
  });
};
export const getAppLanguage = async ({
  acceptLanguage = "en-US",
}: {
  acceptLanguage?: string;
}) => {
  return await Axios.post(
    "/setting/language",
    {},
    {
      headers: {
        "Accept-Language": acceptLanguage,
      },
    }
  );
};

export const getExtraPageContent = async () => {
  return await Axios.get("/extra-page-content");
};

export const login = async (payload: {
  email: string;
  password: string;
  device_type?: string;
  device_token?: string;
  login_type?: string;
}): Promise<{ data: User }> => {
  return await Axios.post("/user/login", payload);
};
export const logout = async (payload: {
  device_token?: string;
}): Promise<{ data: User }> => {
  return await Axios.post("/user/logout", payload);
};
export const getRestaurants = async ({
  pageParam = 1,
  device_token = "abc",
  perPage = 10,
}: {
  pageParam: number;
  device_token?: string;
  perPage?: number;
}): Promise<RestaurantResponse> => {
  const res = await Axios.post(
    "/restaurants/index",
    {
      device_token,
    },
    {
      params: {
        "per-page": perPage,
        page: pageParam,
      },
      headers: {
        "X-Pagination-Current-Page": pageParam,
        "X-Pagination-Per-Page": perPage,
      },
    }
  );
  return res.data;
};
export const getRestaurantsList = async (): Promise<Restaurant[]> => {
  const res = await Axios.get("/restaurants-configuration/restaurant-list");
  return res.data;
};
export const getRestaurant = async (): Promise<Restaurant> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.get("/restaurants/view", {
    params: {
      id: restaurantID,
    },
  });
  return res.data;
};
export const getRestaurantsConfig = async ({
  pageParam = 1,
  device_token = "abc",
  perPage = 1000,
}: {
  pageParam: number;
  device_token?: string;
  perPage?: number;
}): Promise<RestaurantResponse> => {
  const res = await Axios.post(
    "/restaurants-configuration/index",
    {
      device_token,
    },
    {
      params: {
        "per-page": perPage,
        page: pageParam,
      },
      headers: {
        "X-Pagination-Current-Page": pageParam,
        "X-Pagination-Per-Page": perPage,
      },
    }
  );
  return res.data;
};
export const setRestaurantsConfig = async ({
  device_token = "abc",
  restaurants,
}: {
  device_token?: string;
  restaurants: string[];
}): Promise<RestaurantResponse> => {
  const res = await Axios.post("/restaurants-configuration/settings", {
    device_token,
    restaurants,
  });
  return res.data;
};
export const getOrders = async ({
  pageParam = 1,
  perPage = 10,
  day = "",
  order_uuid,
}: {
  pageParam?: number;
  device_token?: string;
  perPage?: number;
  day?: string;
  order_uuid?: string;
}): Promise<OrderResponse> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.get("/orders", {
    params: {
      "per-page": perPage,
      page: pageParam,
      restaurant_id: restaurantID,
      day,
      uuid: order_uuid,
    },
    headers: {
      "X-Pagination-Current-Page": pageParam,
      "X-Pagination-Per-Page": perPage,
    },
  });
  return res.data;
};
export const getProfile = async ({
  device_token = "abc",
}: {
  device_token?: string;
}): Promise<User> => {
  const res = await Axios.post("/user/view", { device_token });
  return res.data;
};
export const updateProfile = async ({
  first_name,
  last_name,
  phone_code,
  mobile_number,
  is_newsletter,
  language_id,
}: {
  first_name?: string;
  last_name?: string;
  phone_code?: string;
  mobile_number?: string;
  is_newsletter?: boolean;
  language_id?: string;
}): Promise<User> => {
  const res = await Axios.post("/user/update", {
    first_name,
    last_name,
    phone_code,
    mobile_number,
    is_newsletter,
    language_id,
  });

  return res.data;
};

export const rejectOrder = async ({
  reject_reason_id,
  id,
}: {
  reject_reason_id: number;
  id: string;
}) => {
  return await Axios.post(
    "/orders/reject",
    {
      reject_reason_id,
    },
    {
      params: {
        id,
      },
    }
  );
};
export const restaurantSettings = async ({
  restaurant_id = "",
  type = "",
}: {
  restaurant_id?: string;
  type?: string;
}): Promise<Restaurant> => {
  const res = await Axios.post("/restaurants/settings", {
    restaurant_id,
    type,
  });
  return res.data;
};
export const acceptOrder = async ({
  restaurant_id = "",
  selected_time = "",
}: {
  restaurant_id: string;
  selected_time: string;
}): Promise<Restaurant> => {
  const res = await Axios.post(
    "/orders/accept",
    {
      selected_time,
    },
    {
      params: {
        id: restaurant_id,
      },
    }
  );
  return res.data;
};
export const getRoles = async (): Promise<employeeRole[]> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.get("/restaurant-employee/role-list", {
    params: {
      restaurant_id: restaurantID,
    },
  });
  return res.data;
};

export const createEmployee = async (
  employeeData: Partial<Employee>
): Promise<any> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.post("/restaurant-employee/create", {
    ...employeeData,
    restaurant_ids: employeeData.restaurant_ids || [restaurantID],
  });
  return res.data;
};

export const updateEmployee = async (
  id: number,
  employeeData: Partial<Employee>
): Promise<any> => {
  const res = await Axios.put(
    `/restaurant-employee/update?id=${id}`,
    employeeData
  );
  return res.data;
};

export const deleteEmployee = async (id: number): Promise<any> => {
  const res = await Axios.delete(`/restaurant-employee/delete?id=${id}`);
  return res.data;
};

export const changeEmployeePassword = async (
  id: number,
  passwordData: { new_password: string; confirm_password: string }
): Promise<any> => {
  const res = await Axios.post(
    `/restaurant-employee/change-password?id=${id}`,
    passwordData
  );
  return res.data;
};
export const getInventoryStatusList = async (): Promise<
  InventoryStatusType[]
> => {
  const res = await Axios.get(`/restaurant-inventory-item/status-list`);
  return res.data;
};
export const getInventoryList = async ({
  pageParam = 1,
  perPage = 10,
}): Promise<InventoryListResponse> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.get(`/restaurant-inventory-item`, {
    params: {
      restaurant_id: restaurantID,
      "per-page": perPage,
      page: pageParam,
    },
  });
  return res.data;
};
export const createInventory = async (
  inventoryData: Partial<InventoryItemForm>
): Promise<InventoryListResponse> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.post(
    `/restaurant-inventory-item/create`,
    inventoryData,
    {
      params: {
        restaurant_id: restaurantID,
      },
    }
  );
  return res.data;
};
export const updateInventory = async ({
  inventoryData,
  id,
}: {
  inventoryData: Partial<InventoryItemForm>;
  id: string;
}): Promise<InventoryListResponse> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.put(
    `/restaurant-inventory-item/update`,
    inventoryData,
    {
      params: {
        restaurant_id: restaurantID,
        id,
      },
    }
  );
  return res.data;
};
export const deleteInventory = async ({
  id,
}: {
  id: number;
}): Promise<InventoryListResponse> => {
  const restaurantID = storage.getString("restaurant_id") || "";
  const res = await Axios.delete(`/restaurant-inventory-item/delete`, {
    params: {
      restaurant_id: restaurantID,
      id,
    },
  });
  return res.data;
};
