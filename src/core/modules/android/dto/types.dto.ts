interface ShipmentTask {
  group: string;
  shipping_doc: string;
  nomer_tn: string;
  country: string;
  count: string;
  price: string;
  currency: string;
  comment: string;
  operation_date: string;

  agents: string[];

  labels: TaskLabel[];
}

interface TaskLabel {
  gtin: string;
  quantity: number; // сколько нужно собрать
  name: string;
  status: 'IN_STOCK' | 'RESERVE';

  codes: TaskCodeEntry[];
}

type TaskCodeEntry = {
  type: 'PALLET' | 'BOX';
  label: string;
  quantity: number;
};
