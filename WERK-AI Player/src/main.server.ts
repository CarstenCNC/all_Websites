import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, RenderMode, withRoutes } from '@angular/ssr';
import { App, appConfig } from './app/app';
import { languages, slugs } from './app/navigation';

const paths = languages.flatMap(language =>
  Object.values(slugs[language]).map(slug => [language, slug].filter(Boolean).join('/'))
);
const config = mergeApplicationConfig(appConfig, {
  providers: [provideServerRendering(withRoutes([
    ...paths.map(path => ({ path, renderMode: RenderMode.Prerender as const })),
    { path: '**', renderMode: RenderMode.Client }
  ]))]
});

export default (context: BootstrapContext) => bootstrapApplication(App, config, context);
