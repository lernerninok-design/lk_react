import React from 'react';
import { Button } from './DesignSystem';

export default function CatalogButton() {
  return <Button as="a" href="/features/main/library.html#library-recommendations-title" className="topbar__catalog" variant="outline" size="xs" data-icon="false">
    <span>Каталог программ</span>
  </Button>;
}
