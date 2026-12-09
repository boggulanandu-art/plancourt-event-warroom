import type { EventBrief, EventType } from './types.ts';

export const EVENT_TYPES: EventType[] = [
  'College Fest',
  'Workshop',
  'Birthday Party',
  'Conference',
  'Wedding',
  'Custom Event',
];

export interface FormValidationErrors {
  eventName?: string;
  eventType?: string;
  eventDate?: string;
  budgetInr?: string;
  guests?: string;
  description?: string;
}

export interface RawEventFormInput {
  eventName: string;
  eventType: EventType;
  eventDate: string;
  budgetInr: string;
  guests: string;
  description: string;
}

export function validateEventForm(input: RawEventFormInput): {
  valid: boolean;
  errors: FormValidationErrors;
  parsed?: EventBrief;
} {
  const errors: FormValidationErrors = {};
  const trimmedName = input.eventName.trim();

  if (!trimmedName) {
    errors.eventName = 'Please enter an event name.';
  } else if (trimmedName.length < 3) {
    errors.eventName = 'Event name must be at least 3 characters.';
  } else if (trimmedName.length > 90) {
    errors.eventName = 'Event name must be 90 characters or fewer.';
  }

  if (!EVENT_TYPES.includes(input.eventType)) {
    errors.eventType = 'Select a valid event type.';
  }

  if (!input.eventDate) {
    errors.eventDate = 'Choose an event date.';
  } else {
    const parsedDate = new Date(`${input.eventDate}T00:00:00`);
    if (Number.isNaN(parsedDate.getTime())) {
      errors.eventDate = 'Enter a valid calendar date.';
    }
  }

  const budgetNum = Number(input.budgetInr);
  if (!input.budgetInr.trim() || Number.isNaN(budgetNum)) {
    errors.budgetInr = 'Enter a total budget in INR.';
  } else if (!Number.isFinite(budgetNum) || budgetNum < 1000) {
    errors.budgetInr = 'Minimum budget for a trial is ₹1,000.';
  } else if (budgetNum > 100000000) {
    errors.budgetInr = 'Budget cannot exceed ₹10,00,00,000.';
  }

  const guestsNum = Number(input.guests);
  if (!input.guests.trim() || Number.isNaN(guestsNum) || !Number.isInteger(guestsNum)) {
    errors.guests = 'Enter a whole number of expected guests.';
  } else if (guestsNum < 1) {
    errors.guests = 'At least 1 guest is required.';
  } else if (guestsNum > 50000) {
    errors.guests = 'Guest count cannot exceed 50,000.';
  }

  if (input.description.trim().length > 600) {
    errors.description = 'Description must be 600 characters or fewer.';
  }

  const valid = Object.keys(errors).length === 0;
  if (!valid) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    parsed: {
      eventName: trimmedName,
      eventType: input.eventType,
      eventDate: input.eventDate,
      budgetInr: Math.round(budgetNum),
      guests: guestsNum,
      description: input.description.trim() || undefined,
    },
  };
}
