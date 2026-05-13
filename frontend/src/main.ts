import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// ВИПРАВЛЕНО: імпортуємо AppComponent замість App
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
