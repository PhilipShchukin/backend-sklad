import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { AxiosRequestConfig } from 'axios';
import { lastValueFrom } from 'rxjs';
import { MarkingApiConfig } from './config/marking-api.config';
import { markingApiConfig } from './config/marking.config';
import { LoginDto } from './dto/login.dto';
import { User } from './entities/user.entity';
import { IApiResponse } from './interfaces/api-response.interface';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private currentToken: string | null = null;
  private refreshToken: string | null = null;
  private tokenExpiration: Date | null = null;
  private autoLoginCredentials: {
    username: string;
    password: string;
    is_rules_agree?: boolean;
  } | null = null;
  private isAutoLoginInProgress = false;
  private autoLoginPromise: Promise<void> | null = null;

  constructor(private httpService: HttpService) {
    // Автоматически устанавливаем учетные данные из конфига при создании сервиса
    this.setAutoLoginCredentials({
      username: markingApiConfig.username,
      password: markingApiConfig.password,
      is_rules_agree: true,
    });
  }

  // Метод для установки учетных данных для автоматического логина
  private setAutoLoginCredentials(credentials: {
    username: string;
    password: string;
    is_rules_agree?: boolean;
  }): void {
    this.autoLoginCredentials = credentials;
    this.logger.log(
      `Auto-login credentials set for user: ${credentials.username}`,
    );
  }

  async login(dto: LoginDto): Promise<IApiResponse<User>> {
    this.logger.log(`Attempting login for user: ${dto.username}`);

    const formData = new URLSearchParams();
    formData.append('username', dto.username);
    formData.append('password', dto.password);

    if (dto.is_rules_agree !== undefined) {
      formData.append('is_rules_agree', dto.is_rules_agree.toString());
      this.logger.debug(`Rules agreement: ${dto.is_rules_agree}`);
    }

    const config: AxiosRequestConfig = {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    };

    try {
      this.logger.debug(
        `Sending login request to ${MarkingApiConfig.BASE_URL}/auth`,
      );

      const response = await lastValueFrom(
        this.httpService.post<IApiResponse<User>>(
          `${MarkingApiConfig.BASE_URL}/auth`,
          formData.toString(),
          config,
        ),
      );

      this.currentToken = response.data.token;
      this.refreshToken = response.data.token_refresh;
      this.tokenExpiration = new Date(response.data.user.expires_in);

      this.logger.log(`User ${dto.username} successfully authenticated`);
      this.logger.debug(`Token expires at: ${this.tokenExpiration}`);

      return response.data;
    } catch (error) {
      let errorMessage = 'Failed to login';
      let errorDetails = error.response?.data || error.message;

      if (error.response) {
        errorMessage = `Authentication failed with status ${error.response.status}`;

        if (error.response.status === 401) {
          errorMessage = 'Invalid credentials provided';
        } else if (error.response.status >= 500) {
          errorMessage = 'Authentication service unavailable';
        }

        this.logger.error(
          `${errorMessage}: ${JSON.stringify(error.response.data)}`,
          error.stack,
        );
      } else {
        this.logger.error(
          `Network error during authentication: ${error.message}`,
          error.stack,
        );
      }

      throw new Error(
        `${errorMessage}. ${errorDetails.message || errorDetails}`,
      );
    }
  }

  private async autoLogin(): Promise<void> {
    if (!this.autoLoginCredentials) {
      throw new Error('No auto-login credentials available');
    }

    // Если уже в процессе автоматического логина, ждем его завершения
    if (this.isAutoLoginInProgress && this.autoLoginPromise) {
      this.logger.debug('Waiting for ongoing auto-login');
      await this.autoLoginPromise;
      return;
    }

    this.isAutoLoginInProgress = true;
    this.autoLoginPromise = this.performAutoLogin();

    try {
      await this.autoLoginPromise;
    } finally {
      this.isAutoLoginInProgress = false;
      this.autoLoginPromise = null;
    }
  }

  private async performAutoLogin(): Promise<void> {
    this.logger.log('Attempting auto-login');

    try {
      await this.login(this.autoLoginCredentials!);
      this.logger.log('Auto-login successful');
    } catch (error) {
      this.logger.error('Auto-login failed', error.message);
      throw error;
    }
  }

  async logout(): Promise<{ status: string }> {
    if (!this.currentToken) {
      this.logger.warn('Logout attempted without active session');
      return { status: 'Already logged out' };
    }

    try {
      this.logger.debug('Sending logout request');

      const response = await lastValueFrom(
        this.httpService.post(
          `${MarkingApiConfig.BASE_URL}/logout`,
          null,
          this.getAuthConfig(),
        ),
      );

      this.clearAuthData();
      this.logger.log('User successfully logged out');

      return response.data;
    } catch (error) {
      let errorMessage = 'Failed to logout';
      let errorDetails = error.response?.data || error.message;

      if (error.response) {
        errorMessage = `Logout failed with status ${error.response.status}`;
        this.logger.error(
          `${errorMessage}: ${JSON.stringify(error.response.data)}`,
          error.stack,
        );
      } else {
        this.logger.error(
          `Network error during logout: ${error.message}`,
          error.stack,
        );
      }

      // Все равно очищаем данные аутентификации, даже если logout не удался
      this.clearAuthData();
      this.logger.warn('Auth data cleared despite logout failure');

      throw new Error(
        `${errorMessage}. ${errorDetails.message || errorDetails}`,
      );
    }
  }

  private clearAuthData(): void {
    this.currentToken = null;
    this.refreshToken = null;
    this.tokenExpiration = null;
  }

  getAuthConfig(): AxiosRequestConfig {
    if (!this.currentToken) {
      this.logger.warn(
        'No token available, attempting auto-login synchronously',
      );

      throw new Error(
        'No authentication token available. Please login first or use getAuthConfigAsync() for automatic login.',
      );
    }

    // Проверяем срок действия токена
    if (this.tokenExpiration && new Date() > this.tokenExpiration) {
      this.logger.warn('Token has expired');
      this.clearAuthData();
      throw new Error('Token has expired. Please login again.');
    }

    this.logger.debug('Providing auth config with valid token');
    return {
      headers: {
        Token: this.currentToken,
      },
    };
  }

  // Новая асинхронная версия с автоматическим логином
  async getAuthConfigAsync(): Promise<AxiosRequestConfig> {
    if (!this.currentToken) {
      this.logger.warn('No token available, attempting auto-login');
      try {
        await this.autoLogin();
      } catch (error) {
        this.logger.error(
          'Auto-login failed in getAuthConfigAsync',
          error.message,
        );
        throw new Error(
          'No authentication token available and auto-login failed. Please login first.',
        );
      }
    }

    // Проверяем срок действия токена
    if (this.tokenExpiration && new Date() > this.tokenExpiration) {
      this.logger.warn('Token has expired, attempting refresh or auto-login');
      try {
        await this.refreshAuthToken();
      } catch (refreshError) {
        this.logger.warn('Token refresh failed, attempting auto-login');
        try {
          await this.autoLogin();
        } catch (loginError) {
          this.logger.error('Both token refresh and auto-login failed');
          throw new Error(
            'Token has expired and refresh failed. Please login again.',
          );
        }
      }
    }

    this.logger.debug('Providing auth config with valid token');
    return {
      headers: {
        Token: this.currentToken!,
      },
    };
  }

  async refreshAuthToken(): Promise<void> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      this.logger.debug('Attempting to refresh auth token');

      const response = await lastValueFrom(
        this.httpService.post<{ token: string }>(
          `${MarkingApiConfig.BASE_URL}/auth/refresh`,
          { refresh_token: this.refreshToken },
        ),
      );

      this.currentToken = response.data.token;
      this.logger.log('Auth token successfully refreshed');
    } catch (error) {
      this.logger.error('Failed to refresh token', {
        error: error.response?.data || error.message,
      });
      throw new Error('Token refresh failed. Please login again.');
    }
  }

  getToken(): string | null {
    return this.currentToken;
  }

  // Метод для инициализации - можно вызвать при старте приложения
  async initialize(): Promise<void> {
    if (!this.currentToken && this.autoLoginCredentials) {
      this.logger.log('Initializing auth service with auto-login');
      try {
        await this.autoLogin();
      } catch (error) {
        this.logger.warn(
          'Auto-login during initialization failed, will retry on first request',
        );
      }
    }
  }
}
