import { GroupOrderDto } from '../dto/group-order.dto';

export interface GroupOrderRequest {
  group: string;
  orders: Record<
    string,
    {
      count: number;
      label_type: number;
      comment?: string;
      template_id?: number;
    }
  >;
}

export interface GroupOrderResponse {
  orders: Record<
    string,
    {
      id: number;
      created_at: string;
    }
  >;
}

export interface DownloadCodesResponse {
  labels: string[]; // Массив кодов в Base64
}

export interface OrderCreationResult {
  orderId: number;
  gln?: string; // Добавьте это поле
  status: 'completed' | 'failed';
  codes?: string[]; // При autoDownload = true
  filename?: string; // При autoDownload = false
  error?: string; // При status = 'failed'
}

export interface OrderTrackingOptions {
  checkInterval?: number; // Интервал проверки статуса (мс)
  maxAttempts?: number; // Максимальное количество попыток проверки
}

// export type OrderCreationResult = {
//   gln: string;               // GLN магазина
//   orderId: string | null;    // ID заказа (или null если ошибка)
//   error?: string;            // Описание ошибки (если есть)
// };

export type OrderStatus = 'completed' | 'failed' | 'pending';

export type OrderStatusResult = {
  gln: string; // GLN магазина
  status: OrderStatus; // Статус заказа
  orderId?: string; // ID заказа
  codes?: string[]; // Массив кодов маркировки
  filename?: string; // Имя файла с кодами
  error?: string; // Описание ошибки (если есть)
};

export type OrderStatusCheckOptions = {
  orderCheckIntervalMs?: number; // Интервал проверки (мс)
  orderMaxAttempts?: number; // Макс. число попыток
  orderAutoDownload?: boolean; // Авто-скачивание кодов
};

export type OrderWithName = GroupOrderDto & {
  orderName: string; // Название заказа (для сохранения файлов)
  date_manufacture: string;
  date_expiration: string;
};

export type MarkingOrderItem = { nomerTn: string; gtinId: string };
