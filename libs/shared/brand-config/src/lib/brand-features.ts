import { InjectionToken, Provider, inject } from '@angular/core';
import {
  BrandFeatures,
  DEFAULT_BRAND_FEATURES,
  mergeBrandFeatures,
} from './brand-features.model';

export {
  BrandFeatures,
  DEFAULT_BRAND_FEATURES,
  mergeBrandFeatures,
} from './brand-features.model';

export const BRAND_FEATURES = new InjectionToken<BrandFeatures>('BRAND_FEATURES', {
  providedIn: 'root',
  factory: () => DEFAULT_BRAND_FEATURES,
});

export function provideBrandFeatures(features: Partial<BrandFeatures>): Provider {
  return {
    provide: BRAND_FEATURES,
    useValue: mergeBrandFeatures(features),
  };
}

export function injectBrandFeatures(): BrandFeatures {
  return inject(BRAND_FEATURES);
}
