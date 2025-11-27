# CollapsiblePanel Component Usage Guide

## Overview
The `CollapsiblePanel` component provides an elegant way to create expandable/collapsible sections in your analytics dashboard. Perfect for managing screen space and organizing indicator data.

## Features
- ✅ Smooth expand/collapse animations with Framer Motion
- ✅ Lucide React chevron icons (ChevronUp/ChevronDown)
- ✅ Accessible with ARIA labels
- ✅ TypeScript support with proper types
- ✅ Matches Solana purple/green design system
- ✅ Customizable with `defaultOpen` and `className` props

## Installation
Already installed! The component is located at:
```
src/components/CollapsiblePanel.tsx
```

Dependencies:
- `framer-motion` (already installed)
- `lucide-react` (just installed)

## Basic Usage

### Simple Example
```tsx
import CollapsiblePanel from '@/src/components/CollapsiblePanel';

export default function MyComponent() {
  return (
    <CollapsiblePanel title="Funding Rates Dashboard">
      <p>Your content goes here...</p>
      <div>Charts, tables, KPIs, etc.</div>
    </CollapsiblePanel>
  );
}
```

### With FundingRates Indicator
```tsx
import CollapsiblePanel from '@/src/components/CollapsiblePanel';
import FundingRatesCard from '@/src/components/indicators/FundingRates/FundingRatesCard';

export default function AnalyticsPage() {
  return (
    <div>
      <CollapsiblePanel title="Solana Perpetual DEX Funding Rates" defaultOpen={true}>
        <FundingRatesCard initialData={fundingRatesData} />
      </CollapsiblePanel>
    </div>
  );
}
```

### Starting Collapsed
```tsx
<CollapsiblePanel title="Advanced Options" defaultOpen={false}>
  {/* This panel starts collapsed */}
</CollapsiblePanel>
```

### Custom Styling
```tsx
<CollapsiblePanel
  title="Custom Styled Panel"
  className="my-custom-class"
  defaultOpen={true}
>
  {/* content */}
</CollapsiblePanel>
```

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | Yes | - | Panel header text |
| `children` | `ReactNode` | Yes | - | Panel content |
| `defaultOpen` | `boolean` | No | `true` | Initial open/closed state |
| `className` | `string` | No | `''` | Additional CSS classes |

## Styling

The component uses CSS variables from your Solana design system:
- `var(--terminal-green)` - For title and icons
- `var(--border)` - For divider line
- `card` class - For panel container

### Custom CSS
```css
/* Add to your globals.css */
.my-custom-panel {
  border: 2px solid #9945FF;
  box-shadow: 0 4px 20px rgba(153, 69, 255, 0.3);
}
```

## Animation Details

- **Expand/Collapse**: 0.3s ease-in-out animation
- **Icon Rotation**: Chevron rotates 180° when toggling
- **Height**: Animates from 0 to auto
- **Opacity**: Fades in/out for smooth transition

## Accessibility

- `role="button"` - Indicates clickable header
- `aria-expanded` - Announces open/closed state
- `aria-label` - Describes panel purpose
- Keyboard accessible via click events

## Complete Example: All Indicators as Collapsible Panels

```tsx
'use client';

import CollapsiblePanel from '@/src/components/CollapsiblePanel';
import FundingRatesCard from '@/src/components/indicators/FundingRates/FundingRatesCard';
import WhaleTrackerCard from '@/src/components/indicators/WhaleTracker/WhaleTrackerCard';
import PolymarketCard from '@/src/components/indicators/Polymarket/PolymarketCard';
import IndexPerformanceCard from '@/src/components/indicators/IndexPerformance/IndexPerformanceCard';

export default function CollapsibleIndicators({ data }) {
  return (
    <div style={{ display: 'grid', gap: '24px' }}>

      <CollapsiblePanel title="📊 Funding Rates" defaultOpen={true}>
        <FundingRatesCard initialData={data.fundingRates} />
      </CollapsiblePanel>

      <CollapsiblePanel title="🐋 Whale Activity" defaultOpen={true}>
        <WhaleTrackerCard initialData={data.whaleActivity} />
      </CollapsiblePanel>

      <CollapsiblePanel title="🎲 Prediction Markets" defaultOpen={false}>
        <PolymarketCard initialData={data.polymarket} />
      </CollapsiblePanel>

      <CollapsiblePanel title="📈 Index Performance" defaultOpen={false}>
        <IndexPerformanceCard initialData={data.indexPerformance} />
      </CollapsiblePanel>

    </div>
  );
}
```

## Tips for Best UX

1. **Keep Important Data Visible**: Set `defaultOpen={true}` for critical indicators
2. **Group Related Content**: Use panels to organize similar metrics
3. **Mobile-Friendly**: Panels help manage limited screen space on mobile
4. **Progressive Disclosure**: Start with overview collapsed, details open on demand
5. **Clear Titles**: Use descriptive panel titles so users know what's inside

## Next Steps

To apply this to your existing indicators:
1. Import `CollapsiblePanel` into `AnalyticsClient.tsx`
2. Wrap each `<FundingRatesCard />` with `<CollapsiblePanel>`
3. Choose which panels start open/closed
4. Deploy and test the UX

## Customization Ideas

- Add panel badge (e.g., "NEW", "LIVE", "PRO")
- Include expand/collapse all button
- Add panel icons next to titles
- Save user's open/closed preferences to localStorage
- Animate panel background on hover
- Add panel drag-and-drop reordering (Phase 2)

---

**Component Location**: `/src/components/CollapsiblePanel.tsx`
**Deployed**: Commit `46b071d`
**Status**: ✅ Ready to use
