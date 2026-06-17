export type MenuItem = {
  id: number;

  name: string;

  description: string;

  price: number;

  image_url: string;

  category: string;

  category_id: number;
};

export type CreateMenuItemDto  = {
  name: string;

  description: string;

  price: number;

  image_url: string;

  category_id: number;
};

export type UpdateMenuItem = Partial<CreateMenuItemDto >;
