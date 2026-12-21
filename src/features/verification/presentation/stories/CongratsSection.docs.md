# CongratsSection

Body of the `congrats` phase. The user has cleared every verification step and is prompted to start the 7-day free trial.

## Anatomy

```text
┌──────────────────────────────────────┐
│                                      │
│   Congrats, You're in!                │
│   You can proudly display your Buzz  │
│   badge on any partnered dating app. │
│                                      │
│              ✨  Congrats  ✨          │
│              (illustration)          │
│                                      │
│   ┌──────────────────────────────┐   │
│   │ What's included              │   │
│   │  ✓ Buzz Badge on your profile│   │
│   │  ✓ Access to TheBuzz Community│  │
│   └──────────────────────────────┘   │
│                                      │
│   ┌──────────────────────────────┐   │
│   │ Start 7-day free trial    →  │   │
│   └──────────────────────────────┘   │
│                                      │
└──────────────────────────────────────┘
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `isStartingTrial` | `boolean` | Loading state for the trial purchase. When `true`, the button shows the bounce loader. |
| `onStartTrial` | `() => void` | Kicks off `useTrialPurchase.startTrial.mutateAsync()`. |

## When this renders

The parent flow's `phase === 'congrats'`. The user has finished screening, identity verification, and any post-verification submission, and the backend has flipped them into the celebration state. From here they start the trial, which leads to an active membership.

## No in-app promo codes

There is intentionally no "Enter promo code" CTA. Apple rejected build 1.0 (46) under Guideline 3.1.1 because server-side promo codes unlocked paid functionality outside In-App Purchase. Discounts or free access must go through App Store Connect offer codes / Play Console promo codes instead.

## Related

- [`VerificationFlowBody`](../components/VerificationFlowBody.tsx) — parent that renders this section when `phase === 'congrats'`.
- [`useTrialPurchase`](../../hooks/useTrialPurchase.ts) — mutation invoked by `onStartTrial`.
