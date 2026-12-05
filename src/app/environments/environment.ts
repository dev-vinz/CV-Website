import moment from 'moment';

declare const DISCORD_WEBHOOK_URL: string;

export const environment = {
  birthdayDate: moment('1999-04-25'),
  christmasStartDate: moment().set({ date: 23, month: 11 }),
  christmasEndDate: moment().set({ date: 26, month: 11 }),
  newYearDate: moment().dayOfYear(1),

  discordWebhookUrl: DISCORD_WEBHOOK_URL,
};
