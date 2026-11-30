import '@testing-library/jest-dom/vitest';

import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Limpiar los componentes después de cada prueba
afterEach(() => {
  cleanup();
});
