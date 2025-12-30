import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface AppConfig {
    apiBase: string;
    endpoints: { [key: string]: string };
}

@Injectable({ providedIn: 'root' })
export class AppConfigService {
    private config: AppConfig | null = null;

    constructor(private http: HttpClient) { }

    load(): Promise<void> {
        return firstValueFrom(this.http.get<AppConfig>('/assets/config.json'))
            .then(cfg => { this.config = cfg; })
            .catch(err => {
                console.error('Failed to load config.json', err);
                this.config = null;
            });
    }

    getConfig(): AppConfig | null {
        return this.config;
    }

    getApiUrl(pathKeyOrPath: string): string {
        if (!this.config) return pathKeyOrPath;
        const ep = this.config.endpoints[pathKeyOrPath];
        if (ep) return `${this.config.apiBase}${ep}`;
        if (pathKeyOrPath.startsWith('http')) return pathKeyOrPath;
        return `${this.config.apiBase}${pathKeyOrPath}`;
    }
}
