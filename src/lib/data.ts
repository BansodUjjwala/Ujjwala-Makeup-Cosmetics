import type { Product, Category, Review, Order } from './types';
import placeholderData from './placeholder-images.json';

const { placeholderImages } = placeholderData;

const getImage = (id: string) => placeholderImages.find(img => img.id === id)!;

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Velvet Kiss Lipstick',
    brand: 'Aura Beauty',
    description: 'A rich, creamy lipstick that provides a bold, long-lasting color.',
    longDescription: 'Indulge your lips with Velvet Kiss Lipstick. The innovative formula combines a matte finish with a creamy texture that glides on smoothly and stays comfortable all day. Enriched with vitamin E and jojoba oil, it nourishes your lips while delivering intense, smudge-proof color.',
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.5,
    reviewCount: 120,
    category: 'Lipsticks',
    images: [getImage('product-lipstick-1'), getImage('product-lipstick-2')],
    stock: 50,
    tags: ['lipstick', 'matte', 'red'],
  },
  {
    id: 'prod_002',
    name: 'Glow Up Foundation',
    brand: 'Ethereal Cosmetics',
    description: 'A lightweight foundation that provides a natural, luminous finish.',
    longDescription: 'Achieve a flawless complexion with Glow Up Foundation. This breathable, buildable formula evens out skin tone and blurs imperfections, leaving you with a radiant, healthy-looking glow. Available in 40 shades to perfectly match your skin.',
    price: 39.99,
    rating: 4.8,
    reviewCount: 250,
    category: 'Makeup',
    images: [getImage('product-foundation-1')],
    stock: 30,
    tags: ['foundation', 'luminous', 'makeup'],
  },
  {
    id: 'prod_003',
    name: 'Sunset Eyeshadow Palette',
    brand: 'Chroma Co.',
    description: 'A 12-shade eyeshadow palette inspired by the warm colors of a sunset.',
    longDescription: 'Create endless eye looks with the Sunset Eyeshadow Palette. Featuring a mix of matte, satin, and shimmer finishes, these highly-pigmented shades are easy to blend and build. From soft daytime looks to dramatic evening eyes, this palette has you covered.',
    price: 45.00,
    rating: 4.7,
    reviewCount: 180,
    category: 'Makeup',
    images: [getImage('product-eyeshadow-1')],
    stock: 40,
    tags: ['eyeshadow', 'palette', 'warm'],
  },
  {
    id: 'prod_004',
    name: 'Hydra-Boost Face Serum',
    brand: 'Purely You',
    description: 'A hydrating serum packed with hyaluronic acid to plump and moisturize skin.',
    longDescription: 'Quench your skin\'s thirst with Hydra-Boost Face Serum. This powerful concentrate combines multiple forms of hyaluronic acid to deliver multi-depth hydration, reducing the appearance of fine lines and leaving skin feeling supple and refreshed.',
    price: 55.00,
    rating: 4.9,
    reviewCount: 300,
    category: 'Skincare',
    images: [getImage('product-serum-1')],
    stock: 60,
    tags: ['serum', 'skincare', 'hydrating'],
  },
  {
    id: 'prod_005',
    name: 'Silk & Shine Shampoo',
    brand: 'Luxe Locks',
    description: 'A nourishing shampoo that cleanses hair while adding brilliant shine.',
    longDescription: 'Transform your hair with Silk & Shine Shampoo. Infused with silk proteins and argan oil, this gentle formula cleanses away impurities without stripping natural oils. It leaves hair feeling incredibly soft, manageable, and radiantly shiny.',
    price: 28.00,
    rating: 4.6,
    reviewCount: 95,
    category: 'Haircare',
    images: [getImage('product-shampoo-1')],
    stock: 70,
    tags: ['shampoo', 'haircare', 'shine'],
  },
  {
    id: 'prod_006',
    name: 'Noir Élégant Perfume',
    brand: 'Maison de Senteur',
    description: 'A sophisticated and mysterious fragrance with notes of jasmine and sandalwood.',
    longDescription: 'Noir Élégant is a captivating scent for the modern woman. Top notes of bergamot and pink pepper give way to a heart of jasmine and tuberose, grounded by a warm base of sandalwood and vanilla. An unforgettable fragrance for special occasions.',
    price: 120.00,
    rating: 4.9,
    reviewCount: 150,
    category: 'Perfumes',
    images: [getImage('product-perfume-1')],
    stock: 25,
    tags: ['perfume', 'fragrance', 'luxury'],
  },
  {
    id: 'prod_007',
    name: 'Rose Petal Blush',
    brand: 'Aura Beauty',
    description: 'A finely-milled powder blush for a natural, rosy cheek.',
    longDescription: 'Get a healthy, natural-looking flush with Rose Petal Blush. This silky-smooth powder glides on effortlessly and blends seamlessly into the skin. The buildable color allows you to go from a sheer wash to a more intense pop of color.',
    price: 30.00,
    rating: 4.7,
    reviewCount: 88,
    category: 'Makeup',
    images: [getImage('product-blush-1')],
    stock: 80,
    tags: ['blush', 'makeup', 'pink'],
  },
  {
    id: 'prod_008',
    name: 'Dream Cream Moisturizer',
    brand: 'Purely You',
    description: 'A rich, nourishing moisturizer for dry and sensitive skin.',
    longDescription: 'Soothe and protect your skin with Dream Cream. Formulated with ceramides, shea butter, and colloidal oatmeal, this deeply hydrating cream restores the skin\'s moisture barrier and calms irritation. Leaves skin feeling soft, smooth, and comfortable.',
    price: 48.00,
    rating: 4.8,
    reviewCount: 210,
    category: 'Skincare',
    images: [getImage('product-moisturizer-1')],
    stock: 45,
    tags: ['moisturizer', 'skincare', 'dry skin'],
  },
  {
    id: 'prod_009',
    name: 'Repair & Restore Conditioner',
    brand: 'Luxe Locks',
    description: 'A deep conditioner that repairs damage and strengthens hair.',
    longDescription: 'Bring your hair back to life with Repair & Restore Conditioner. This intensive treatment is enriched with keratin and biotin to fortify hair strands, reduce breakage, and mend split ends. Hair is left feeling stronger, smoother, and healthier.',
    price: 32.00,
    rating: 4.6,
    reviewCount: 110,
    category: 'Haircare',
    images: [getImage('product-conditioner-1')],
    stock: 65,
    tags: ['conditioner', 'haircare', 'repair'],
  },
  {
    id: 'prod_010',
    name: 'Sky High Mascara',
    brand: 'Chroma Co.',
    description: 'A lengthening and volumizing mascara for dramatic lashes.',
    longDescription: 'Take your lashes to new heights with Sky High Mascara. The unique brush grabs every lash from root to tip, while the fiber-infused formula adds incredible length and volume without clumping. Smudge-proof and long-lasting for all-day impact.',
    price: 26.00,
    rating: 4.7,
    reviewCount: 350,
    category: 'Makeup',
    images: [getImage('product-mascara-1')],
    stock: 100,
    tags: ['mascara', 'makeup', 'volume'],
  },
  {
    id: 'prod_011',
    name: 'Gentle Jelly Cleanser',
    brand: 'Purely You',
    description: 'A mild, pH-balanced cleanser that removes makeup and impurities.',
    longDescription: 'Start your skincare routine with the Gentle Jelly Cleanser. This soft, jelly-like formula transforms into a silky lather that effectively dissolves makeup, dirt, and oil without stripping the skin. Rinses clean, leaving your face feeling soft and balanced.',
    price: 22.00,
    rating: 4.8,
    reviewCount: 180,
    category: 'Skincare',
    images: [getImage('product-cleanser-1')],
    stock: 90,
    tags: ['cleanser', 'skincare', 'gentle'],
  },
  {
    id: 'prod_012',
    name: 'Ocean Breeze Fragrance',
    brand: 'Maison de Senteur',
    description: 'A light, fresh fragrance reminiscent of a day at the beach.',
    longDescription: 'Escape to the seaside with Ocean Breeze. This airy fragrance features notes of sea salt, crisp bergamot, and white musk. A perfect everyday scent that is clean, refreshing, and universally appealing.',
    price: 75.00,
    rating: 4.7,
    reviewCount: 92,
    category: 'Perfumes',
    images: [getImage('product-fragrance-1')],
    stock: 35,
    tags: ['perfume', 'fragrance', 'fresh'],
  },
];

export const featuredCategories: Category[] = [
  { id: 'cat_1', name: 'Lipsticks', image: getImage('category-lipstick') },
  { id: 'cat_2', name: 'Skincare', image: getImage('category-skincare') },
  { id: 'cat_3', name: 'Haircare', image: getImage('category-haircare') },
  { id: 'cat_4', name: 'Perfumes', image: getImage('category-perfumes') },
];

export const trendingProducts = products.slice(0, 8);

export const customerReviews: Omit<Review, 'productId'>[] = [
  {
    id: 'rev_1',
    author: 'Priya Sharma',
    avatar: getImage('avatar-1'),
    rating: 5,
    title: 'Absolutely love it!',
    comment: 'The Velvet Kiss Lipstick is my new favorite. The color is stunning and it lasts all day without drying out my lips.',
    date: '2023-10-15',
  },
  {
    id: 'rev_2',
    author: 'Ananya Reddy',
    avatar: getImage('avatar-2'),
    rating: 5,
    title: 'Holy Grail Foundation',
    comment: 'I\'ve finally found my perfect foundation! Glow Up gives me such a natural, radiant finish. It feels like I\'m wearing nothing.',
    date: '2023-10-12',
  },
  {
    id: 'rev_3',
    author: 'Sana Khan',
    avatar: getImage('avatar-3'),
    rating: 4,
    title: 'Beautiful Palette',
    comment: 'The Sunset Eyeshadow Palette has gorgeous colors that blend like a dream. I just wish there was one more matte transition shade.',
    date: '2023-10-10',
  },
];

export const allReviews: Review[] = [
  ...customerReviews.map(r => ({...r, productId: 'prod_001'})),
  {
    id: 'rev_4',
    productId: 'prod_001',
    author: 'Neha Gupta',
    avatar: getImage('avatar-2'),
    rating: 5,
    title: 'Best lipstick ever',
    comment: 'Stays on forever and the color is perfect.',
    date: '2023-09-20',
  },
  {
    id: 'rev_5',
    productId: 'prod_002',
    author: 'Riya Singh',
    avatar: getImage('avatar-1'),
    rating: 5,
    title: 'Flawless skin!',
    comment: 'This foundation is magic in a bottle. It covers all my imperfections but looks so natural.',
    date: '2023-09-18',
  },
];

export const userOrders: Order[] = [
    {
        id: 'ORD-001',
        date: '2023-10-20',
        status: 'Delivered',
        total: 64.98,
        items: [
            { product: products[0], quantity: 1 },
            { product: products[1], quantity: 1 }
        ]
    },
    {
        id: 'ORD-002',
        date: '2023-09-15',
        status: 'Delivered',
        total: 45.00,
        items: [
            { product: products[2], quantity: 1 }
        ]
    },
    {
        id: 'ORD-003',
        date: '2024-03-01',
        status: 'Shipped',
        total: 87.00,
        items: [
            { product: products[4], quantity: 1 },
            { product: products[3], quantity: 1 }
        ]
    },
    {
        id: 'ORD-004',
        date: '2024-03-10',
        status: 'Processing',
        total: 120.00,
        items: [
            { product: products[5], quantity: 1 }
        ]
    }
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getReviewsByProductId(productId: string): Review[] {
  return allReviews.filter(r => r.productId === productId);
}
