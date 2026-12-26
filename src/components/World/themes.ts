// Chủ đề hình ảnh của từng con phố, cùng thứ tự với STREETS.
export type HouseKit = 'town' | 'fairy' | 'food' | 'mushroom';

export interface StreetTheme {
  houses: { kit: HouseKit; models: string[] }[];
  /** Các cặp màu [mái, tường] xen kẽ dọc phố. */
  colors: [string, string][];
  road: string;
  edge: string;
  leaves: string[];
  trees: string[];
}

export const LANDMARKS: Record<string, { kit: HouseKit; model: string; width: number; height: number; colors: [string, string] }> = {
  'school-monophthong': { kit: 'fairy', model: 'townhall', width: 8, height: 9.5, colors: ['#ff8f7a', '#fff0e2'] },
  'school-diphthong': { kit: 'fairy', model: 'church', width: 7, height: 10, colors: ['#5fc3e8', '#eef4ff'] },
  'school-consonant': { kit: 'fairy', model: 'castle', width: 8.5, height: 14, colors: ['#ff86b4', '#ffe9f3'] },
  pairs: { kit: 'fairy', model: 'watermill', width: 7.4, height: 8.5, colors: ['#a98bf0', '#f3ecff'] },
  shop: { kit: 'fairy', model: 'market', width: 6.4, height: 5, colors: ['#ff7fb0', '#fff0f5'] },
};

export const THEMES: StreetTheme[] = [
  {
    houses: [{ kit: 'fairy', models: ['home-a'] }],
    colors: [['#ff9d8a', '#fff0e2']],
    road: '#ffe3cf', edge: '#ffffff',
    leaves: ['#9ddb7f', '#c6e88a'], trees: ['tree-1-b', 'tree-7-b', 'tree-1-c'],
  },
  {
    houses: [{ kit: 'town', models: ['a', 'c', 'd', 'g', 'j', 'k', 'l', 'r', 's', 'u'] }],
    colors: [['#ff8db5', '#fff3f6'], ['#ffa08c', '#fff2dc'], ['#c79bea', '#fdeaf4'], ['#6ec9b9', '#fff6e6'], ['#ff7d9d', '#e8f4ff']],
    road: '#ffd9e3', edge: '#fff7fa',
    leaves: ['#ffb3cf', '#ffd0e0', '#ff9cc0'], trees: ['tree-1-a', 'tree-1-b', 'tree-7-b'],
  },
  {
    houses: [{ kit: 'fairy', models: ['home-b', 'windmill', 'home-a', 'tavern', 'workshop', 'watermill', 'blacksmith'] }],
    colors: [['#5bb6f2', '#eaf4ff'], ['#6fd3c4', '#f3fbff'], ['#8d9bf5', '#f1efff']],
    road: '#d9ecfb', edge: '#ffffff',
    leaves: ['#8fdcb0', '#a8e6d8', '#74cf9d'], trees: ['tree-5-b', 'tree-1-a', 'tree-7-b'],
  },
  {
    houses: [{
      kit: 'food',
      models: ['cupcake', 'carton-small', 'strawberry', 'cake-birthday', 'pumpkin', 'frappe', 'pudding', 'burger', 'honey', 'pineapple', 'muffin', 'cake', 'sundae', 'watermelon', 'loaf'],
    }],
    colors: [['#ffb547', '#ffffff']],
    road: '#ffe2ae', edge: '#ff9fbd',
    leaves: ['#ffc6dd', '#fff0a8', '#b6ecd6'], trees: ['tree-1-a', 'tree-1-b'],
  },
  {
    houses: [{ kit: 'mushroom', models: ['mushroom'] }, { kit: 'fairy', models: ['tower-b'] }, { kit: 'mushroom', models: ['mushroom'] }],
    colors: [['#b18cf5', '#f7f0ff'], ['#ff8fc4', '#fff4fb'], ['#6fc7ee', '#f0fbff'], ['#ff9f8f', '#fff6ee']],
    road: '#e3d8fb', edge: '#fff6c9',
    leaves: ['#c9adf9', '#a6b8ff', '#f0b5ee'], trees: ['tree-3-b', 'tree-1-b', 'tree-3-b'],
  },
];
