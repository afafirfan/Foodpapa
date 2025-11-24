export const getHomeRoute = (userMode: string) => {
  if (userMode === 'disabled') return '/home-disabled';
  if (userMode === 'illiterate') return '/home-illiterate';
  return '/home';
};
