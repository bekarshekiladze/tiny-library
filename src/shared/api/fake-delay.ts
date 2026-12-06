export const fakeDelay = (min = 500, max = 3000) => {
  return new Promise((resolve) => {
    setTimeout(resolve, Math.random() * (max - min) + min);
  });
};
