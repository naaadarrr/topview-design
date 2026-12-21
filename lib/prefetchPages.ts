export const loadWorkingWithAi = () => import('../pages/WorkingWithAi');
export const loadComponentsPage = () => import('../pages/Components/ComponentsPage');

export function prefetchWorkingWithAi(): void {
  void loadWorkingWithAi();
}

export function prefetchComponentsPage(): void {
  void loadComponentsPage();
}

export function prefetchHeroDestinations(): void {
  prefetchWorkingWithAi();
  prefetchComponentsPage();
}
