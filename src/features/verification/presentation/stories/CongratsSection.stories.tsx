/**
 * Stories for the celebration body of the verification flow — shown once
 * the user has cleared every prior step (screening, identity, submission)
 * and the backend has flipped them into the `congrats` phase. From here
 * the user starts the 7-day free trial.
 *
 * See `./CongratsSection.docs.md` for context.
 */
import type { Meta, StoryObj } from '@storybook/react-native';

import { CongratsSection } from '../sections/CongratsSection';

const componentNotes = `
# CongratsSection

Body of the \`congrats\` phase. The user has finished all verification
steps and is prompted to start the 7-day free trial.

## When to use

Render this section when the parent flow's \`phase === 'congrats'\`. The
"Start 7-day free trial" CTA triggers \`useTrialPurchase\`.

## States

- \`isStartingTrial === false\` (default) — the CTA is enabled.
- \`isStartingTrial === true\` — trial purchase is in flight; the
  button shows the bounce loader.

## Callbacks

- \`onStartTrial\` — kicks off \`useTrialPurchase.startTrial.mutateAsync()\`.
`.trim();

const meta = {
  title: 'Verification / CongratsSection',
  component: CongratsSection,
  args: {
    isStartingTrial: false,
    // Storybook's action addon replaces these at render time via
    // `argTypes.action` below — the stubs satisfy TS.
    onStartTrial: () => {},
  },
  argTypes: {
    isStartingTrial: { control: { type: 'boolean' } },
    onStartTrial: { action: 'onStartTrial' },
  },
  parameters: {
    notes: componentNotes,
  },
} satisfies Meta<typeof CongratsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    notes: `
## Default

Idle congrats state. The CTA is enabled — the user can start the
7-day free trial.

**When this is what you see:** the parent flow's \`phase === 'congrats'\`
and no trial mutation is in flight.
    `.trim(),
  },
};

export const StartingTrial: Story = {
  args: { isStartingTrial: true },
  parameters: {
    notes: `
## StartingTrial

The user tapped "Start 7-day free trial" and we're awaiting the trial
purchase mutation. The button shows the bounce loader.
    `.trim(),
  },
};
