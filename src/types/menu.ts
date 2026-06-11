export type MenuItem = {
  id: number;

  name: string;

  description: string;

  price: number;

  image_url: string;

  category: string;

  category_id: number;
};

export type CreateMenuItem = {
  name: string;

  description: string;

  price: number;

  image_url: string;

  category_id: number;
};

export type UpdateMenuItem = Partial<CreateMenuItem>;
