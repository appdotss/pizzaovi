export const ORDER_FILTER_TIMES = ({
  today,
  yesterday,
  seven_days,
  thirty_days,
}: {
  today: string;
  yesterday: string;
  seven_days: string;
  thirty_days: string;
}) => [
  {
    id: 1,
    name: today,
    day: "0",
  },
  {
    id: 2,
    name: yesterday,
    day: "1",
  },
  {
    id: 3,
    name: seven_days,
    day: "7",
  },
  {
    id: 4,
    name: thirty_days,
    day: "30",
  },
];
