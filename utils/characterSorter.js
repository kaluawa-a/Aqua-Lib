export const characterSort = (characterArray) => {
  return characterArray.sort((a, b) => {
    const resilienceA = a.stats[0].base_stat;
    const resilienceB = b.stats[0].base_stat;
    return resilienceB - resilienceA;
  });
};
