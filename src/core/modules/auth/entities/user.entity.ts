export class User {
    id: number;
    name: string;
    lastname: string;
    email: string;
    status: number;
    expires_in: string; // Дата истечения токена
    role: {
      description: string;
      code: string;
    };
    info_id: number;
    need_change_password: boolean;
    info: {
      name: string;
      address: string;
      unp: number;
      gln: string;
      country: string;
      email: string;
      is_rules_agree: boolean;
    };
  }