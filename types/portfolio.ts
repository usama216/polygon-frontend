export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  image: string;
  isPublished?: boolean;
}

export interface PortfolioResponse {
  items: PortfolioItem[];
}

export interface PortfolioInput {
  title: string;
  category_id: string;
  image_url: string;
  is_published?: boolean;
}

export interface PortfolioUpdateInput {
  title?: string;
  category_id?: string;
  image_url?: string;
  is_published?: boolean;
}
