export const HEADER = {
  Menus: [
    {name: 'Home', url: '/'},
    {name: 'About', url: '/about'},
    // {name: 'Products', url: '/collections'},
    {
      name: 'Collections',
      categories: [
        '/categories/furniture',
        '/categories/fitness',
        '/categories/pets',
      ],
      url: '/collections',
    },
    {name: 'Blogs', url: '/blogs'},
    {name: 'Contact us', url: '/contact'},
  ],
};
