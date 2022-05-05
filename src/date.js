import data from 'date-and-time';

export const currentDate = () =>  {
  return data.format(new Date(), 'HH:mm:ss');
  // const zeroAddTime = (time) => time < 10 ? `0${time}` : time;
  // return `${zeroAddTime(date.getHours())}:${zeroAddTime(date.getMinutes())}:${zeroAddTime(date.getSeconds())}`
};
